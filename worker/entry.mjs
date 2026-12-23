// Cloudflare Worker: public, per-person social interactions.
// The build script embeds SITE_HTML and PERSON_IDS above this source.
const PERSON_SET=new Set(PERSON_IDS);
const COOKIE="rock_visitor";
const MAX_BODY=8192;
// D1 may be provisioned automatically during the first deployment.
// Each isolate initializes the idempotent schema once before serving interactions.
let schemaReady=false;
async function ensureSchema(db){
  if(schemaReady)return;
  await db.batch(SCHEMA_SQL.map(sql=>db.prepare(sql)));
  schemaReady=true;
}
function visitor(request){
  const value=(request.headers.get("Cookie")||"").split(";").map(x=>x.trim()).find(x=>x.startsWith(COOKIE+"="))?.slice(COOKIE.length+1);
  return value&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value)?{id:value.toLowerCase(),fresh:false}:{id:crypto.randomUUID(),fresh:true};
}
function output(request,v,body,status=200){
  const headers=new Headers({"Content-Type":"application/json; charset=UTF-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer"});
  if(v?.fresh)headers.append("Set-Cookie",COOKIE+"="+v.id+"; Path=/; Max-Age=31536000; HttpOnly; SameSite=Strict"+(new URL(request.url).protocol==="https:"?"; Secure":""));
  return new Response(JSON.stringify(body),{status,headers});
}
function clean(value,max,field,required=false){
  if(typeof value!=="string"||value.length>max||/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value))throw new InputError(field+"格式不正确。");
  const normalized=value.trim();
  if(required&&!normalized)throw new InputError("请输入评论内容。");
  return normalized;
}
class InputError extends Error{}
async function readJSON(request){
  if(!request.headers.get("Content-Type")?.startsWith("application/json"))throw new InputError("请求格式不正确。");
  const size=Number(request.headers.get("Content-Length")||0);if(size>MAX_BODY)throw new InputError("请求内容过长。");
  const reader=request.body?.getReader();if(!reader)throw new InputError("缺少请求内容。");
  try{
    const chunks=[];let count=0;
    while(true){const {done,value}=await reader.read();if(done)break;count+=value.byteLength;if(count>MAX_BODY){await reader.cancel();throw new InputError("请求内容过长。")}chunks.push(value)}
    const buffer=new Uint8Array(count);let offset=0;for(const c of chunks){buffer.set(c,offset);offset+=c.byteLength}
    const value=JSON.parse(new TextDecoder().decode(buffer));if(!value||typeof value!=="object"||Array.isArray(value))throw new Error();
    return value;
  }catch(error){if(error instanceof InputError)throw error;throw new InputError("请求格式不正确。")}
}
async function social(db,id,visitorID){
  const [counts,liked,rows,total]=await db.batch([
    db.prepare("SELECT COUNT(*) AS n FROM person_likes WHERE person_id = ?").bind(id),
    db.prepare("SELECT 1 AS liked FROM person_likes WHERE person_id = ? AND visitor_id = ?").bind(id,visitorID),
    db.prepare("SELECT id,nickname,body,created_at,visitor_id FROM person_comments WHERE person_id = ? ORDER BY created_at DESC, id DESC LIMIT 100").bind(id),
    db.prepare("SELECT COUNT(*) AS n FROM person_comments WHERE person_id = ?").bind(id)
  ]);
  return {
    likeCount:Number(counts.results[0]?.n??0),liked:liked.results.length>0,commentCount:Number(total.results[0]?.n??0),
    comments:rows.results.map(r=>({id:r.id,nickname:r.nickname,text:r.body,createdAt:r.created_at,mine:r.visitor_id===visitorID}))
  };
}
export default {
  async fetch(request,env){
    const u=new URL(request.url);
    if(u.pathname==="/"||u.pathname==="/index.html"){
      if(request.method!=="GET"&&request.method!=="HEAD")return new Response("Method Not Allowed",{status:405});
      return new Response(request.method==="HEAD"?null:SITE_HTML,{headers:{"Content-Type":"text/html; charset=UTF-8","Cache-Control":"no-cache","Referrer-Policy":"no-referrer","X-Content-Type-Options":"nosniff","Content-Security-Policy":"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; media-src 'self' https://files.freemusicarchive.org https://upload.wikimedia.org https://incompetech.com https://www.incompetech.com; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'"}});
    }
    const match=u.pathname.match(/^\/api\/people\/([a-z0-9]+)\/(social|like|comments)(?:\/([0-9a-f-]{36}))?$/);
    if(!match||!PERSON_SET.has(match[1]))return output(request,null,{error:"未找到该人物或接口。"},404);
    const [,id,route,commentId]=match,v=visitor(request);
    if(!env.DB)return output(request,v,{error:"互动数据库还未配置，请联系网站管理员。"},503);
    if(request.method!=="GET"){
      const origin=request.headers.get("Origin");
      if((origin&&origin!==u.origin)||request.headers.get("Sec-Fetch-Site")==="cross-site")return output(request,v,{error:"不允许跨站操作。"},403);
    }
    try{
      await ensureSchema(env.DB);
      if(route==="social"&&!commentId&&request.method==="GET")return output(request,v,await social(env.DB,id,v.id));
      if(route==="like"&&!commentId&&request.method==="PUT"){
        const data=await readJSON(request);
        if(typeof data.liked!=="boolean")throw new InputError("点赞状态不正确。");
        if(data.liked)await env.DB.prepare("INSERT OR IGNORE INTO person_likes (person_id,visitor_id,created_at) VALUES (?,?,?)").bind(id,v.id,Date.now()).run();
        else await env.DB.prepare("DELETE FROM person_likes WHERE person_id = ? AND visitor_id = ?").bind(id,v.id).run();
        return output(request,v,await social(env.DB,id,v.id))
      }
      if(route==="comments"&&!commentId&&request.method==="POST"){
        const data=await readJSON(request),nickname=clean(data.nickname??"",24,"昵称")||"匿名乐迷",body=clean(data.text,500,"评论",true),now=Date.now();
        const result=await env.DB.prepare("INSERT INTO person_comments (id,person_id,visitor_id,nickname,body,created_at) SELECT ?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM person_comments WHERE visitor_id = ? AND created_at > ?) < 5").bind(crypto.randomUUID(),id,v.id,nickname,body,now,v.id,now-60000).run();
        if(!result.meta?.changes)return output(request,v,{error:"发表评论太频繁，请稍后再试。"},429);
        return output(request,v,await social(env.DB,id,v.id),201)
      }
      if(route==="comments"&&commentId&&request.method==="DELETE"){
        const result=await env.DB.prepare("DELETE FROM person_comments WHERE id = ? AND person_id = ? AND visitor_id = ?").bind(commentId,id,v.id).run();
        if(!result.meta?.changes)return output(request,v,{error:"只能删除自己在当前浏览器发表的评论。"},403);
        return output(request,v,await social(env.DB,id,v.id))
      }
      return output(request,v,{error:"此接口不支持该操作。"},405);
    }catch(error){
      if(error instanceof InputError)return output(request,v,{error:error.message},400);
      console.error("Interaction API error",error?.name||"Unknown");
      return output(request,v,{error:"互动服务暂时不可用，请稍后重试。"},503)
    }
  }
};


