'use strict'
const $=id=>document.getElementById(id)
const labels={status:'Статусы',task:'Действия',mood:'Эмоции',social:'Общение',idle:'Досуг',special:'Особые'}
const formats={led:'LED',head:'Голова',scene:'Сцена'},mm={led:4,head:8,scene:16}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let [slug,fmt]=location.hash.slice(1).split('/')
let selected=states.find(s=>s.id===slug)||states[2],format=Object.hasOwn(formats,fmt)?fmt:'scene'
let playing=!reduced.matches, position=playing?0:selected.still, last=performance.now(), rate=1, table=false, counter=0, live=[], visible=states
const pad=n=>String(n).padStart(2,'0')
function instance(f,w){
 let prefix='s'+(++counter)+'-'
 const xml=roboticon(selected,f).replaceAll('id="','id="'+prefix).replaceAll('url(#','url(#'+prefix)
 return xml.replace('width="512" height="512"','width="'+w+'" height="'+w+'"')
}
function render(){
 const s=selected
 $('kicker').textContent=pad(states.indexOf(s)+1)+' / 48   ·   '+labels[s.group]
 $('name').textContent=s.ru
 $('note').textContent=s.note
 $('hero').innerHTML=instance(format,440)
 $('formats').innerHTML=Object.entries(formats).map(([f,title])=>'<button class="'+(f===format?'on':'')+'" data-format="'+f+'" aria-pressed="'+(f===format)+'">'+instance(f,63)+title+'</button>').join('')
 $('real').innerHTML=Object.keys(formats).map((f,i)=>'<div class="tab">'+instance(f,mm[f]+'mm')+'<span>pwsh'+(i===2?'<small>'+s.ru+'</small>':'')+'</span></div>').join('')
 const file=format+'/'+s.id
 $('file').textContent=file
 $('links').innerHTML=['svg','apng','png'].map((ext,j)=>'<a download="roboticons-'+format+'-'+s.id+'.'+ext+'" href="'+file+'.'+ext+'">'+['SVG','APNG','PNG'][j]+'</a>').join('')
 live=Array.from(document.querySelectorAll('#focus svg'))
 for(const svg of live)svg.pauseAnimations()
 document.querySelectorAll('.tile').forEach(n=>n.classList.toggle('on',n.dataset.id===s.id))
 try{history.replaceState(null,'','#'+s.id+'/'+format)}catch{}
 last=performance.now();paint()
}
function paint(){
 for(const svg of live)svg.setCurrentTime(position)
 $('seek').value=position
 $('time').textContent=position.toFixed(2)+' / 6'
 $('toggle').textContent=playing?'Ⅱ':'▶'
 $('toggle').setAttribute('aria-label',playing?'Пауза':'Проиграть')
}
function run(now){
 let elapsed=Math.max(0,now-last);last=now
 if(playing&&!document.hidden&&!table){position=(position+elapsed*rate/1000)%6;paint()}
 requestAnimationFrame(run)
}
function list(){
 const q=$('search').value.toLowerCase().trim(),group=$('category').value
 visible=states.filter(s=>(!group||s.group===group)&&[s.ru,s.id,s.en].join(' ').toLowerCase().includes(q))
 $('results').textContent='Показано '+visible.length+' из 48'+(table?'   ·   Выбери иконку для просмотра':'')
 $('list').innerHTML=(!visible.length?'<p>Совпадений нет. Измени запрос или раздел.</p>':table?'<div class="row title"><span>Состояние</span><span>LED</span><span>Голова</span><span>Сцена</span><span>Смысл и движение</span></div>':'')+visible.map(s=>{
 const tag=' data-id="'+s.id+'"'
 const img=(f,w)=>'<img loading="lazy" src="'+f+'/'+s.id+'.png" width="'+w+'" alt="">'
 if(!table)return '<button class="tile '+(s===selected?'on':'')+'"'+tag+'>'+img('scene',96)+s.ru+'</button>'
 return '<div class="row"><button class="label"'+tag+'>'+s.ru+'<small>'+s.id+'</small></button>'+Object.keys(formats).map((f,i)=>'<button'+tag+' data-mode="'+f+'" aria-label="'+formats[f]+' · '+s.ru+'">'+img(f,[38,66,100][i])+'</button>').join('')+'<p>'+s.note+'</p></div>'
 }).join('')
}
function showTable(on){
 table=on;document.body.classList.toggle('table',table)
 $('grid').classList.toggle('on',on);$('solo').classList.toggle('on',!on)
 list();window.scrollTo(0,0)
 if(!on)reveal()
}
function reveal(){
 const tile=document.querySelector('.tile.on')
 if(tile&&innerWidth>800){const box=$('list'), a=box.getBoundingClientRect(),b=tile.getBoundingClientRect()
  if(b.top<a.top||b.bottom>a.bottom)box.scrollTop+=b.top-a.top-10}
}
function select(s,f=format){
 if(!s)return
 selected=s;format=f;position=playing?0:s.still
 if(table)showTable(false)
 render();reveal()
 if(innerWidth<=800)window.scrollTo(0,0)
}
function step(n){
 if(!visible.length)return
 const i=visible.indexOf(selected)
 select(visible[i<0?0:(i+n+visible.length)%visible.length])
}
for(const [id,label] of Object.entries(labels))$('category').add(new Option(label,id))
$('category').onchange=list;$('search').oninput=list
$('list').onclick=e=>{let b=e.target.closest('button[data-id]');if(b)select(states.find(s=>s.id===b.dataset.id),b.dataset.mode||format)}
$('formats').onclick=e=>{let b=e.target.closest('button');if(b){format=b.dataset.format;render()}}
$('theme').onclick=()=>{$('theme').textContent=document.documentElement.classList.toggle('dark')?'Светлый фон':'Тёмный фон'}
$('grid').onclick=()=>showTable(true);$('solo').onclick=()=>showTable(false)
$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1)
$('toggle').onclick=()=>{playing=!playing;last=performance.now();paint()}
$('speed').onchange=e=>rate=+e.target.value
$('seek').oninput=e=>{position=+e.target.value;playing=false;paint()}
document.addEventListener('keydown',e=>{
 if(table||['INPUT','SELECT'].includes(e.target.tagName)||e.ctrlKey||e.altKey||e.metaKey)return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}
 if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();$('toggle').click()}
})
reduced.onchange=()=>{if(reduced.matches){playing=false;position=selected.still;paint()}}
list();render();reveal();requestAnimationFrame(run)
