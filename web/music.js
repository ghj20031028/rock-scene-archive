/* Compact, opt-in background music. All audio is requested only upon play. */
(()=>{
  const TRACKS = [];
  const get=id=>document.getElementById(id);
  const player=get("musicPlayer"),audio=get("musicAudio"),toggle=get("musicToggle"),title=get("musicTitle"),artist=get("musicArtist"),seek=get("musicSeek"),status=get("musicStatus"),volume=get("musicVolume"),mute=get("musicMute");
  if(!player||!audio||!TRACKS.length){if(player)player.hidden=true;return}
  let index=0,sourceIndex=0,started=false,wanted=false,generation=0;
  const track=()=>TRACKS[index];
  audio.volume=0.35;
  // Link credits separately so title and artist remain compact.
  const licenses=get("musicLicenses");
  TRACKS.forEach(t=>{
    const li=document.createElement("li"),record=document.createElement("a"),license=document.createElement("a");
    record.textContent=t.title+" — "+t.artist;record.href=t.creditUrl;record.target="_blank";record.rel="noopener noreferrer";
    license.textContent=t.license;license.href=t.licenseUrl;license.target="_blank";license.rel="noopener noreferrer";
    li.append(record," · ",license," · 未改动原录音");licenses.append(li);
  });
  function showTrack(){
    title.textContent=track().title;title.title=track().title;
    artist.textContent=track().artist;artist.href=track().creditUrl;artist.title=track().artist+" · "+track().license;
    seek.value=0;seek.disabled=true;status.textContent="";
  }
  function showState(){
    const active=wanted&&!audio.paused;
    player.classList.toggle("is-playing",active);
    toggle.querySelector(".music-glyph").textContent=wanted?"Ⅱ":"▶";
    toggle.setAttribute("aria-pressed",String(wanted));toggle.setAttribute("aria-label",wanted?"暂停音乐":"播放音乐");toggle.title=wanted?"暂停音乐":"播放音乐";
  }
  function stopFailed(message){wanted=false;status.textContent=message;showState()}
  function start(){
    if(!wanted)return;
    const token=++generation;
    if(!started){
      const url=track().urls[sourceIndex];
      if(!url){stopFailed("音源暂不可用，请尝试下一首");return}
      audio.src=location.protocol==="file:"&&url.startsWith("/")?track().sources[0].url:url;
      started=true;
    }
    status.textContent="正在加载音乐…";showState();
    Promise.resolve(audio.play()).then(()=>{if(token===generation&&wanted){status.textContent="";showState()}}).catch(err=>{
      if(token!==generation||!wanted)return;
      if(err?.name==="NotAllowedError"){stopFailed("请再次点击播放");return}
      sourceFailed();
    });
  }
  function sourceFailed(){
    if(!wanted||!started)return;
    started=false;generation++;sourceIndex++;
    if(sourceIndex<track().urls.length)start();else{audio.pause();stopFailed("音源暂不可用，请切歌重试")}
  }
  function switchTrack(offset,play=wanted){
    generation++;wanted=false;started=false;audio.pause();audio.removeAttribute("src");audio.load();
    index=(index+offset+TRACKS.length)%TRACKS.length;sourceIndex=0;showTrack();wanted=play;showState();if(play)start();
  }
  toggle.addEventListener("click",()=>{
    if(wanted){wanted=false;generation++;audio.pause();status.textContent="";showState();return}
    wanted=true;if(sourceIndex>=track().urls.length){sourceIndex=0;started=false}start();
  });
  get("musicPrev").addEventListener("click",()=>switchTrack(-1));get("musicNext").addEventListener("click",()=>switchTrack(1));
  audio.addEventListener("play",showState);audio.addEventListener("pause",showState);
  audio.addEventListener("playing",()=>{if(wanted){status.textContent="";showState()}});
  audio.addEventListener("error",sourceFailed);audio.addEventListener("ended",()=>{if(wanted)switchTrack(1,true)});
  const updateSeek=()=>{const d=audio.duration;seek.disabled=!(Number.isFinite(d)&&d>0);seek.value=seek.disabled?0:100*audio.currentTime/d;seek.style.setProperty("--progress",seek.value+"%")};
  audio.addEventListener("loadedmetadata",updateSeek);audio.addEventListener("timeupdate",updateSeek);audio.addEventListener("durationchange",updateSeek);
  seek.addEventListener("input",()=>{if(!seek.disabled)audio.currentTime=audio.duration*Number(seek.value)/100});
  function syncVolume(){mute.textContent=audio.muted||audio.volume===0?"×":"♪";mute.setAttribute("aria-pressed",String(audio.muted||audio.volume===0));mute.setAttribute("aria-label",audio.muted||audio.volume===0?"取消静音":"静音");mute.title=mute.getAttribute("aria-label")}
  volume.addEventListener("input",()=>{audio.volume=Number(volume.value)/100;audio.muted=false;syncVolume()});
  mute.addEventListener("click",()=>{if(audio.volume===0){audio.volume=.35;volume.value=35;audio.muted=false}else audio.muted=!audio.muted;syncVolume()});
  audio.addEventListener("volumechange",syncVolume);
  showTrack();showState();syncVolume();
})();

