import assert from "node:assert/strict";
import {DatabaseSync} from "node:sqlite";
import {readFileSync} from "node:fs";
import vm from "node:vm";
import worker from "../dist/server/index.js";
const db=new DatabaseSync(":memory:");
assert.equal(db.prepare("SELECT COUNT(*) AS n FROM sqlite_master WHERE type='table'").get().n,0);
const DB={prepare(sql){
  let values=[];return{bind(...args){values=args;return this},run(){const r=db.prepare(sql).run(...values);return {meta:{changes:Number(r.changes)}}},all(){return {results:db.prepare(sql).all(...values)}}}
},async batch(statements){return statements.map(s=>s.all())}};
const env={DB};const origin="https://rock.test";
const call=async(path,method="GET",cookie="",payload,extra={})=>{
  const headers={...extra};if(cookie)headers.Cookie=cookie;
  if(payload!==undefined)headers["Content-Type"]="application/json";
  const response=await worker.fetch(new Request(origin+path,{method,headers,body:payload===undefined?undefined:JSON.stringify(payload)}),env);
  return {status:response.status,cookie:response.headers.get("Set-Cookie")?.split(";")[0],data:await response.json()}
};
const a=await call("/api/people/djt/social"),b=await call("/api/people/djt/social");
assert.equal(a.status,200);assert.equal(db.prepare("SELECT COUNT(*) AS n FROM sqlite_master WHERE type='table' AND name IN ('person_likes','person_comments')").get().n,2);assert.notEqual(a.cookie,b.cookie);assert.equal(a.data.likeCount,0);
let like=await call("/api/people/djt/like","PUT",a.cookie,{liked:true});
assert.equal(like.data.likeCount,1);assert.equal(like.data.liked,true);
like=await call("/api/people/djt/like","PUT",a.cookie,{liked:true});assert.equal(like.data.likeCount,1);
const publicLike=await call("/api/people/djt/social","GET",b.cookie);
assert.equal(publicLike.data.likeCount,1);assert.equal(publicLike.data.liked,false);
const bLike=await call("/api/people/djt/like","PUT",b.cookie,{liked:true});assert.equal(bLike.data.likeCount,2);
const cancel=await call("/api/people/djt/like","PUT",a.cookie,{liked:false});assert.equal(cancel.data.likeCount,1);
const c=await call("/api/people/djt/comments","POST",a.cookie,{nickname:"阿飘",text:"喜欢《空中飞人》！"});
assert.equal(c.status,201);assert.equal(c.data.commentCount,1);assert.equal(c.data.comments[0].mine,true);
const publicComment=await call("/api/people/djt/social","GET",b.cookie);
assert.equal(publicComment.data.comments[0].text,"喜欢《空中飞人》！");assert.equal(publicComment.data.comments[0].mine,false);assert(!publicComment.data.comments[0].visitor_id);
const other=await call("/api/people/dw/social","GET",a.cookie);assert.equal(other.data.commentCount,0);assert.equal(other.data.likeCount,0);
const id=c.data.comments[0].id;
assert.equal((await call("/api/people/djt/comments/"+id,"DELETE",b.cookie)).status,403);
assert.equal((await call("/api/people/djt/comments/"+id,"DELETE",a.cookie)).data.commentCount,0);
assert.equal((await call("/api/people/djt/comments","POST",a.cookie,{nickname:"",text:"  "})).status,400);
assert.equal((await call("/api/people/djt/comments","POST",a.cookie,{nickname:"",text:"x".repeat(501)})).status,400);
assert.equal((await call("/api/people/djt/like","PUT",b.cookie,{liked:true},{Origin:"https://evil.test"})).status,403);
assert.equal((await call("/api/people/black/social")).status,404);
for(let i=0;i<5;i++)assert.equal((await call("/api/people/djt/comments","POST",a.cookie,{nickname:"",text:"test "+i})).status,201);
assert.equal((await call("/api/people/djt/comments","POST",a.cookie,{nickname:"",text:"test spam"})).status,429);
const html=await worker.fetch(new Request(origin),env);assert.equal(html.status,200);const content=await html.text();assert(content.includes("乐迷互动"));assert(content.includes("data-social-person"));assert(content.includes("窦靖童"));
const storage={};const context=vm.createContext({location:{protocol:"file:",hostname:"",hash:"#person=djt"},localStorage:{getItem:k=>storage[k]??null,setItem:(k,v)=>storage[k]=v},document:{addEventListener(){}},window:{addEventListener(){}},URLSearchParams,crypto,assert,console});
await vm.runInContext(readFileSync(new URL("../web/social.js",import.meta.url),"utf8")+"\n;(async()=>{\nassert.equal(socialDeepLink(),\"djt\");assert(renderSocial({group:\"young\",id:\"djt\"}).includes(\"data-social-form\"));assert.equal(renderSocial({group:\"event\"}),\"\");\nlet d=await socialRequest(\"djt\");assert.equal(d.likeCount,0);\nd=await socialRequest(\"djt\",\"like\",{liked:true});assert.equal(d.likeCount,1);\nd=await socialRequest(\"djt\",\"comment\",{nickname:\"\",text:\"好听\"});assert.equal(d.commentCount,1);assert.equal(d.comments[0].nickname,\"匿名乐迷\");\nassert.equal((await socialRequest(\"dw\")).commentCount,0);\nassert.equal((await socialRequest(\"djt\",\"delete\",{id:d.comments[0].id})).commentCount,0);\nassert.equal((await socialRequest(\"djt\",\"like\",{liked:false})).likeCount,0);\n})()",context);
console.log("PASS: automatic provisioning schema initialization, shared likes, shared comments, per-person isolation, delete ownership, invalid request checks, rate limits, local storage preview.");

