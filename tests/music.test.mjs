import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync} from "node:fs";
import worker from "../dist/server/index.js";
const tracks=JSON.parse(readFileSync(new URL("../scripts/music-tracks.json",import.meta.url),"utf8")).map(t=>({...t,urls:t.sources.map(s=>s.url)}));
class El{
  listeners=new Map();attributes={};style={setProperty(){}};classList={toggle(){}};children=[];value=0;disabled=false;
  addEventListener(name,fn){this.listeners.set(name,fn)}
  emit(name){this.listeners.get(name)?.()}
  setAttribute(k,v){this.attributes[k]=v}getAttribute(k){return this.attributes[k]}
  append(...args){this.children.push(...args)}
  querySelector(){return this.glyph??=new El()}
}
const elems=new Map();const el=id=>{if(!elems.has(id))elems.set(id,new El());return elems.get(id)};
const media=el("musicAudio");Object.assign(media,{paused:true,muted:false,volume:0,currentTime:0,duration:100,plays:0,loads:0,
  async play(){this.plays++;this.paused=false;this.emit("play")},pause(){this.paused=true;this.emit("pause")},removeAttribute(key){delete this[key]},load(){this.loads++}
});
const code=readFileSync(new URL("../web/music.js",import.meta.url),"utf8").replace("const TRACKS = [];","const TRACKS = "+JSON.stringify(tracks)+";");
vm.runInNewContext(code,{document:{getElementById:el,createElement:()=>new El()},location:{protocol:"https:"},Promise,Number});
assert.equal(media.plays,0,"music must not autoplay");assert.equal(media.src,undefined,"music must not preload");assert.equal(media.volume,.35);
assert.equal(el("musicTitle").textContent,tracks[0].title);assert.equal(el("musicLicenses").children.length,tracks.length);
el("musicToggle").emit("click");await Promise.resolve();assert.equal(media.plays,1);assert.equal(media.src,tracks[0].urls[0]);assert.equal(media.paused,false);
media.emit("loadedmetadata");el("musicSeek").value=50;el("musicSeek").emit("input");assert.equal(media.currentTime,50);
el("musicVolume").value=20;el("musicVolume").emit("input");assert.equal(media.volume,.2);el("musicMute").emit("click");assert.equal(media.muted,true);
media.emit("error");await Promise.resolve();assert.equal(media.src,tracks[0].urls[1]);assert.equal(media.plays,2);
el("musicNext").emit("click");await Promise.resolve();assert.equal(el("musicTitle").textContent,tracks[1].title);assert.equal(media.src,tracks[1].urls[0]);
media.emit("ended");await Promise.resolve();assert.equal(el("musicTitle").textContent,tracks[0].title);
el("musicToggle").emit("click");assert.equal(media.paused,true);const plays=media.plays;
el("musicPrev").emit("click");assert.equal(media.plays,plays,"changing a paused track must remain paused");
const response=await worker.fetch(new Request("https://rock.test/"),{});const html=await response.text();assert(html.includes('id="musicPlayer"'));assert(html.includes("Ghost Surf Rock"));assert(!html.includes('src="music.js"'));assert(response.headers.get("Content-Security-Policy").includes("media-src 'self'"));assert(html.includes('showLabels&&(!path||focused)'));
console.log("PASS: opt-in playback, no prefetch, source fallback, seek, volume, mute, playlist, credits, inline build, original graph defaults.");

