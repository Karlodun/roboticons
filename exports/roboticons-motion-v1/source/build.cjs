// Run with Node.js. Rebuilds the vector files, coverage index and portable browser review.
const fs=require('node:fs'),path=require('node:path')
const root=path.resolve(__dirname,'..'),states=require('./states.js'),draw=require('./art.js')
const read=name=>fs.readFileSync(path.join(root,name),'utf8')
function write(name,data){const target=path.resolve(root,name);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,data)}
const formats={led:64,head:112,scene:192}
let catalog=[],md='# Roboticons · Motion 01\n\n48 states and three scales. Each link opens an animated vector. The matching .png file holds the selected still and .apng holds the six-second loop.\n\nA question can coexist with ongoing work. Only the host knows who controls the terminal. The last six expressions use special accents at all three scales.\n\n| ID | Meaning | LED | Head | Scene | Family |\n|---|---|---|---|---|---|\n'
for(let s of states){
 let row={...s,assets:{}},links=[]
 for(let [f,width] of Object.entries(formats)){
  let base=f+'/'+s.id
  write(base+'.svg',draw(s,f))
  row.assets[f]={vector:base+'.svg',animation:base+'.apng',animatedPixels:width,still:base+'.png',stillPixels:512}
  links.push('['+f+']('+base+'.svg)')
 }
 catalog.push(row)
 md+='| '+s.id+' | '+s.en+' | '+links.join(' | ')+' | '+s.group+' |\n'
}
write('COVERAGE.md',md)
write('COVERAGE.json',JSON.stringify({name:'Roboticons Motion 01',seconds:6,rasterSampleRate:24,items:catalog},null,2))
function standalone(){
 const thumb=(s,f)=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(roboticon(s,f,s.still))
 const download=()=>['animated','still'].map((mode,i)=>'<a download="roboticons-'+format+'-'+selected.id+'-'+mode+'.svg" href="data:image/svg+xml;charset=utf-8,'+encodeURIComponent(roboticon(selected,format,i?selected.still:null))+'">'+(i?'Статика SVG':'Анимация SVG')+'</a>').join('')
 return {thumb,download}
}
let js=read('source/gallery.js')
 .replace(/\$\('links'\)\.innerHTML=.*/, "$('links').innerHTML=download()")
 .replace(/const img=.+/, `const img=(f,w)=>'<img loading="lazy" src="'+thumb(s,f)+'" width="'+w+'" alt="">' `)
let page=read('index.html').replace('led/ready.png',()=> 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(draw(states[1],'led',0)))
 .replace(/<link rel="icon".*>/,'<link rel="icon" href="data:,">')
 .replace(/<link rel="stylesheet".*>/,()=>'<style>'+read('source/gallery.css')+'</style>')
 .replace(/<a href="COVERAGE.md".*?<\/a>/,'<span>Автономная версия · SVG</span>')
 .replace(/<script src="source\/states.js".*[\s\S]*?<\/script>\s*<\/html>/,()=>'<script>\n'+read('source/states.js')+'\n'+read('source/art.js')+'\nconst {thumb,download}=('+standalone.toString()+')();\n'+js+'\n</script></html>')
if(/<script src=|\.png" width/.test(page))throw Error('Missing portable substitution')
write('roboticons-motion-v1.html',page)
console.log(states.length+' states. Self-contained HTML '+Buffer.byteLength(page)+' bytes.')
