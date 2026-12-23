import {readFile,writeFile,mkdir} from "node:fs/promises";
import path from "node:path";

const previousSite="https://rock-scene-archive.apiao-rock.workers.dev/";
const maxFileSize=15*1024*1024;
function isAudio(buffer,ext){
  if(buffer.length<4096||buffer.length>maxFileSize)return false;
  if(ext==="ogg")return buffer.subarray(0,4).toString()==="OggS";
  return ext==="mp3"&&(buffer.subarray(0,3).toString()==="ID3"||(buffer[0]===255&&(buffer[1]&224)===224));
}
async function fetchAudio(url,ext){
  const response=await fetch(url,{signal:AbortSignal.timeout(15000),headers:{"User-Agent":"RockSceneArchive/1.0 (public licensed music archival build)"}});
  if(!response.ok||Number(response.headers.get("content-length"))>maxFileSize)throw Error("media unavailable");
  const bytes=Buffer.from(await response.arrayBuffer());
  if(!isAudio(bytes,ext))throw Error("unexpected audio format");
  return bytes;
}
export async function packageMusic(root){
  const tracks=JSON.parse(await readFile(path.join(root,"scripts","music-tracks.json"),"utf8"));
  const dest=path.join(root,"dist","assets","audio");
  await mkdir(dest,{recursive:true});
  await writeFile(path.join(dest,"licenses.txt"),tracks.map(t=>`${t.title} — ${t.artist}\n${t.license}: ${t.licenseUrl}\n${t.creditUrl}\nUnmodified recording.\n`).join("\n"),"utf8");
  const skip=process.env.ROCK_SKIP_MUSIC_DOWNLOAD==="1";
  const result=await Promise.all(tracks.map(async track=>{
    const candidates=track.sources.map(s=>s.url);
    if(!skip){
      const attempts=[...track.sources.map(s=>({ext:s.ext,url:previousSite+"audio/"+track.id+"."+s.ext})),...track.sources];
      for(const source of attempts){
        try{
          const bytes=await fetchAudio(source.url,source.ext);
          const file=track.id+"."+source.ext;
          await writeFile(path.join(dest,file),bytes);
          console.log(`Music ${track.id}: packaged (${bytes.length} bytes)`);
          return {...track,urls:["/audio/"+file,...candidates]};
        }catch(error){console.log(`Music ${track.id}: source unavailable (${error.message})`)}
      }
    }
    return {...track,urls:candidates};
  }));
  console.log(`MUSIC_PACKED=${result.filter(t=>t.urls[0].startsWith("/audio/")).length}/${result.length}`);
  return result;
}

