import {readFile,writeFile,mkdir,cp} from "node:fs/promises";
import {fileURLToPath} from "node:url";
import path from "node:path";
import vm from "node:vm";
import {packagePortraits} from "./package-portraits.mjs";
import {packageMusic} from "./package-music.mjs";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const fromWeb=async name=>readFile(path.join(root,"web",name),"utf8");
const [template,css,baseData,social,app,baseMusic,entry]=await Promise.all(["index.html","style.css","data.js","social.js","app.js","music.js"].map(fromWeb).concat(readFile(path.join(root,"worker","entry.mjs"),"utf8")));
const [{result:portraits},tracks]=await Promise.all([packagePortraits(root),packageMusic(root)]);
const music=baseMusic.replace("const TRACKS = [];",()=>"const TRACKS = "+JSON.stringify(tracks)+";");
if(!baseMusic.includes("const TRACKS = [];"))throw Error("music placeholder missing");
const data=baseData.replace("const PORTRAITS = {};",()=> "const PORTRAITS = "+JSON.stringify(portraits)+";");
if(!baseData.includes("const PORTRAITS = {};"))throw Error("portrait placeholder missing");
const schema=(await readFile(path.join(root,"drizzle","0000_interactions.sql"),"utf8")).split("--> statement-breakpoint").map(s=>s.trim()).filter(Boolean);
const ids=vm.runInNewContext(data+"\n;NODES.filter(n=>n.group!=='event').map(n=>n.id)");
const html=template.replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+css+'</style>').replace('<script src="data.js"></script><script src="social.js"></script><script src="app.js"></script><script src="music.js"></script>',()=>[data,social,app,music].map(x=>'<script>'+x.replace(/<\/script/gi,"<\\/script")+'</script>').join(""));
if(["data.js","social.js","app.js","music.js"].some(src=>html.includes('src="'+src+'"')))throw new Error("HTML assets failed to inline");
const dist=path.join(root,"dist");
await mkdir(path.join(dist,"server"),{recursive:true});
await writeFile(path.join(dist,"server","index.js"),"const SITE_HTML="+JSON.stringify(html)+";\nconst PERSON_IDS="+JSON.stringify(ids)+";\nconst SCHEMA_SQL="+JSON.stringify(schema)+";\n"+entry,"utf8");
await writeFile(path.join(root,"index.html"),html,"utf8");
await cp(path.join(root,"drizzle"),path.join(dist,"drizzle"),{recursive:true});
try{await mkdir(path.join(dist,".openai"),{recursive:true});await cp(path.join(root,".openai","hosting.json"),path.join(dist,".openai","hosting.json"))}catch(e){if(e.code!=="ENOENT")throw e}
console.log("Built "+ids.length+" person interactions; "+html.length+" chars");


