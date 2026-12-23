"use strict";
const $=id=>document.getElementById(id);
const byId=Object.fromEntries(NODES.map(n=>[n.id,n]));
const ns="http://www.w3.org/2000/svg";
const coreIDs=new Set(["zx","dp","dw","wf","yd","ps","jh","ly","sn","gy","jx","ls","dy","qy","yy","wxm","qx","yh","black","hong","bud","dream","ll","gx","sk","lou","xf"]);
const coreCoords={zx:[470,425],dp:[285,320],dw:[350,150],wf:[540,110],yd:[742,270],ps:[675,450],jh:[300,590],ly:[540,645],sn:[140,680],gy:[130,310],jx:[125,100],ls:[285,30],dy:[670,30],qy:[865,530],yy:[896,135],wxm:[710,735],qx:[90,825],yh:[100,13],black:[420,45],hong:[18,450],bud:[730,130],dream:[505,12],xf:[605,-42],ll:[900,760],gx:[880,665],sk:[960,345],lou:[340,805]};
const generationIDs=new Set(["dw","wf","gy","ly","dy","black","djt","djy","liyan","zx","cb","waa","wcj","qiyue","msc","zdy","timers","xhz","lou"]);
const generationCoords={dw:[210,142],wf:[485,95],gy:[55,245],ly:[755,125],dy:[62,63],black:[235,15],djt:[475,322],djy:[188,300],liyan:[745,292],timers:[49,411],xhz:[174,510],waa:[735,435],zx:[512,600],cb:[341,664],qiyue:[432,489],msc:[300,525],zdy:[303,397],wcj:[795,590],lou:[930,665]};
const coordsAll=Object.fromEntries(NODES.map(n=>[n.id,[n.x,n.y]]));
const coordsCore=Object.fromEntries(NODES.map(n=>[n.id,coreCoords[n.id]||[n.x,n.y]]));
const coordsGeneration=Object.fromEntries(NODES.map(n=>[n.id,generationCoords[n.id]||[n.x,n.y]]));
let activePage="graph",mode="core",selected="zx",chosenEdge=null,types=new Set(Object.keys(TYPES)),onlyVerified=true,neighbors=false,showLabels=true,path=null,storyFocus=null,peopleGroup="all",scale=1,tx=0,ty=0,fitScale=1,drag=null,hasDragged=false;
const svg=$("graph"),world=$("world"),edgeLayer=$("edges"),nodeLayer=$("nodeLayer"),edgeLabels=$("edgeLabels");
const countPeople=NODES.filter(n=>n.group!=="event").length;
function esc(s){return String(s??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]))}
function color(n){return GROUPS[n.group].color}
function getAge(n){if(n.group==="event")return "—";if(!n.dob)return "未核实";if(n.dob.length===4){const end=n.death?+n.death.slice(0,4):new Date().getFullYear();return (end-Number(n.dob)-1)+"–"+(end-Number(n.dob))+"岁"+(n.death?"（享年）":"（约）")}const d=new Date(n.dob+"T00:00:00"),end=n.death?new Date(n.death+"T00:00:00"):new Date();let a=end.getFullYear()-d.getFullYear();if(end.getMonth()<d.getMonth()||(end.getMonth()===d.getMonth()&&end.getDate()<d.getDate()))a--;return a+"岁"+(n.death?"（享年）":"")}
function sourceHTML(src=[]){return [...new Set(src)].filter(x=>SOURCES[x]).map(x=>{const s=SOURCES[x];return '<a class="source-link" href="'+esc(s[1])+'" target="_blank" rel="noopener noreferrer">'+esc(s[0])+' <small>'+esc(s[2])+'</small></a>'}).join("")}
function portrait(n){if(!n.photo)return "";return '<img class="portrait '+(n.photo.groupPhoto?"group-photo":"")+'" src="'+esc(n.photo.url)+'" alt="'+esc(n.photo.groupPhoto?n.photo.title:n.name+'资料照')+'" referrerpolicy="no-referrer" loading="lazy" decoding="async" onerror="this.style.display=\'none\'">'}
function nhtml(n,cls=""){return '<span class="mini-avatar '+cls+'" style="--node:'+color(n)+'">'+esc(n.name[0])+portrait(n)+'</span>'}
function degree(id){return EDGES.filter(e=>e.a===id||e.b===id).length}
function isLead(e){return e.level==="原文线索"}
function allFilteredEdges(){return EDGES.filter(e=>types.has(e.type)&&(!onlyVerified||!isLead(e)))}
function visibleData(){
 let allowed=new Set(mode==="core"?coreIDs:mode==="generation"?generationIDs:NODES.map(n=>n.id));
 if(neighbors&&selected){allowed=new Set([selected]);allFilteredEdges().forEach(e=>{if(e.a===selected)allowed.add(e.b);if(e.b===selected)allowed.add(e.a)})}
 if(path)path.nodes.forEach(id=>allowed.add(id));
 if(storyFocus)storyFocus.forEach(id=>allowed.add(id));
 if(selected)allowed.add(selected);
 let edges=allFilteredEdges().filter(e=>allowed.has(e.a)&&allowed.has(e.b));
 let nodes=NODES.filter(n=>allowed.has(n.id));
 if(types.size!==Object.keys(TYPES).length){let acc=new Set(edges.flatMap(e=>[e.a,e.b]));if(selected)acc.add(selected);nodes=nodes.filter(n=>acc.has(n.id))}
 return{nodes,edges};
}
function coords(id){return (!neighbors&&mode==="core"?coordsCore:!neighbors&&mode==="generation"?coordsGeneration:coordsAll)[id]}
function svgEl(tag,attrs={}){const el=document.createElementNS(ns,tag);for(const[k,v]of Object.entries(attrs))el.setAttribute(k,v);return el}
function textSvg(parent,txt,x,y,attrs={}){const el=svgEl("text",{x,y,...attrs});el.textContent=txt;parent.append(el);return el}
function pathHasEdge(e){return path?.edges.includes(e)}
function renderGraph(){
 const {nodes,edges}=visibleData();
 $("graphCount").textContent=nodes.filter(n=>n.group!=="event").length+" 位人物 · "+nodes.filter(n=>n.group==="event").length+" 个事件 / 乐队 · "+edges.length+" 条关联";
 $("empty").hidden=nodes.length>0&&edges.length>0;
 edgeLayer.replaceChildren();edgeLabels.replaceChildren();nodeLayer.replaceChildren();
 const selectedNeighbors=new Set([selected]);edges.forEach(e=>{if(e.a===selected)selectedNeighbors.add(e.b);if(e.b===selected)selectedNeighbors.add(e.a)});
 const pairs={};edges.forEach(e=>{const k=[e.a,e.b].sort().join(":");(pairs[k]??=[]).push(e)});
 edges.forEach(e=>{
   const [x1,y1]=coords(e.a),[x2,y2]=coords(e.b),dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy)||1;
   const pair=pairs[[e.a,e.b].sort().join(":")],ix=pair.indexOf(e),offset=(ix-(pair.length-1)/2)*44;
   const mx=(x1+x2)/2-dy/len*offset,my=(y1+y2)/2+dx/len*offset;
   const d="M "+x1+" "+y1+" Q "+mx+" "+my+" "+x2+" "+y2;
   const linked=e.a===selected||e.b===selected,focused=chosenEdge===e||pathHasEdge(e);
   const color=TYPES[e.type].color,opacity=path?(focused?1:.07):storyFocus?(storyFocus.includes(e.a)&&storyFocus.includes(e.b)?.9:.15):focused?1:linked?.88:.37;
   const g=svgEl("g",{class:"graph-edge",tabindex:"0",role:"button","aria-label":byId[e.a].name+"—"+byId[e.b].name+"："+e.label,"data-edge":EDGES.indexOf(e)});
   const hit=svgEl("path",{d,stroke:"transparent",fill:"none","stroke-width":14});
   const line=svgEl("path",{d,stroke:color,fill:"none","stroke-width":focused?3.8:linked?2.5:1.45,opacity,class:"edge-visible",...(isLead(e)?{"stroke-dasharray":"7 5"}:{})});
   const title=svgEl("title");title.textContent=byId[e.a].name+" · "+e.label+" · "+byId[e.b].name+"（"+e.period+"）";g.append(hit,line,title);edgeLayer.append(g);
   if(showLabels&&(!path||focused)){const lx=(x1+2*mx+x2)/4,ly=(y1+2*my+y2)/4-4;textSvg(edgeLabels,e.label.length>11?e.label.slice(0,10)+"…":e.label,lx,ly,{"text-anchor":"middle",fill:color,class:"edge-label",opacity:focused||linked?1:.82})}
 });
 const ordered=[...nodes].sort((a,b)=>(a.id===selected?1:0)-(b.id===selected?1:0));
 ordered.forEach(n=>{
   const [x,y]=coords(n.id),c=color(n),isEvent=n.group==="event",isSel=n.id===selected,isPath=path?.nodes.includes(n.id),inStory=storyFocus?.includes(n.id),high=isSel||isPath||inStory;
   const opacity=path?(isPath?1:.22):storyFocus?(inStory?1:.25):high||selectedNeighbors.has(n.id)?1:.86;
   const r=isEvent?19:isSel?35:n.core?29:26;
   const g=svgEl("g",{class:"graph-node",transform:"translate("+x+" "+y+")",tabindex:"0",role:"button","aria-label":n.name+"，"+n.role,"data-node":n.id,opacity});
   const glow=svgEl("circle",{r:r+7,fill:c,opacity:high?.18:.08,class:"halo"});
   g.append(glow);if(isSel||isPath){g.append(svgEl("circle",{r:r+5,fill:"none",stroke:c,"stroke-width":1.4,opacity:".85"}))}
   if(isEvent){g.append(svgEl("rect",{x:-r,y:-r,width:r*2,height:r*2,rx:6,transform:"rotate(45)",fill:"#F7F3EA",stroke:c,"stroke-width":1.8}));textSvg(g,"✦",0,5,{"text-anchor":"middle",fill:c,class:"initial"})}
   else{
      g.append(svgEl("circle",{r,fill:high?"#e4e7ff":"#edf1f8"}));
      textSvg(g,n.name[0],0,7,{"text-anchor":"middle",fill:c,class:"initial"});
      if(n.photo){
        const clip=svgEl("clipPath",{id:"portrait-"+n.id});clip.append(svgEl("circle",{r:r-2}));g.append(clip);
        const pic=svgEl("image",{href:n.photo.url,x:-r+2,y:-r+2,width:2*r-4,height:2*r-4,"clip-path":"url(#portrait-"+n.id+")",preserveAspectRatio:n.photo.groupPhoto?"xMidYMid meet":"xMidYMid slice",class:"node-photo","pointer-events":"none",referrerpolicy:"no-referrer"});
        pic.addEventListener("error",()=>pic.remove());g.append(pic);
      }
      g.append(svgEl("circle",{r,fill:"none",stroke:c,"stroke-width":high?3.1:2.25}));
   }
   textSvg(g,n.name,0,r+19,{"text-anchor":"middle",class:"node-name",fill:high?c:"#242b41"});
   const title=svgEl("title");title.textContent=n.name+" · "+n.role;g.append(title);nodeLayer.append(g);
 });
 applyTransform();
}
function applyTransform(){world.setAttribute("transform","translate("+tx+" "+ty+") scale("+scale+")");$("zoomPct").textContent=Math.round(scale/fitScale*100)+"%"}
function fitGraph(ids=null){
 if(activePage!=="graph")return;
 const r=svg.getBoundingClientRect(),subset=visibleData().nodes.filter(n=>!ids||ids.includes(n.id));if(!r.width||!r.height||!subset.length)return;
 let xx=subset.map(n=>coords(n.id)[0]),yy=subset.map(n=>coords(n.id)[1]);
 let minX=Math.min(...xx)-75,maxX=Math.max(...xx)+75,minY=Math.min(...yy)-75,maxY=Math.max(...yy)+82;
 fitScale=Math.min((r.width-22)/(maxX-minX),(r.height-45)/(maxY-minY),1.65);scale=fitScale;
 tx=r.width/2-((maxX+minX)/2)*scale;ty=(r.height+18)/2-((maxY+minY)/2)*scale;applyTransform()
}
function zoom(f,x,y){const r=svg.getBoundingClientRect();x??=r.width/2;y??=r.height/2;let next=Math.min(4.5,Math.max(.17,scale*f));tx=x-(x-tx)*next/scale;ty=y-(y-ty)*next/scale;scale=next;applyTransform()}
function renderFilters(){
 $("typeFilters").innerHTML=Object.entries(TYPES).map(([k,t])=>'<label class="check-row"><input type="checkbox" data-type="'+k+'" '+(types.has(k)?"checked":"")+'><span class="line-sample" style="background:'+t.color+'"></span><span>'+t.name+'</span><small class="filter-num">'+EDGES.filter(e=>e.type===k).length+'</small></label>').join("");
 $("verifiedOnly").checked=onlyVerified;
 $("coreMode").classList.toggle("selected",mode==="core");$("allMode").classList.toggle("selected",mode==="all");$("generationMode").classList.toggle("selected",mode==="generation");
 $("neighbor").classList.toggle("active",neighbors);$("neighbor").textContent=neighbors?"显示全网":"仅看关联";$("labels").classList.toggle("active",showLabels);$("labels").setAttribute("aria-pressed",String(showLabels));
 $("coreList").innerHTML=NODES.filter(n=>mode==="generation"?generationIDs.has(n.id)&&n.group!=="event":n.core).sort((a,b)=>Number(b.group==="young")-Number(a.group==="young")).map(n=>'<button class="person-mini '+(selected===n.id?"selected":"")+'" data-select="'+n.id+'">'+nhtml(n)+'<span class="person-meta">'+esc(n.name)+'</span><span class="degree">'+degree(n.id)+'</span></button>').join("");
}
function renderDetail(n){
 const isEvent=n.group==="event";
 const rels=EDGES.filter(e=>e.a===n.id||e.b===n.id).sort((a,b)=>Number(isLead(a))-Number(isLead(b)));
 const filtered=rels.filter(e=>!onlyVerified||!isLead(e));
 const timeline=STORIES.map((s,i)=>({s,i})).filter(({s})=>s.ids.includes(n.id));
 return '<div class="detail-inner"><div class="detail-kicker"><span>'+(isEvent?"事件档案":"人物档案")+'</span><span>'+esc(GROUPS[n.group].name)+'</span></div><div class="detail-header"><div class="avatar" style="--node:'+color(n)+'">'+(isEvent?"✦":esc(n.name[0]))+portrait(n)+'</div><div><h2>'+esc(n.name)+'</h2><div class="role">'+esc(n.role)+'</div></div></div><div class="facts">'+(isEvent?'<div class="fact"><label>关联</label><b>'+rels.length+' 条</b></div><div class="fact"><label>类别</label><b>'+esc(n.role)+'</b></div>':'<div class="fact"><label>出生日期</label><b>'+esc(n.dob||n.birthday||"未核实")+'</b></div><div class="fact"><label>年龄 / 享年</label><b>'+esc(getAge(n))+'</b></div>')+'</div><div class="detail-section"><h3>简介</h3><p>'+esc(n.bio)+'</p></div><div class="detail-section"><h3>'+(isEvent?"相关作品":"代表作品")+'</h3><div class="works">'+(n.works.length?n.works.map(w=>'<span class="work">'+esc(w)+'</span>').join(""):'<span class="muted">待补充</span>')+'</div></div>'+renderSocial(n)+'<div class="detail-section"><h3>关系档案 <span class="muted">('+filtered.length+')</span></h3><div class="rel-list">'+(filtered.length?filtered.map(e=>{const o=byId[e.a===n.id?e.b:e.a];return '<button class="relation-card" style="--c:'+TYPES[e.type].color+'" data-show-edge="'+EDGES.indexOf(e)+'"><div class="rel-top"><span class="rel-name">'+esc(o.name)+'</span><span class="rel-label">'+esc(TYPES[e.type].name)+'</span></div><div class="rel-desc">'+esc(e.label)+' · '+esc(e.period)+'</div><span class="rel-level">'+(isLead(e)?"待核原文线索":esc(e.level))+'</span></button>'}).join(""):'<span class="muted">当前没有可显示关联。</span>')+'</div></div>'+(timeline.length?'<div class="detail-section"><h3>相关年表</h3>'+timeline.map(({s,i})=>'<button class="timeline-jump" data-story="'+i+'">'+esc(s.year)+' · '+esc(s.title)+'</button>').join("")+'</div>':'')+'<div class="detail-section"><h3>人物及作品来源</h3><div class="sources-inline">'+sourceHTML(n.src)+'</div></div></div>'
}
function showSelected(){
 $("detail").innerHTML=renderDetail(byId[selected]);$("detail").scrollTop=0;renderFilters();hydrateSocial($("detail"))
}
function edgeDetail(e){
 const a=byId[e.a],b=byId[e.b],t=TYPES[e.type];
 return '<div class="detail-inner"><div class="detail-kicker"><span>关系档案</span><button class="icon-btn" data-select="'+selected+'" title="返回人物">×</button></div><div class="detail-header"><div class="avatar" style="--node:'+t.color+'">↔</div><div><h2 style="font-size:20px">'+esc(e.label)+'</h2><div class="role" style="color:'+t.color+'">'+esc(t.name)+'</div></div></div><div class="rel-list"><button class="relation-card" style="--c:'+color(a)+'" data-select="'+a.id+'">'+esc(a.name)+' · '+esc(a.role)+'</button><button class="relation-card" style="--c:'+color(b)+'" data-select="'+b.id+'">'+esc(b.name)+' · '+esc(b.role)+'</button></div><div class="facts"><div class="fact"><label>时间 / 时期</label><b>'+esc(e.period)+'</b></div><div class="fact"><label>证据状态</label><b>'+esc(e.level)+'</b></div></div><div class="detail-section"><h3>关联说明</h3><p>'+esc(e.detail)+'</p></div><div class="detail-section"><h3>相关来源</h3><div class="sources-inline">'+sourceHTML(e.src)+'</div></div>'+(isLead(e)?'<div class="detail-section"><p>这条关系目前仅根据原文登记，尚未找到足够的独立资料核实。</p></div>':'')+'</div>'
}
function selectNode(id,options={}){
 if(!byId[id])return;
 if(activePage!=="graph")switchPage("graph");
 selected=id;chosenEdge=null;path=null;storyFocus=null;$("pathResult").hidden=true;$("clearPath").hidden=true;
 if((mode==="core"&&!coreIDs.has(id))||(mode==="generation"&&!generationIDs.has(id))){mode="all";options.fit=true}
 showSelected();renderGraph();if(options.fit||neighbors)fitGraph();if(options.scroll&&window.innerWidth<980)$("detail").scrollIntoView({behavior:"smooth",block:"start"})
}
function selectEdge(e){
 if(activePage!=="graph")switchPage("graph");
 const before=new Set(visibleData().nodes.map(n=>n.id));if(!before.has(e.a)||!before.has(e.b)){mode="all";neighbors=false}
 if(isLead(e)&&onlyVerified){onlyVerified=false}
 types.add(e.type);chosenEdge=e;path=null;storyFocus=null;
 selected=e.a;renderFilters();$("detail").innerHTML=edgeDetail(e);$("detail").scrollTop=0;renderGraph();if(!before.has(e.a)||!before.has(e.b))fitGraph();
 if(window.innerWidth<980)$("detail").scrollIntoView({behavior:"smooth",block:"start"})
}
function switchPage(page){activePage=page;document.querySelectorAll(".nav button").forEach(b=>b.classList.toggle("nav-active",b.dataset.page===page));["graph","people","stories","sources"].forEach(p=>$(p+"Page").hidden=p!==page);
 if(page==="graph"){renderGraph();requestAnimationFrame(()=>fitGraph())}
 if(page==="people")renderPeople();if(page==="stories")renderTimeline();if(page==="sources")renderSources();
}
function matches(n,q){return [n.name,n.role,n.bio,...n.works].join(" ").toLowerCase().includes(q.toLowerCase())}
function graphSearch(){const q=$("search").value.trim();$("clearSearch").hidden=!q;$("suggestions").hidden=!q;if(!q)return;const exact=NODES.filter(n=>n.name.includes(q)),rest=NODES.filter(n=>!exact.includes(n)&&matches(n,q));const matchesList=[...exact,...rest].slice(0,20);$("suggestions").innerHTML=matchesList.length?matchesList.map(n=>'<button class="suggestion" data-select="'+n.id+'">'+esc(n.name)+'<small>'+esc(n.role)+'</small></button>').join(""):'<div class="muted" style="padding:10px">未找到匹配结果</div>'}
function renderPeople(){
 $("peopleFilters").innerHTML=[["all","全部"],...Object.entries(GROUPS).map(([k,v])=>[k,v.name])].map(([k,l])=>'<button data-group="'+k+'" class="'+(peopleGroup===k?"active":"")+'">'+esc(l)+'</button>').join("");
 let q=$("peopleSearch").value.trim(),nodes=NODES.filter(n=>(peopleGroup==="all"||n.group===peopleGroup)&&(!q||matches(n,q)));
 $("peopleGrid").innerHTML=nodes.length?nodes.map(n=>'<button class="person-card" data-open-profile="'+n.id+'"><div class="card-title"><div class="avatar card-avatar" style="--node:'+color(n)+'">'+(n.group==="event"?"✦":esc(n.name[0]))+portrait(n)+'</div><div><h3>'+esc(n.name)+'</h3><div class="card-sub">'+esc(n.role)+'</div></div></div><p>'+esc(n.bio)+'</p><div class="card-foot"><span>'+esc(n.group==="event"?"事件 / 乐队":getAge(n))+'</span><span>'+degree(n.id)+' 条关联</span></div></button>').join(""):'<p class="muted">暂无匹配的人物。</p>';
}
function openProfile(id){const n=byId[id];$("dialogContent").innerHTML='<div style="padding:15px 15px 0"><button class="primary dialog-graph" data-graph-profile="'+n.id+'">在关系图谱中查看 '+esc(n.name)+'</button></div>'+renderDetail(n);$("personDialog").showModal();hydrateSocial($("dialogContent"))}
function renderTimeline(){
 const sorted=STORIES.map((s,i)=>({s,i})).sort((a,b)=>parseInt(a.s.year)-parseInt(b.s.year));
 $("timeline").innerHTML=sorted.map(({s,i})=>'<article class="story"><div class="story-year">'+esc(s.year)+'</div><div class="story-dot"></div><div class="story-box"><h3>'+esc(s.title)+'</h3><p>'+esc(s.desc)+'</p><div class="story-people">'+s.ids.filter(id=>byId[id]).map(id=>'<button data-open-profile="'+id+'">'+esc(byId[id].name)+'</button>').join("")+'</div><div class="story-footer"><div>'+sourceHTML(s.src.slice(0,3))+'</div><button data-story="'+i+'">定位关联人物</button></div></div></article>').join("")
}
function focusStory(i){const s=STORIES[i];if(!s)return;closeDialog();switchPage("graph");mode="all";neighbors=false;selected=s.ids[0];storyFocus=s.ids;path=null;chosenEdge=null;showSelected();renderGraph();requestAnimationFrame(()=>fitGraph(s.ids));$("pathResult").hidden=false;$("pathResult").textContent=s.year+" · "+s.title;$("clearPath").hidden=false}
function renderSources(){$("sourceGrid").innerHTML=Object.entries(SOURCES).map(([key,s])=>'<a class="source-card" href="'+esc(s[1])+'" target="_blank" rel="noopener noreferrer"><span>'+esc(s[2])+'</span><b>'+esc(s[0])+'</b><span class="source-open">查看原始出处</span></a>').join("");const required=NODES.filter(n=>n.photo?.credit);$("imageLicenses").hidden=!required.length;$("imageLicenseItems").innerHTML=required.map(n=>{const c=n.photo.credit;return '<li>'+esc(n.name)+'　'+esc(c.author)+' · <a href="'+esc(c.licenseUrl)+'" target="_blank" rel="noopener noreferrer">'+esc(c.license)+'</a> · <a href="'+esc(c.page)+'" target="_blank" rel="noopener noreferrer">许可资料</a>（头像已缩放、转换格式，按原许可分享）</li>'}).join("")}
function closeDialog(){if($("personDialog").open)$("personDialog").close()}
function init(){
 $("stats").innerHTML=[[countPeople,"人物"],[EDGES.length,"关系"],[STORIES.length,"年代故事"]].map(([n,l])=>'<div class="stat"><strong>'+n+'</strong><span>'+l+'</span></div>').join("");
 $("groupLegend").innerHTML=Object.values(GROUPS).map(g=>'<span class="legend-item" style="--c:'+g.color+'"><i></i>'+g.name+'</span>').join("");
 const opt='<option value="">选择人物</option>'+NODES.filter(n=>n.group!=="event").map(n=>'<option value="'+n.id+'">'+esc(n.name)+'</option>').join("");
 $("pathA").innerHTML=opt;$("pathB").innerHTML=opt;$("pathA").value="djt";$("pathB").value="zx";
 renderFilters();showSelected();renderGraph();requestAnimationFrame(()=>fitGraph());
}
document.addEventListener("click",e=>{
 const t=e.target.closest("button");if(!t)return;
 if(t.dataset.page){switchPage(t.dataset.page);return}
 if(t.dataset.select){closeDialog();$("search").value="";graphSearch();selectNode(t.dataset.select,{fit:true,scroll:t.closest("#detail")!==null});return}
 if(t.dataset.showEdge!==undefined){closeDialog();selectEdge(EDGES[t.dataset.showEdge]);return}
 if(t.dataset.group){peopleGroup=t.dataset.group;renderPeople();return}
 if(t.dataset.openProfile){openProfile(t.dataset.openProfile);return}
 if(t.dataset.graphProfile){closeDialog();selectNode(t.dataset.graphProfile,{fit:true});return}
 if(t.dataset.story!==undefined){focusStory(Number(t.dataset.story));return}
 if(t.classList.contains("dialog-close"))closeDialog()
});
$("typeFilters").addEventListener("change",e=>{if(e.target.dataset.type){const k=e.target.dataset.type;e.target.checked?types.add(k):types.delete(k);path=null;storyFocus=null;renderGraph();fitGraph()}});
$("toggleTypes").onclick=()=>{types=types.size?new Set():new Set(Object.keys(TYPES));path=null;storyFocus=null;renderFilters();renderGraph();fitGraph()};
$("verifiedOnly").onchange=e=>{onlyVerified=e.target.checked;chosenEdge=null;path=null;showSelected();renderGraph();fitGraph()};
$("coreMode").onclick=()=>{mode="core";neighbors=false;path=null;storyFocus=null;if(!coreIDs.has(selected))selected="zx";showSelected();renderGraph();fitGraph()};
$("generationMode").onclick=()=>{mode="generation";neighbors=false;path=null;storyFocus=null;chosenEdge=null;selected="djt";showSelected();renderGraph();fitGraph()};
$("allMode").onclick=()=>{mode="all";neighbors=false;path=null;storyFocus=null;renderFilters();renderGraph();fitGraph()};
$("resetFilters").onclick=()=>{mode="core";selected="zx";chosenEdge=null;neighbors=false;onlyVerified=true;types=new Set(Object.keys(TYPES));path=null;storyFocus=null;showLabels=true;$("pathResult").hidden=true;$("clearPath").hidden=true;$("search").value="";graphSearch();showSelected();renderGraph();fitGraph()};
$("search").addEventListener("input",graphSearch);
$("search").addEventListener("keydown",e=>{if(e.key==="Enter"){const first=$("suggestions").querySelector("button");if(first)first.click()}if(e.key==="Escape"){$("search").value="";graphSearch()}});
$("clearSearch").onclick=()=>{$("search").value="";graphSearch();$("search").focus()};
$("peopleSearch").addEventListener("input",renderPeople);
$("neighbor").onclick=()=>{neighbors=!neighbors;path=null;storyFocus=null;chosenEdge=null;renderFilters();renderGraph();fitGraph()};
$("labels").onclick=()=>{showLabels=!showLabels;renderFilters();renderGraph()};
$("fit").onclick=$("recenter").onclick=()=>fitGraph();
$("plus").onclick=()=>zoom(1.25);$("minus").onclick=()=>zoom(.8);
svg.addEventListener("wheel",e=>{e.preventDefault();const r=svg.getBoundingClientRect();zoom(Math.exp(-e.deltaY*.0017),e.clientX-r.left,e.clientY-r.top)},{passive:false});
svg.addEventListener("pointerdown",e=>{if(e.button!==0&&e.pointerType==="mouse")return;const n=e.target.closest("[data-node]"),edge=e.target.closest("[data-edge]");if(edge&&!n){drag={kind:"edge",edge:EDGES[edge.dataset.edge],x:e.clientX,y:e.clientY};svg.setPointerCapture(e.pointerId);return}drag={kind:n?"node":"pan",id:n?.dataset.node,x:e.clientX,y:e.clientY,tx,ty,original:n?[...coords(n.dataset.node)]:null};hasDragged=false;svg.setPointerCapture(e.pointerId);svg.classList.add("dragging")});
svg.addEventListener("pointermove",e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>4)hasDragged=true;if(drag.kind==="pan"){tx=drag.tx+dx;ty=drag.ty+dy;applyTransform()}else if(drag.kind==="node"&&hasDragged){const xy=coords(drag.id);xy[0]=drag.original[0]+dx/scale;xy[1]=drag.original[1]+dy/scale;renderGraph()}});
function endDrag(e){if(!drag)return;const d=drag;drag=null;svg.classList.remove("dragging");if(svg.hasPointerCapture(e.pointerId))svg.releasePointerCapture(e.pointerId);if(e.type==="pointercancel")return;const moved=Math.hypot(e.clientX-d.x,e.clientY-d.y)>5;if(!moved&&!hasDragged){if(d.kind==="node")selectNode(d.id,{scroll:true});else if(d.kind==="edge")selectEdge(d.edge)}hasDragged=false}
svg.addEventListener("pointerup",endDrag);svg.addEventListener("pointercancel",endDrag);
svg.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){const n=e.target.closest("[data-node]"),edge=e.target.closest("[data-edge]");if(n||edge){e.preventDefault();n?selectNode(n.dataset.node):selectEdge(EDGES[edge.dataset.edge])}}});
function bfs(a,b){const q=[a],seen=new Set([a]),prior={};const edges=allFilteredEdges();while(q.length){let c=q.shift();if(c===b)break;for(let e of edges){let next=e.a===c?e.b:e.b===c?e.a:null;if(next&&!seen.has(next)){seen.add(next);q.push(next);prior[next]={from:c,e}}}}if(!seen.has(b))return null;let nodes=[b],es=[];for(let x=b;x!==a;){es.unshift(prior[x].e);x=prior[x].from;nodes.unshift(x)}return{nodes,edges:es}}
$("findPath").onclick=()=>{let a=$("pathA").value,b=$("pathB").value;$("pathResult").hidden=false;$("clearPath").hidden=false;if(!a||!b){$("pathResult").textContent="请选择两个人物。";return}if(a===b){$("pathResult").textContent="请选择两个不同的人物。";return}const found=bfs(a,b);if(!found){$("pathResult").textContent="当前筛选条件下找不到连接，请尝试开启更多关系类型或原文线索。";return}mode="all";neighbors=false;selected=a;chosenEdge=null;storyFocus=null;path=found;showSelected();renderGraph();fitGraph(path.nodes);$("pathResult").innerHTML='<b>'+path.edges.length+' 步连接：</b> '+path.nodes.map((id,i)=>'<b>'+esc(byId[id].name)+'</b>'+(i<path.edges.length?' <span style="color:'+TYPES[path.edges[i].type].color+'">— '+esc(path.edges[i].label)+' —</span> ':"")).join("")};
$("clearPath").onclick=()=>{path=null;storyFocus=null;chosenEdge=null;$("pathResult").hidden=true;$("clearPath").hidden=true;renderGraph();fitGraph()};
$("personDialog").addEventListener("click",e=>{if(e.target===$("personDialog")){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog()}});
new ResizeObserver(()=>{if(activePage==="graph")fitGraph()}).observe(svg);
init();
const linkedPerson=socialDeepLink();if(linkedPerson&&byId[linkedPerson]&&byId[linkedPerson].group!=="event")selectNode(linkedPerson,{fit:true});

