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
export async function packagePortraits(root){
  const sources=JSON.parse(await readFile(path.join(root,"scripts","photo-sources.json"),"utf8"));
  const cache=path.join(root,"web","portraits");
  const skip=process.env.ROCK_SKIP_PORTRAIT_DOWNLOAD==="1";
  let sharp;
  if(!skip)sharp=(await import("sharp")).default;
  const result={},missing=[];
  let cursor=0;
  async function run(){
    while(cursor<sources.length){
      const source=sources[cursor++];if(!/^[a-z0-9]+$/.test(source.id))throw Error("invalid portrait id");
      const dest=path.join(cache,source.id+".webp");
      let b=null;
      try{const existing=await readFile(dest);if(isWebp(existing)&&existing.length<=MAX_THUMB)b=existing}catch{}
      const errors=[];
      if(!b&&!skip){
        for(const candidate of source.candidates){
          try{
            const raw=await download(candidate);
            const thumb=await sharp(raw,{limitInputPixels:50000000,failOn:"error"}).rotate().resize(192,192,{fit:"inside",withoutEnlargement:true}).webp({quality:79,effort:4}).toBuffer();
            if(!isWebp(thumb)||thumb.length>MAX_THUMB)throw Error("invalid compressed photo");
            b=thumb;
            await mkdir(cache,{recursive:true});await writeFile(dest,thumb);
            break;
          }catch(e){errors.push(e?.message??"download error")}
        }
      }
      if(b){result[source.id]={url:"data:image/webp;base64,"+b.toString("base64"),groupPhoto:source.groupPhoto,title:source.groupPhoto?"Group portrait":""};console.log("Portrait "+source.id+": embedded ("+b.length+" bytes)")}
      else {missing.push(source.id);console.warn("Portrait "+source.id+": unavailable "+(skip?"(local network skipped)":errors.join(" | ")))}
    }
  }
  await Promise.all(Array.from({length:8},run));
  console.log("PORTRAITS_PACKED="+Object.keys(result).length+"/"+sources.length+"; MISSING="+missing.join(","));
  return {result,missing,total:sources.length};
}
