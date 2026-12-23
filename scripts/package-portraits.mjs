import {readFile,mkdir,writeFile} from "node:fs/promises";
import path from "node:path";

const MAX_INPUT=12*1024*1024, MAX_THUMB=36*1024;
const isWebp=b=>b.length>=12&&b.subarray(0,4).toString()==="RIFF"&&b.subarray(8,12).toString()==="WEBP";
async function download(candidate){
  const url=new URL(candidate.url);
  if(url.protocol!=="https:")throw Error("unsupported image URL");
  const headers={"User-Agent":"Mozilla/5.0 (compatible; RockSceneArchive/3.1; image packaging)","Accept":"image/avif,image/webp,image/png,image/jpeg,image/*;q=0.8"};
  if(candidate.page){const p=new URL(candidate.page);if(p.protocol==="https:")headers.Referer=p.origin+"/"}
  const res=await fetch(url,{headers,redirect:"follow",signal:AbortSignal.timeout(12000)});
  if(!res.ok)throw Error("HTTP "+res.status);
  if(!res.headers.get("content-type")?.toLowerCase().includes("image/")&& !res.headers.get("content-type")?.includes("octet-stream"))throw Error("response was not an image");
  if(Number(res.headers.get("content-length")||0)>MAX_INPUT)throw Error("image is too large");
  const reader=res.body?.getReader();if(!reader)throw Error("empty image body");
  const chunks=[];let length=0;
  try{
    while(true){const {done,value}=await reader.read();if(done)break;length+=value.length;if(length>MAX_INPUT){await reader.cancel();throw Error("image is too large")}chunks.push(Buffer.from(value))}
  }finally{reader.releaseLock()}
  return Buffer.concat(chunks,length);
}
// Reuse actual verified embedded bytes from the previous published version.
async function previousPortraits(){
  try{
    const res=await fetch("https://rock-scene-archive.apiao-rock.workers.dev/",{signal:AbortSignal.timeout(10000),headers:{"User-Agent":"RockSceneArchive/3.2 portrait cache","Cache-Control":"no-cache"}});
    if(!res.ok)throw Error("HTTP "+res.status);
    const html=await res.text();
    if(html.length>4000000)throw Error("prior site too large");
    const match=html.match(/const PORTRAITS = (\{[^\n]*?\});/);
    if(!match)throw Error("prior portrait bundle not found");
    const data=JSON.parse(match[1]),valid={};
    for(const [id,v] of Object.entries(data)){
      if(!/^[a-z0-9]+$/.test(id)||typeof v?.url!=="string"||!v.url.startsWith("data:image/webp;base64,"))continue;
      const image=Buffer.from(v.url.slice("data:image/webp;base64,".length),"base64");
      if(!isWebp(image)||image.length>MAX_THUMB)continue;
      valid[id]={url:"data:image/webp;base64,"+image.toString("base64"),groupPhoto:!!v.groupPhoto,title:typeof v.title==="string"?v.title.slice(0,120):"",...(v.credit?.author&&v.credit?.license&&v.credit?.licenseUrl&&v.credit?.page?{credit:v.credit}:{})};
    }
    console.log("PREVIOUS_PORTRAITS="+Object.keys(valid).length);
    return valid;
  }catch(e){console.warn("Prior portraits not accessible: "+e.message);return {}}
}
export async function packagePortraits(root){
  const sources=JSON.parse(await readFile(path.join(root,"scripts","photo-sources.json"),"utf8"));
  const cache=path.join(root,"web","portraits");
  const skip=process.env.ROCK_SKIP_PORTRAIT_DOWNLOAD==="1";
  let sharp;
  if(!skip)sharp=(await import("sharp")).default;
  const prior=skip?{}:await previousPortraits();
  const result={},missing=[];
  let cursor=0;
  async function run(){
    while(cursor<sources.length){
      const source=sources[cursor++];if(!/^[a-z0-9]+$/.test(source.id))throw Error("invalid portrait id");
      const dest=path.join(cache,source.id+".webp");
      let b=null,chosen=null;
      if(prior[source.id]){result[source.id]=prior[source.id];console.log("Portrait "+source.id+": reused embedded photo");continue}
      try{const existing=await readFile(dest);if(isWebp(existing)&&existing.length<=MAX_THUMB)b=existing}catch{}
      const errors=[];
      if(!b&&!skip){
        for(const candidate of source.candidates){
          try{
            const raw=await download(candidate);
            let pipeline=sharp(raw,{limitInputPixels:50000000,failOn:"error"}).rotate();
            if(candidate.cropRight){
              // This named press photo explicitly identifies the subject as rightmost.
              const {data,info}=await pipeline.raw().toBuffer({resolveWithObject:true});
              const {width,height,channels}=info;
              pipeline=sharp(data,{raw:{width,height,channels}}).extract({left:Math.floor(width*.65),top:0,width:width-Math.floor(width*.65),height});
            }
            const thumb=await pipeline.resize(192,192,{fit:"inside",withoutEnlargement:true}).webp({quality:79,effort:4}).toBuffer();
            if(!isWebp(thumb)||thumb.length>MAX_THUMB)throw Error("invalid compressed photo");
            b=thumb;chosen=candidate;
            await mkdir(cache,{recursive:true});await writeFile(dest,thumb);
            break;
          }catch(e){errors.push(e?.message??"download error")}
        }
      }
      if(b){result[source.id]={url:"data:image/webp;base64,"+b.toString("base64"),groupPhoto:chosen?.groupPhoto??source.groupPhoto,title:chosen?.title??(source.groupPhoto?source.title||"资料合影":""),...(chosen?.credit?{credit:{...chosen.credit,page:chosen.page}}:{})};console.log("Portrait "+source.id+": embedded ("+b.length+" bytes)")}
      else {missing.push(source.id);console.warn("Portrait "+source.id+": unavailable "+(skip?"(local network skipped)":errors.join(" | ")))}
    }
  }
  await Promise.all(Array.from({length:8},run));
  console.log("PORTRAITS_PACKED="+Object.keys(result).length+"/"+sources.length+"; MISSING="+missing.join(","));
  return {result,missing,total:sources.length};
}
