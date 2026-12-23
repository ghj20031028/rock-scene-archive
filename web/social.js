"use strict";
const SOCIAL_KEY="rock-scene-archive:interactions:v1";
const socialLocalMode=location.protocol==="file:"||location.hostname.endsWith(".github.io");
let fallbackSocial=Object.create(null),socialPersistent=true;
const socialEsc=s=>String(s??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const socialDefault=()=>({liked:false,comments:[]});
function readLocalSocial(){
  try{const value=localStorage.getItem(SOCIAL_KEY);return value?JSON.parse(value):{}}
  catch{socialPersistent=false;return fallbackSocial}
}
function writeLocalSocial(value){
  fallbackSocial=value;
  try{localStorage.setItem(SOCIAL_KEY,JSON.stringify(value))}
  catch{socialPersistent=false}
}
function localSocialData(id){
  const record=readLocalSocial()[id]??socialDefault();
  const comments=Array.isArray(record.comments)?record.comments:[];
  return {liked:!!record.liked,likeCount:record.liked?1:0,commentCount:comments.length,comments:comments.slice().reverse().map(c=>({...c,mine:true}))}
}
function randomCommentID(){
  return typeof crypto.randomUUID==="function"?crypto.randomUUID():Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);
}
async function socialRequest(id,operation="get",payload={}){
  if(socialLocalMode){
    const all=readLocalSocial(),record=all[id]??socialDefault();
    if(operation==="like")record.liked=!!payload.liked;
    else if(operation==="comment")record.comments.push({id:randomCommentID(),nickname:payload.nickname.trim()||"匿名乐迷",text:payload.text.trim(),createdAt:Date.now()});
    else if(operation==="delete")record.comments=record.comments.filter(c=>c.id!==payload.id);
    if(operation!=="get"){all[id]=record;writeLocalSocial(all)}
    return localSocialData(id);
  }
  const base="/api/people/"+encodeURIComponent(id);
  const req=operation==="get"?{url:base+"/social",method:"GET"}:operation==="like"?{url:base+"/like",method:"PUT"}:operation==="comment"?{url:base+"/comments",method:"POST"}:{url:base+"/comments/"+encodeURIComponent(payload.id),method:"DELETE"};
  const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),12000);
  try{
    const r=await fetch(req.url,{method:req.method,credentials:"same-origin",cache:"no-store",headers:operation==="like"||operation==="comment"?{"Content-Type":"application/json"}:{},body:operation==="like"||operation==="comment"?JSON.stringify(payload):undefined,signal:abort.signal});
    if(!(r.headers.get("content-type")||"").includes("application/json"))throw new Error("互动服务暂未连接，请稍后重试。");
    const d=await r.json();
    if(!r.ok)throw new Error(d.error||"操作没有完成，请稍后重试。");
    if(!Number.isInteger(d.likeCount)||!Number.isInteger(d.commentCount)||!Array.isArray(d.comments))throw new Error("互动服务返回异常。");
    return d;
  }finally{clearTimeout(timer)}
}
function renderSocial(n){
  if(n.group==="event")return "";
  const id=socialEsc(n.id);
  return '<section class="detail-section social-block" data-social-person="'+id+'"><div class="social-heading"><h3>乐迷互动</h3><span class="social-mode" data-social-mode>'+(socialLocalMode?"本机体验":"正在连接")+'</span></div><div class="social-actions"><button type="button" class="social-like" data-social-like disabled aria-pressed="false"><svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span data-social-like-label>点赞</span><b data-social-like-count>—</b></button><span class="social-count"><b data-social-comment-count>—</b> 条评论</span></div><div data-social-status class="social-status" aria-live="polite">'+(socialLocalMode?"互动记录仅保存在当前浏览器，不会与其他访客同步。":"正在读取公共互动记录…")+'</div><button type="button" class="social-retry" data-social-retry hidden>重新连接</button><button type="button" class="social-share" data-social-share hidden>复制此人物链接</button><form class="social-form" data-social-form hidden><label>昵称（选填）<input type="text" name="nickname" maxlength="24" placeholder="匿名乐迷" autocomplete="off"></label><label>留下你的评论<textarea name="text" maxlength="500" rows="3" required placeholder="聊聊音乐、作品或你喜欢的故事…"></textarea></label><div class="social-form-foot"><span>500 字以内 · 尊重他人</span><button type="submit" class="primary social-send">发表评论</button></div><small class="social-guideline">请勿发布个人隐私、辱骂或未经证实的传闻。</small></form><div data-social-comments class="social-comments"></div></section>';
}
function socialMessage(box,msg){box.querySelector("[data-social-status]").textContent=msg}
function socialStatusText(){
  return socialLocalMode?(socialPersistent?"互动记录仅保存在当前浏览器，不会与其他访客同步。":"浏览器禁止本地存储，记录仅在本次页面打开期间有效。"):"公共互动 · 所有访客共享 · 昵称可匿名";
}
function socialInterpret(box,d){
  box.dataset.socialReady="true";box.dataset.liked=String(d.liked);
  const btn=box.querySelector("[data-social-like]");btn.disabled=false;btn.setAttribute("aria-pressed",String(d.liked));btn.classList.toggle("liked",d.liked);
  box.querySelector("[data-social-like-label]").textContent=d.liked?"已赞":"点赞";
  box.querySelector("[data-social-like-count]").textContent=d.likeCount;
  box.querySelector("[data-social-comment-count]").textContent=d.commentCount;
  box.querySelector("[data-social-mode]").textContent=socialLocalMode?"本机体验":"公共互动";
  box.querySelector("[data-social-form]").hidden=false;box.querySelector("[data-social-retry]").hidden=true;
  box.querySelector("[data-social-share]").hidden=socialLocalMode;
  const comments=box.querySelector("[data-social-comments]");
  comments.innerHTML=d.comments.length?d.comments.map(c=>'<article class="social-comment"><div class="social-comment-top"><b>'+socialEsc(c.nickname)+'</b><time>'+socialEsc(new Date(c.createdAt).toLocaleString("zh-CN",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:false}))+'</time></div><p>'+socialEsc(c.text)+'</p>'+(c.mine?'<button type="button" data-social-delete="'+socialEsc(c.id)+'">删除我的评论</button>':'')+'</article>').join(""):'<div class="social-empty">还没有评论，来留下第一条吧。</div>';
  if(d.commentCount>d.comments.length)comments.insertAdjacentHTML("beforeend",'<div class="social-empty">展示最新 '+d.comments.length+' 条评论</div>');
  socialMessage(box,socialStatusText())
}
function socialFailure(box,error){
  box.dataset.socialReady="false";box.querySelector("[data-social-like]").disabled=true;box.querySelector("[data-social-form]").hidden=true;
  box.querySelector("[data-social-retry]").hidden=false;box.querySelector("[data-social-share]").hidden=true;box.querySelector("[data-social-mode]").textContent="连接中断";
  socialMessage(box,error.name==="AbortError"?"连接超时，点击重新连接。":(error.message||"互动服务暂未连接。"))
}
async function refreshSocialBox(box){
  try{socialInterpret(box,await socialRequest(box.dataset.socialPerson))}
  catch(error){socialFailure(box,error)}
}
function hydrateSocial(root){root.querySelectorAll("[data-social-person]").forEach(box=>refreshSocialBox(box))}
function applySocialToPerson(id,data){document.querySelectorAll("[data-social-person]").forEach(b=>{if(b.dataset.socialPerson===id)socialInterpret(b,data)})}
function socialDeepLink(){
  const params=new URLSearchParams(location.hash.slice(1));return params.get("person")||"";
}
async function sharePerson(box){
  const url=new URL(location.href);url.search="";url.hash="person="+encodeURIComponent(box.dataset.socialPerson);
  try{await navigator.clipboard.writeText(url.href);socialMessage(box,"人物链接已复制，可分享给朋友。")}
  catch{window.prompt("复制此人物档案的链接：",url.href)}
}
document.addEventListener("click",async event=>{
  const btn=event.target.closest("button");if(!btn)return;
  const box=btn.closest("[data-social-person]");if(!box)return;
  const id=box.dataset.socialPerson;
  if(btn.hasAttribute("data-social-retry")){btn.disabled=true;await refreshSocialBox(box);btn.disabled=false;return}
  if(btn.hasAttribute("data-social-share")){await sharePerson(box);return}
  if(box.dataset.socialReady!=="true"||box.dataset.socialBusy==="true")return;
  let action,payload;
  if(btn.hasAttribute("data-social-like")){action="like";payload={liked:box.dataset.liked!=="true"}}
  else if(btn.hasAttribute("data-social-delete")){
    if(!window.confirm("删除这条评论？删除后无法恢复。"))return;
    action="delete";payload={id:btn.dataset.socialDelete}
  }else return;
  box.dataset.socialBusy="true";btn.disabled=true;
  try{applySocialToPerson(id,await socialRequest(id,action,payload))}
  catch(error){socialMessage(box,error.message||"操作失败，请重试。")}
  finally{box.dataset.socialBusy="false";btn.disabled=false}
});
document.addEventListener("submit",async event=>{
  const form=event.target.closest("form[data-social-form]");if(!form)return;event.preventDefault();
  const box=form.closest("[data-social-person]");if(box.dataset.socialReady!=="true"||box.dataset.socialBusy==="true")return;
  const nickname=form.elements.nickname.value.trim(),text=form.elements.text.value.trim();
  if(!text||text.length>500||nickname.length>24){socialMessage(box,"请输入 1—500 字评论，昵称最多 24 字。");return}
  const btn=form.querySelector("button[type=submit]");box.dataset.socialBusy="true";btn.disabled=true;btn.textContent="提交中…";
  try{applySocialToPerson(box.dataset.socialPerson,await socialRequest(box.dataset.socialPerson,"comment",{nickname,text}));form.elements.text.value="";socialMessage(box,socialLocalMode?"评论已保存到本机。":"评论已发表，其他访客也可以看到。")}
  catch(error){socialMessage(box,error.message||"评论未提交，请重试。")}
  finally{box.dataset.socialBusy="false";btn.disabled=false;btn.textContent="发表评论"}
});
window.addEventListener("storage",event=>{
  if(socialLocalMode&&event.key===SOCIAL_KEY)hydrateSocial(document);
});

