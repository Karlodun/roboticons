// Roboticons motion study. Units in a 240-square stage. All timelines are in seconds.
// Pass a time for a posed SVG or omit time for a native continuously interpolated loop.
function roboticon(state,format,time){
const id=state.id, small=format==='led', scene=format==='scene', still=time!=null,
 ink='#182d40', joint='#42576b', cyan='#91edfa', sky='#9bd3ff', gold='#ffcd75', mint='#93e5b3', red='#ff837f', pale='#e6f4f9', lilac='#d3bbff'
const is=(...a)=>a.includes(id), seq=n=>Array.from({length:n},(_,i)=>i), times=(n,f)=>seq(n).map(f).join(''), repeat=(x,n)=>Array(n).fill(x)
function f(n){return +n.toFixed(3)}
function attrs(d){return Object.entries(d).filter(([k,v])=>v!=null).map(([k,v])=>' '+k+'="'+v+'"').join('')}
function el(tag,p,s=''){return '<'+tag+attrs(p)+(s?'>'+s+'</'+tag+'>':'/>')}
const g=(s,tr,more={})=>el('g',{transform:tr,...more},s)
const at=(s,x,y,sc=1,r=0,sy=sc)=>g(s,'translate('+f(x)+' '+f(y)+')'+(r?' rotate('+f(r)+')':'')+(sc==1&&sy==1?'':' scale('+f(sc)+' '+f(sy)+')'))
const style=(fill,stroke,w)=>({fill,stroke:w?stroke:'none','stroke-width':w||undefined})
const p=(d,c='none',s=ink,w=3,ins='')=>el('path',{d,...style(c,s,w)},ins)
const line=(d,c=ink,w=3)=>p(d,'none',c,w)
const fill=(d,c)=>p(d,c,null,0)
const oval=(x,y,a,b,c,s=ink,w=0)=>el('ellipse',{cx:x,cy:y,rx:a,ry:b,...style(c,s,w)})
const dot=(x,y,a,c,s,w)=>oval(x,y,a,a,c,s,w)
const rect=(x,y,width,height,rx,c,s=ink,w=0)=>el('rect',{x,y,width,height,rx,...style(c,s,w)})
const alpha=(s,n)=>g(s,null,{opacity:n})
const u=name=>'url(#'+name+')'
const grad=(id,colors,type=0)=>el(type==3?'radialGradient':'linearGradient',{id,...(type==3?{cx:'.38',cy:'.27',r:'.78'}:{x2:type==1?'0':1,y2:type==2?'0':1})},colors.map((c,i)=>el('stop',{offset:f(i/(colors.length-1)),'stop-color':c})).join(''))
const chrome=u('chrome'), shell=u('shell'), band=u('band'), ball=u('ball'), glass=u('glass')
const defs=el('defs',{},
grad('chrome',['#617689','#b7c8d6','#f9fcff','#d6e1ea','#9caec1','#6b7f91'],2)+
grad('shell',['#ffffff','#e3edf5','#b6c8d8','#9bb0c2','#627589'],1)+
grad('ball',['#fcfeff','#e1eaf2','#b4c6d6','#7c92a5','#4f6378'],3)+
grad('band',['#eef6fc','#9baec1','#52687b','#33485b'],1)+
grad('glass',['#3e5a70','#314a5e','#20374a','#152739'],3)+
grad('wood',['#f2d5b3','#e5bd97','#cb9871'],1)+grad('case',['#8196a8','#617589','#405266'])+grad('heat',['#ff755c','#ff994c','#ffce71'],1)+
grad('ice',['#e6fbff','#83d9ff','#438bb8'])+grad('shadow',['#a87455','#c8936e','#ab7456'],1))
function anim(k,vals,sec=6,keys){
 const tr=['translate','rotate','scale'].includes(k)
 const v=vals.map(x=>Array.isArray(x)?x:[x]), n=v.length
 const a=keys||v.map((_,i)=>i/(n-1))
 let result=v[0]
 if(still){
  let t=(time%sec)/sec, i=a.findIndex(q=>q>t)-1
  if(i>=0){let l=(t-a[i])/(a[i+1]-a[i]);result=v[i].map((x,j)=>x+(v[i+1][j]-x)*l)}
 }
 const str=x=>x.map(f).join(' ')
 let data=tr?{transform:k+'('+str(result)+')'}:{[k]:str(result)}
 let child=still?'':el(tr?'animateTransform':'animate',{attributeName:tr?'transform':k,type:tr?k:null,values:v.map(str).join(';'),dur:sec+'s',keyTimes:keys?a.map(t=>+t.toFixed(6)).join(';'):null,repeatCount:'indefinite'})
 return [data,child]
}
function tween(k,s,v,sec,keys){
 let [a,b]=anim(k,v,sec,keys);return el('g',a,b+s)
}
const move=(s,v,sec,keys)=>tween('translate',s,v,sec,keys)
const rot=(s,v,sec,keys)=>tween('rotate',s,v,sec,keys)
const scale=(s,v,sec,keys)=>tween('scale',s,v.map(x=>Array.isArray(x)?x:[x,x]),sec,keys)
const fade=(s,v,sec,keys)=>tween('opacity',s,v,sec,keys)
const pulse=(s,t=3,peak=1.12)=>scale(s,[1,1,peak,1,1],t)
const around=(s,x,y,v,t,k)=>at(rot(at(s,-x,-y),v,t,k),x,y)
const spin=(s,d=1,t=3)=>rot(s,[0,360*d],t)
const beat=[0,.18,.26,.34,.58,.68,.8,1]
const act=(a,b)=>[a,a,b,b,b,a,a,a]
const pop=s=>scale(s,[.01,.01,1.14,1,1,.01,.01,.01],6,beat)
const swing=(a,b)=>[a,(a+b)*.5,b,(a+b)*.5,a]
const flip=s=>at(s,0,0,-1,0,1)
const both=fn=>fn(-1)+fn(1)
const accent=is('angry','kick-pc','error','overheated','low-energy','love')?red:is('working','blocked','electric','idea','dumbbells')?gold:is('finished','energised','thanks')?mint:is('question','question-while-working','needs-human')?lilac:is('frozen','waiting-tool','scanning')?sky:is('disconnected')?'#8a9eae':cyan
const star=(c=gold)=>fill('M0 -12 Q2 -2 9 0 Q2 2 0 12 Q-2 2 -9 0 Q-2 -2 0 -12',c)
const heart=(c=red)=>fill('M0 16 C-35 -7 -12 -24 0 -11 C12 -24 35 -7 0 16Z',c)
const bolt=(c=gold)=>fill('M-3 -19 L-13 3 L-2 2 L-5 19 L14 -6 L2 -4 L9 -19Z',c)
const check=(c=mint,w=8)=>line('M-18 -1 L-5 12 L20 -14',c,w)
const gear=(c=gold,dir=1)=>spin(times(8,i=>at(rect(-4.5,-21,9,10,1.8,c),0,0,1,i*45))+dot(0,0,13,c,'none',0)+dot(0,0,13,'none',c,7)+dot(0,0,8,'#24394a')+alpha(line('M-8 -7 Q-5 -12 1 -11','#fff',1.8),.6),dir,3)
const flame=(alt=1)=>rot(scale(fill('M0 19 C-15 19 -23 5 -14 -10 Q-14 -2 -8 0 Q-10 -10 -1 -26 C-2 -14 14 -11 11 2 L16 -7 Q25 15 0 19Z',u('heat'))+fill('M-2 16 Q-12 13 -7 3 L-3 8 L1 -7 Q17 13 -2 16','#fff2a1'),[[1,1],[.93,1.12],[1,.96],[.95,1.05],[1,1]],.75),[0,alt*7,-3*alt,4*alt,0],.5)
const clock=(c=sky,bg='#20384c')=>dot(0,0,19,bg,c,4)+times(4,i=>at(dot(0,-14,1.6,c),0,0,1,90*i))+line('M0 0 L8 5',c,4)+spin(line('M0 0 V-12',c,3.8),1,6)+dot(0,0,2.7,c)
const bubble=()=>scale(alpha(dot(0,0,14,'#b1e6f9','#51879c',1.5)+line('M-8 1 Q-8 -6 -3 -8','#fff',3)+dot(4,8,2,'white'),.79),[.25,.4,1.08,1.25,1.04,.35,.25],6)
const puff=k=>is('angry','kick-pc')?k.map(v=>v>0&&v<1?v-.185:v):k
const steam=(side=1)=>fade(move(scale(p('M0 2 Q-13 6 -11 -4 Q-19 -14 -6 -15 Q-2 -26 6 -19 Q20 -19 14 -6 Q16 4 5 3 L0 10 Z','#eff8fc','#59707f',1.7)+line('M-7 6 L-9 13 M5 10 L5 16','#7598a8',2),[.2,.2,.3,.85,1.1,1,.2],6,puff([0,.44,.47,.54,.61,.7,1])),[[0,0],[0,0],[side*6,-9],[side*12,-20],[side*16,-29],[0,0]],6,puff([0,.45,.5,.56,.67,1])),[0,0,.98,1,0,0],6,puff([0,.45,.5,.57,.67,1]))
function lamp(){
 return pulse(p('M-7 9 C-7 3 -16 1 -16 -10 A16 16 0 0 1 16 -10 C16 0 7 3 7 9Z','#ffe296','#966434',2.4)+line('M-3 8 V-4 L-7 -10 M3 8 V-4 L7 -10 M-5 -9 Q0 -5 5 -9','#c08232',2)+rect(-7,8,14,9,3,band,ink,2)+line('M-11 -10 Q-10 -17 -4 -19','white',3)+times(5,i=>at(line('M0 -32 L0 -38','#db9440',3),0,-9,1,-90+45*i)),2)
}
const blink=(s,d=0)=>scale(s,[[1,1],[1,1],[1.08,.085],[1,1],[1,1],[1,.12],[1,1],[1,1]],6,[0,.11+d,.126+d,.145+d,.8,.815,.837,1])
const gaze=(s,n=6)=>move(s,[[0,0],[0,0],[n,-2],[n,-2],[-n,1],[-n,1],[0,0],[0,0]],6,[0,.19,.23,.47,.53,.73,.77,1])
const qmark=(c=cyan)=>line('M-12 -10 C-11 -27 17 -26 13 -8 C11 0 0 -1 0 7',c,8.2)+dot(0,19,4.7,c)
const smile=(c=cyan)=>line('M-15 21 Q0 35 15 21',c,5.3)
const frown=(c=cyan)=>line('M-13 27 Q0 17 13 27',c,5)
const oMouth=(c=cyan)=>oval(0,24,7,9,c)
const laugh=(c=cyan)=>fill('M-17 16 Q0 19 17 16 C15 41 -15 41 -17 16',c)+fill('M-10 29 Q0 22 10 29 Q0 37 -10 29','#edfaff')
const eye=(c=cyan)=>oval(0,0,10.5,15,c)+alpha(oval(-3,-7,4.2,5,'#fff'),.55)
const happyEye=(c=cyan)=>line('M-13 4 Q0 -18 13 4',c,5.7)
const shut=(c=cyan)=>line('M-12 -2 Q0 10 12 -2',c,5.6)
const blush=()=>both(d=>alpha(oval(d*43,15,9,4.5,'#ff949a'),.82))
function eyes(){
 let c=cyan, m=smile(), ey='',extra='', eyebrow='',y=-6,x=29
 const pair=(a,b=a)=>at(a,-x,y)+at(b,x,y)
 const brows=(l=-15,r=15,h=-30,color=cyan)=>at(line('M-11 0 Q-2 -3 10 0',color,4.3),-x,h,1,l)+at(line('M-10 0 Q0 -3 11 0',color,4.3),x,h,1,r)
 const worry=brows(-22,22)
 const flat=line('M-11 24 H11',c,5)
 const point=(d=1)=>dot(0,0,13,cyan)+move(dot(5*d,-4,6,'#223749')+dot(2*d,-7,2.3,'white'),[[0,0],[0,0],[-8*d,2],[-8*d,2],[0,0]],6)
 const gentle=pair(eye())
 const ring=dot(0,0,14,c)+oval(1,1,6.6,9,ink)+dot(-2,-4,3.8,'#fff')
 const wink=line('M-11 -8 L11 0 L-11 8',c,5.5)
 const a=is('angry','kick-pc')
 if(is('working','question-while-working')){
  ey=pair(gear(),is('working')?gear(gold,-1):rot(qmark(lilac),[5,-8,6,5],3))
  m=move(line('M-13 23 Q1 34 15 20',cyan,5),[[0,0],[1,2],[-1,-1],[0,0]],2)
  if(!small) eyebrow=move(brows(10,-10,-33,gold),[[0,0],[0,-3],[0,0]],2)
 }else if(is('question')){
  ey=both(d=>{
   let k=d<0?[0,.14,.22,.28,.355,.68,.75,.88,1]:[0,.14,.22,.31,.39,.66,.72,.88,1]
   let o=scale(eye(),[1,1,1.25,1.2,.1,.1,1.1,1,1],6,k)
   let q=rot(scale(qmark(),[.1,.1,.1,.1,1.06,1, .1,.1,.1],6,k),[-7*d,0,5*d,-7*d],3)
   return at(fade(o,[1,1,1,1,0,0,1,1,1],6,k)+fade(q,[0,0,0,0,1,1,0,0,0],6,k),x*d,-4)
  })
  eyebrow=fade(move(brows(-16,9,-33),[[0,3],[0,-3],[0,0],[0,3]],3),[0,0,1,1,0,0],6,[0,.13,.2,.34,.44,1])
  m=fade(smile(),[1,1,0,0,1,1],6,[0,.14,.22,.4,.5,1])+fade(oMouth(),[0,0,1,1,0,0],6,[0,.14,.22,.4,.5,1])
 }else if(is('waiting-tool')){
  if(small)return at(clock(),0,0,1.72)
  ey=move(at(blink(pair(point(),point())),0,-9,.86),[[0,0],[0,0],[5,4],[5,4],[0,0]],6)
  m=at(clock(),0,20,.89)
 }else if(is('needs-human')){
  ey=pair(blink(eye(lilac)),blink(eye(lilac)))
  eyebrow=brows(-12,10,-29,lilac)
  m=at(pulse(rect(-11,-9,7.8,19,2,lilac)+rect(3,-9,7.8,19,2,lilac),2),0,23)
  if(small)return at(pulse(rect(-20,-23,14,46,5,lilac)+rect(6,-23,14,46,5,lilac)),0,0,1.19)
 }else if(is('finished')){
  if(small)return at(pulse(check(mint,11)),0,0,1.55)
  ey=pair(happyEye(mint));m=at(pulse(check(),2,1.2),0,23,.85)
 }else if(is('disconnected')){
  ey=pair(shut(accent));m=fade(line('M-13 23 H13',accent,6),[1,.3,1],6)
 }else if(is('error')){
  return rot(scale(line('M-23 -23 L23 23 M23 -23 L-23 23',red,12),[1,.96,1.1,1,1,1],3),[0,0,-8,7,-4,0,0,0],3)
 }else if(is('blocked')){
  return rot(line('M-16 -2 V-12 A16 16 0 0 1 16 -12 V-2',gold,8)+rect(-26,-6,52,36,6,gold)+dot(0,8,5.5,ink)+line('M0 8 V19',ink,5),[0,0,0,-7,6,-3,0,0,0],3)
 }else if(a){
  ey=pair(flame(),flame(-1));eyebrow=brows(19,-19,-34,red)
  m=is('kick-pc')?line('M-16 21 L-6 28 L5 21 L16 27',red,5):frown(red)
 }else if(is('energised','low-energy')){
  const low=is('low-energy'), size=small?1.57:1
  let bars=rect(-20,-10,40,20,4,'none',accent,3.6)+rect(21,-5,4,10,2,accent)
  bars+=times(low?1:3,i=>fade(rect(-16+11*i,-6,9,12,1.6,accent),low?[.24,1,.24]:[.25,.25,1,1,.25],6,low?undefined:[0,.12*i+.02,.12*i+.15,.91,1]))
  if(small)return at(bars,0,0,size*1.14)
  ey=at(pair(low?shut(red):happyEye(mint)),0,-9);m=at(bars,-1,17,1.04)
 }else if(is('sleeping')){
  ey=pair(shut());m=oMouth();extra=at(bubble(),12,15,1.09)
 }else if(is('dizzy')){
  const spiral=line('M0 0 C4 -6 11 5 2 7 C-12 11 -14 -10 -1 -13 C17 -18 24 11 5 15 C-7 18 -17 11 -18 0',c,4.7)
  ey=pair(spin(spiral),spin(spiral,-1));m=line('M-19 24 l9 -5 10 7 10 -7 9 5',cyan,4)
 }else if(is('love')){
  ey=pair(pulse(heart(),1.5,1.2),pulse(heart(),2,1.18));extra=blush()
 }else if(is('sad','uncertain','thinking','confused','oops','shy')){
  eyebrow=worry;m=frown();ey=blink(gentle)
  if(is('sad'))extra=both(d=>at(fade(move(fill('M0 -9 Q-11 5 0 7 Q11 5 0 -9','#80cdff'),[[0,0],[1,6],[1,15],[0,20]],d>0?3:2),[0,1,.94,0],d>0?3:2),d*33,12))
  if(is('uncertain','thinking')){ey=gaze(blink(pair(point(),point())));eyebrow=brows(-23,-10);m=is('uncertain')?line('M-14 25 Q-9 19 -1 24 T14 21',cyan,4.6):flat}
  if(is('confused')){ey=blink(pair(point(-1),at(point(),0,0,.8)));eyebrow=brows(12,21);m=at(oMouth(),0,3,.8);extra=rot(line('M-9 0 L9 0',gold,3.7),[0,0,85,180,180],3)}
  if(is('oops')){ey=pair(wink,blink(ring));m=oMouth();eyebrow=brows(9,8);extra=blush()}
  if(is('shy')){ey=move(blink(gentle),[[0,2],[-7,4],[-7,4],[5,1],[0,2]],6);m=at(smile(),0,6,.71);extra=fade(blush(),[.42,1,1,.42],3)}
 }else if(is('surprised','curious','idea')){
  ey=scale(blink(pair(is('curious')?eye():ring,ring)),[1,1,1.24,1.05,1,1],3)
  m=is('idea')?laugh():is('curious')?at(smile(),4,6,.68):oMouth()
  eyebrow=brows(-8,9,-32,is('idea')?gold:c)
  if(is('idea')&&small)return at(lamp(),0,8,1.12)
 }else if(is('delighted','excited','hello','thanks','amused','wink')){
  ey=pair(happyEye(),happyEye());extra=blush();m=laugh()
  if(is('delighted'))m=pulse(laugh(),2,1.26)
  if(is('excited'))ey=pair(pulse(at(star(gold),0,0,1.58),1),pulse(at(star(gold),0,0,1.58),1.5))
  if(is('thanks')){ey=pair(shut());m=at(pulse(heart(red)),0,22,.86)}
  if(is('amused')){ey=pair(wink,flip(wink));m=move(laugh(),[[0,0],[0,3],[0,0]],.5)}
  if(is('wink','hello')){
   let k=[0,.23,.28,.46,.5,1],o=[0,0,1,1,0,0]
   ey=pair(blink(eye()),is('hello')?happyEye():fade(flip(wink),o,6,k)+fade(eye(),o.map(v=>1-v),6,k))
   m=is('hello')?smile():line('M-14 24 Q4 32 17 16',c,5.7);eyebrow=brows(5,-16)
  }
 }else if(is('suspicious','frustrated','overheated','stretch','frozen','dumbbells','electric')){
  ey=pair(line('M-13 0 L11 1',c,6.3));m=flat
  if(is('suspicious')){eyebrow=brows(12,-10,-21);ey=gaze(ey,9);m=at(flat,6,0)}
  if(is('frustrated')){ey=pair(shut());eyebrow=brows(15,-15);m=frown();extra=at(fade(fill('M0 -10 Q-11 6 0 8 Q11 6 0 -10',sky),[0,0,1,0],3),49,-17)}
  if(is('stretch')){ey=pair(shut());m=scale(oMouth(),[.75,1,1.3,1,.75],6)}
  if(is('electric','frozen','overheated','dumbbells')){
   const col=is('dumbbells','electric')?gold:accent
   ey=is('electric')?pair(pulse(bolt(),1.5),pulse(bolt(),1)):is('frozen')?pair(at(ring,0,0,.75)):pair(wink,flip(wink))
   m=move(rect(-16,17,32,14,7,col)+line('M-6 18 V30 M5 18 V30 M-15 24 H15',ink,2),[[0,0],[0,-3],[0,0]],is('frozen')?.25:1.5)
   eyebrow=brows(19,-19,-27,col)
  }
 }else if(is('scanning','verify','compare','reading')){
  if(is('scanning')){
   return line('M-43 -15 V-29 H-30 M43 -15 V-29 H30 M-43 15 V29 H-30 M43 15 V29 H30',c,5)+move(dot(0,0,17,'none',c,5)+dot(0,0,5,c)+line('M-23 0 H23 M0 -22 V22',c,2),[[-17,0],[17,0],[17,0],[-17,0],[-17,0]],3)
  }
  ey=gaze(blink(pair(eye())),is('compare')?13:8);m=flat
  if(is('verify')){m=at(pulse(check(mint)),0,23,.72);eyebrow=brows(16,-16)}
  if(is('compare'))m=line('M-14 21 H14 M-14 29 H14',c,4)
  if(is('reading'))m=at(line('M-19 -5 L0 0 L19 -5 M-19 2 L0 7 L19 2',c,4.5),0,23)
 }else{
  ey=gaze(blink(gentle))
  if(is('listen')){eyebrow=brows(-8,-18);m=at(line('M-12 23 Q0 29 10 24',c,4.6),0,0);extra=at(pulse(line('M0 -6 Q6 0 0 6 M6 -11 Q15 0 6 11',gold,3.3),1.5),48,-5)}
  if(is('coffee')){ey=pair(shut());m=scene?oMouth():at(rect(-14,-7,27,17,4,pale)+line('M13 -5 Q27 0 13 5',pale,4)+move(line('M-4 -11 L-2 -16 M4 -11 L6 -16',pale,3),[[0,0],[2,-3],[0,0]],1.5),0,19)}
  if(is('treadmill')){ey=move(pair(eye()),[[2,0],[7,2],[2,0]],.75);m=at(line('M-22 0 H19 M-9 8 H12',gold,4),0,21);eyebrow=brows(15,-15)}
  if(is('chair-ride')){ey=move(pair(eye()),[[-12,0],[12,0],[-12,0]],3);m=laugh()}
  if(is('repair')){ey=pair(eye(),gear(sky));m=line('M-12 23 Q-5 30 14 21',cyan,5.6)}
 }
 const features=eyebrow+ey+m+extra
 return features
}

// Separate moulding, rim, recessed glass and LED planes. Origin is the visor centre.
function helmet(){
 let s='', ear=p('M-87 -26 C-117 -29 -117 29 -89 29 Q-78 3 -87 -26',chrome,ink,4)+line('M-102 -8 Q-104 1 -101 11','#f1f8fe',2.4)+line('M-96 15 L-95 20','#42576c',2)
 if(!small){
  let r=flip(ear)
  if(is('listen','needs-human','question'))r=at(scale(at(r,-86,0),[[1,1],[1,1],[1.19,1.24],[1.19,1.24],[1,1]],6),86,0)
  s=ear+r
 }
 let caseD='M0 -78 C72 -78 91 -62 91 -1 C91 62 76 74 0 74 C-76 74 -91 62 -91 -1 C-91 -62 -72 -78 0 -78Z'
 let screen='M0 -53 C61 -53 74 -43 74 2 C74 49 62 56 0 56 C-62 56 -74 49 -74 2 C-74 -43 -61 -53 0 -53Z'
 s+=p(caseD,shell,ink,4)
 s+=alpha(fill('M-86 -26 C-73 -63 -47 -68 6 -68 Q58 -68 74 -53 Q50 -76 0 -75 Q-79 -76 -86 -26Z','white'),.87)
 s+=alpha(fill('M-87 -7 C-78 50 -75 60 0 64 C73 64 82 44 87 5 Q87 68 23 71 Q-78 81 -85 32Z','#516c85'),.52)
 s+=both(d=>alpha(line('M'+(34*d)+' -73 q0 11 '+(-4*d)+' 18','#7991a7',2.9),.61))
 s+=at(p(screen,'#c4d6e5','#f2fbff',3),0,1.7,1.045)
 s+=p(screen,glass,'#132636',4)+alpha(line('M-68 1 Q-70 -43 -30 -45 Q14 -51 47 -43','#071829',6),.42)
 s+=alpha(fill('M-64 -19 Q-58 -43 -22 -42 Q-15 -41 -23 -37 Q-47 -29 -58 -16 Q-65 -9 -64 -19Z','#a7c7df'),.23)+alpha(oval(-47,-34,6,2.7,'white'),.16)
 s+=alpha(line('M40 48 Q63 44 65 29','#bddfec',2.2),.23)
 s+=at(eyes(),0,1,small?1.12:1)
 if(!small){
  if(is('working','angry','kick-pc','overheated','question-while-working'))s+=both(d=>at(steam(d),d*88,-19,scene?1.06:.93,d*6))
  if(is('listen','needs-human'))s+=at(pulse(line('M-4 -9 Q7 0 -4 9 M1 -15 Q19 0 1 15','#608da5',3.3),1.5),109,-30,.73,-22)
  if(is('surprised','oops','hello','curious','energised'))s+=at(pop(line('M0 0 L6 -15 M9 5 L23 -5 M12 14 L24 14',is('oops')?'#e59b5b':'#5f99b2',4)),80,-67)
  if(is('excited','delighted','wink','thanks'))s+=both(d=>at(pulse(star(d>0?'#e8ad4c':'#69bbcf'),1.5,1.3),d*95,d>0?-61:-47,1.1))
  if(is('sleeping'))s+=at(move(line('M-13 0 h13 l-13 14 h13 M8 -19 h16 l-16 17 h16','#5d849f',4.6),[[0,2],[4,-9],[0,2]],3),67,-72)
  if(is('frozen'))s+=both(d=>at(pulse(times(3,i=>at(line('M0 -13 V13 M-4 -9 L0 -5 L4 -9 M-4 9 L0 5 L4 9','#76b9e6',2.6),0,0,1,i*60)),2),d*96,-42,1.2))
  if(is('electric'))s+=both(d=>at(pulse(bolt('#ecae4a'),1.5),d*94,-54,1,d*14))
  if(is('idea')&&!scene)s+=at(pop(lamp()),65,-79,.68,19)
  if(is('love'))s+=at(pulse(heart(),1.5),86,-59,.75,20)
 }
 return s
}
const tilt=is('question','listen','needs-human','curious','uncertain','wink','confused','suspicious','thinking','shy','oops','thanks','compare','low-energy','frustrated')?1:0
function head(){
 let s=helmet()
 if(small)return at(s,120,120,1.213)
 if(is('dizzy'))s=rot(s,[-5,8,2,-9,-5],2)
 else if(is('frozen','electric','overheated'))s=move(s,[[-2,0],[1,1],[2,0],[-1,-1],[-2,0]],.5)
 else if(tilt)s=rot(s,is('compare','confused')?[-7,-7,7,7,-7]:act(is('suspicious')?4:0,is('question','uncertain','thinking','curious','shy')?-10:9),6,is('compare','confused')?undefined:beat)
 if(is('working','question-while-working'))s=rot(s,[2,4,3,1,2],1.5)
 if(is('angry','kick-pc'))s=rot(s,[0,-6,7,5,0,0],6,[0,.28,.35,.42,.55,1])
 if(is('amused','treadmill'))s=move(s,[[0,0],[0,4],[0,0]],.5)
 if(!scene)return at(s,120,120,is('listen','needs-human','working','overheated','question-while-working','angry','kick-pc')?.91:is('oops','question')?.955:1)
 return s
}
// Articulated arm. Forearm and palm rotate about the elbow, elbow about the shoulder.
const jointDisc=r=>dot(0,0,r,band,ink,2.8)+dot(0,0,r*.66,ball,ink,1.4)+dot(-r*.15,-r*.25,r*.16,pale)
function link(len,r=10){
 return rect(-r,-r,len+2*r,2*r,r,shell,ink,2.7)+alpha(line('M0 '+(-r*.55)+' h'+len,'#fff',1.8),.9)+line('M'+(len*.68)+' '+(-r*.9)+' q-2 '+r+' 0 '+(r*1.78),'#687f94',1.6)
}
const fist=p('M-10 4 Q-14 -7 -7 -10 Q-2 -15 2 -12 Q9 -13 11 -7 Q18 -3 12 4 L8 9 Q-2 14 -10 4Z',ball,ink,2.5)+line('M-6 -9 l5 4 M2 -11 L5 -6 M9 -8 L10 -4 M-10 1 Q0 -7 4 2 L-2 6',ink,2)
const palm=p('M-11 6 L-19 -3 C-22 -8 -18 -11 -14 -8 L-10 -5 L-12 -17 Q-11 -23 -6 -20 L-4 -10 L-3 -23 Q0 -28 4 -23 L4 -10 L7 -19 Q12 -23 14 -16 L11 -6 Q19 -14 19 -7 L14 5 Q9 14 -2 14 Q-9 13 -11 6Z',shell,ink,2.5)+line('M-10 -4 Q-2 -4 0 4 M4 -8 L4 -5 M-4 -10 L-4 -6','#4c6074',1.8)
const typing=p('M-15 0 Q-10 -11 3 -10 Q15 -10 18 -1 C21 6 16 9 13 5 Q10 12 5 7 Q-2 13 -6 5 Q-16 10 -15 0',shell,ink,2.4)+line('M13 5 Q11 -1 8 -2 M5 7 Q4 1 0 0 M-6 5 L-7 3',ink,2)+line('M-8 -4 Q0 -9 8 -6','white',2)
const thumb=p('M-8 9 L-9 -5 Q-3 -10 -4 -18 C-3 -25 6 -22 5 -10 L4 -6 L13 -6 Q20 -5 16 1 Q18 6 14 8 Q15 14 7 14Z',shell,ink,2.6)+line('M15 1 h-8 M14 7 h-8',ink,2)
const roll=(s,angles,t,k)=>Array.isArray(angles)?rot(s,angles,t,k):at(s,0,0,1,angles||0)
function arm(x,y,a,b,h=fist,c=0,l=30,m=30,t=6,k){
 let fore=link(m,9.8)+at(roll(h,c,t,k),m,0)+at(jointDisc(7),0,0)
 let full=link(l,8.5)+at(roll(fore,b,t,k),l,0)+at(jointDisc(10.3),0,0)
 return at(roll(full,a,t,k),x,y)
}
function reach(x,y,X,Y,U,V,h=fist,c=0,z=1){
 const seg=(x,y,a,b,r)=>at(link(Math.hypot(a-x,b-y),r),x,y,1,Math.atan2(b-y,a-x)*180/Math.PI)
 return seg(x,y,X,Y,8.5)+at(jointDisc(10),x,y)+seg(X,Y,U,V,10)+at(jointDisc(7),X,Y)+at(h,U,V,z,c)
}
function body(x,y){
 let b=rect(-15,-53,30,26,8,band,ink,3)+p('M-21 -31 Q0 -39 21 -31 Q35 -27 33 8 Q32 33 0 34 Q-32 33 -33 8 Q-35 -27 -21 -31Z',shell,ink,3.3)
 b+=line('M-25 -18 Q-24 -25 -15 -25 M-21 22 Q0 32 21 22','#f7fcff',2.5)
 b+=rect(-19,-18,38,27,6,joint,ink,1.8)+rect(-16,-15,32,21,4,accent)
 b+=alpha(fill('M-15 -13 H9 L-3 3 H-15Z','white'),.22)
 b+=is('finished','energised')?at(check('#246e57',6),0,-5,.54):is('electric','overheated','low-energy')?at(bolt('#854a30'),0,-5,.5):line('M-9 -7 l4 4 -4 4 M0 0 H8','#3d6c80',2)
 b+=times(3,i=>rect(-7+6*i,15,3.5,3.5,1,'#667e92'))
 return at(b,x,y)
}
const shoe=p('M-15 -9 Q-7 -16 6 -11 Q20 -8 19 4 Q16 10 -16 7 Q-21 4 -15 -9',shell,ink,2.7)+line('M-17 3 Q0 6 17 3','#41576d',3)+line('M3 -8 Q9 -8 11 -5','#f5fbff',2.4)
const floorShadow=(x,y,w)=>alpha(oval(x,y,w,6,'#516880'),.22)
function leg(d,a=0,b=0,c=0,t=6,k){
 let shin=link(23,9.6)+at(roll(shoe,c,t,k),23,0,1,-90)+jointDisc(7)
 return at(roll(link(22,9)+at(roll(shin,b,t,k),22,0),a,t,k),d*16,0,1,90)
}
const legs=()=>leg(-1,11,0,-12)+leg(1,-11,0,12)
function sparks(x,y,n=9){
 const colors=[gold,'#de8073','#62b9c9','#8bbfa0']
 return times(n,i=>at(fade(move(rot(rect(-2,-5,4,10,1,colors[i%4],ink,1),[i*48,i*48+320],3),[[0,4],[i%2?-6:7,-17],[i%2?7:-6,28]],3),[0,1,.95,0],3),x+Math.sin(i*2.7)*88,y+Math.cos(i*5)*22))
}


function desk(x=10,y=176,w=220,h=42){
 let a=rect(7,8,w-14,h-14,4,u('shadow'),'#5a3f34',2.5)+both(d=>rect(d<0?6:w-22,9,16,h-9,3,u('wood'),'#593d32',2.7)+line('M'+(d<0?10:w-18)+' 21 v'+(h-28),'#e7c29c',2))
 return at(a+rect(0,-1,w,18,6,u('wood'),'#493829',3)+line('M6 4 H'+(w-7),'#fff0d6',2)+line('M6 12 H'+(w-7),'#c78c66',1.8),x,y)
}
function monitor(x,y,z=1){
 const bezel=p('M-29 -44 Q-29 -50 -23 -51 L28 -58 Q35 -59 34 -52 L28 -5 Q27 0 21 1 L-30 6 Q-37 6 -35 -2Z',band,ink,3)
 let screen=p('M-24 -44 L28 -51 L22 -6 L-29 0Z',is('error','waiting-tool','finished')?glass:u('case'),ink,1.8)
 screen+=line('M-21 -48 L27 -55','#dfecf4',2)
 if(is('waiting-tool'))screen+=at(clock(sky),0,-25,.8)
 else if(is('finished'))screen+=at(check(mint),0,-25,.82)
 else if(is('error'))screen+=line('M-13 -36 L12 -13 M11 -37 L-12 -12',red,6)
 else screen+=line('M-18 -32 L-12 -28 L-19 -22 M-8 -22 L4 -24','#93e7f2',3)+times(4,i=>line('M'+(10+i*3)+' -39 v4','#3f566a',1.45))
 const base=rect(-20,17,43,7,3,band,ink,2.4)+p('M-8 17 L-5 -7 Q-5 -12 0 -12 H6 Q10 -12 10 -7 L14 17Z',u('case'),ink,2.6)+line('M-4 14 L-1 -8','#a7bacc',2)
 return at(bezel+screen+base,x,y,z)
}
function keyboard(){
 let k=rect(-45,-8,90,20,4,band,ink,2.6)+rect(-43,-9,86,16,3,'#6b8196',ink,2.1)
 k+=times(3,r=>times(10,c=>rect(-40+c*8.15,-7+r*4.6,6.7,3.4,.8,r==2&&c==8?accent:'#d8e6ee','#384e65',.6)))
 return g(k,'skewX(-19) rotate(-3)')
}
const back=rect(-55,-36,110,92,18,u('case'),ink,3)+rect(-48,-29,96,75,15,'#556b7e','#354a5c',2.2)+line('M-46 -16 Q-48 -29 -33 -28 H23','#91aabe',2.5)
const cup=()=>line('M9 -6 C30 -11 24 11 11 7','#263d50',6)+line('M9 -6 C30 -11 24 11 11 7','#f4e3cd',2.5)+p('M-14 -10 L14 -10 L12 8 Q12 16 0 16 Q-12 16 -12 8 Z','#f5e5ce',ink,2.6)+oval(0,-10,14,4,'#80503a',ink,2.3)+at(heart('#c57468'),0,3,.32)+both(d=>at(fade(move(line('M0 0 C8 -10 -8 -9 0 -17','#89a3b2',2.6),[[0,0],[d*2,-6],[0,-9]],d==1?3:2),[0,.85,0],d==1?3:2),d*5,-17))
const paper=(variant=0)=>rect(-17,-23,34,46,3,'#fff9eb',ink,2.3)+rect(-12,-16,12,4,1,variant?'#d68a74':'#5fa9c2')+times(4,i=>line('M-12 '+(-6+i*6)+'h'+(i==3?15:23),'#8497ab',1.9))
function station(){
 const work=is('working','question-while-working'), sleep=is('disconnected','sleeping'), mid=sleep||is('thinking','coffee','reading','compare','verify','scanning','frustrated','idea')
 let x=mid?120:87, y=76, z=.68, arms='', foreground='', extra='', behind='', face=head()
 if(!mid)z=.654
 let deskY=177
 if(sleep){
  face=rot(face,[10,14,10],6);y=113;z=.69
  arms=reach(84,146,60,172,128,172,typing,5)+reach(156,146,181,173,118,173,flip(typing),-5)
  if(is('disconnected'))extra=at(fade(line('M-6 0 H-15 V-13 M6 0 H15 V13','#829bad',4)+rect(-12,-7,8,14,2,band,ink,2)+rect(4,-7,8,14,2,band,ink,2)+line('M4 -15 L-5 15','#a66e69',3),[.65,1,.65],6),171,39,1.14,16)
 }else if(work){
  // Shoulder sockets fixed. Contact pose at the bottom of each alternating stroke.
  const key=[0,.18,.38,.55,.72,1]
  arms=arm(54,135,105,[-106,-106,-115,-113,-108,-106],typing,[0,0,9,7,1,0],37,51,.5,key)+arm(119,134,34,[108,103,84,86,103,108],at(typing,0,0,.92),[-145,-141,-120,-122,-139,-145],36,22,.5,key)
  if(is('question-while-working'))extra=at(pulse(p('M-17 -13 Q-15 -19 0 -19 Q20 -19 20 -4 Q20 9 2 10 L-9 17 L-8 9 Q-20 5 -17 -13',lilac,ink,2.4)+at(qmark(ink),1,-5,.43),2),192,53,1.07)
 }else if(is('waiting-tool')){
  face=rot(face,[0,0,12,12,0,0],6,[0,.15,.29,.59,.7,1])
  arms=reach(57,134,44,163,86,167,typing)+arm(117,134,24,[127,127,178,178,127,127],at(fist,1,0,1.05)+at(clock('#ffc066','#3b4d60'),-10,-1,.59),[0,0,0,0,0,0],32,31)
  x=84;y=77
 }else if(is('question','needs-human','error','finished','delighted')){
  arms=reach(52,137,47,166,88,169,typing)
  if(is('question'))arms+=arm(116,136,18,[-64,-64,-99,-89,-99,-64,-64],at(palm,0,0,.76),75,37,42)
  if(is('needs-human'))arms=reach(52,134,32,158,70,152,at(palm,0,0,.69),65)+reach(119,133,145,143,134,100,at(palm,0,0,.73),23)
  if(is('finished'))arms+=arm(120,134,44,[-70,-84,-103,-89,-70],thumb,38,19,17)
  if(is('error'))arms+=reach(116,132,142,128,121,59,at(palm,0,0,.9),-40)
  if(is('delighted')){
   arms=arm(54,134,147,[97,97,128,128,101,97],fist,0,19,30)+arm(119,134,20,[-67,-67,-103,-103,-85,-67],fist,0,28,39)
   behind=sparks(117,59,14)
  }
 }else if(is('thinking')){
  face=move(face,[[0,0],[0,6],[0,5],[0,0]],6);y=73
  arms=both(d=>reach(x+34*d,137,x+53*d,169,x+6*d,116,d<0?typing:flip(typing),d*28,1.05))
  extra=times(3,i=>at(fade(dot(0,0,3+i,'#88bdcf',ink,1.6),[.3,1,.3],3),188+i*12,56-i*11))
 }else if(is('coffee')){
  y=79;face=rot(face,act(0,6),6,beat)
  arms=reach(85,139,65,167,103,170,typing)+arm(152,137,47,act(-215,-177),at(cup(),-19,-4,1.06)+fist,act(168,130),35,43,6,beat)
  extra=oval(142,178,25,5,pale,ink,2)
 }else if(is('reading')){
  foreground=at(p('M-50 -23 Q-21 -30 0 -14 Q21 -30 50 -23 V17 Q20 12 0 27 Q-20 12 -50 17Z','#688ea2',ink,3)+line('M0 -14 V25 M-43 -17 Q-19 -20 -6 -11 M6 -11 Q22 -19 42 -17','#ecf6f9',2.7)+at(star(gold),-24,-1,1.1)+scale(fill('M0 -13 Q19 -38 42 -32 L42 10 Q22 11 0 25Z','#fff2d6'),[[.06,1],[.06,1],[1,1],[-1,1],[-.06,1],[.06,1]],6),120,153)
  foreground+=both(d=>reach(120+d*35,137,120+d*62,166,120+d*48,155,fist))
 }else if(is('verify','compare')){
  foreground=both(d=>reach(x+32*d,133,x+57*d,162,x+46*d,157,fist))
  if(is('compare'))foreground+=both(d=>at(move(at(paper(d==1),0,-12,1.12,d*13),[[0,0],[0,-12*d],[0,-12*d],[0,12*d],[0,0]],6),x+45*d,157))
  else foreground+=at(paper(),-1+120,147,1.34)+at(pop(check('#4a9979',7)),123,151,.71)+at(rot(rect(-3,-25,6,41,2,gold,ink,2)+fill('M-3 -25 L0 -33 L3 -25',ink),[-25,-33,-25],1),156,164)
 }else if(is('idea')){
  y=88;z=.648
  arms=reach(86,139,67,168,113,170,typing)+arm(152,141,16,act(-86,-116),fist+rect(-6,-26,8,22,4,shell,ink,2.4),85,40,36,6,beat)
  extra=at(pop(lamp()),190,53,.81,24)
 }else if(is('scanning')){
  arms=reach(84,135,65,167,112,171,typing)+arm(153,138,20,[-154,-143,-154],line('M0 0 L6 -27',ink,7)+alpha(dot(6,-38,22,'#95d8f3','#2c536d',5),.64)+line('M-8 -43 Q-5 -52 5 -53','white',3)+fist,115,34,31,3)
  foreground=at(paper(),128,177,.79,74,.56)
 }else if(is('frustrated')){
  arms=reach(85,136,61,163,104,171,typing)+arm(152,138,-7,act(-93,-123),palm,108,33,71,6,beat)
  extra=at(rot(line('M-16 -5 Q-17 -17 11 -10 Q29 -4 3 2 Q-19 6 -15 -3 Q-6 -13 8 -4 T-3 10 L6 14',joint,2.5),[0,11,-11,0],1.5),193,34)
 }
 return floorShadow(121,219,100)+behind+at(back,x,128,1)+body(x,151)+at(face,x,y,z)+desk()+(!mid?at(keyboard(),112,179,.99)+monitor(197,152,.96):'')+arms+foreground+extra
}

function kick(){
 const tower=is('kick-pc'),keys=[0,.17,.265,.32,.354,.38,.45,.58,.67,1]
 const impact=[0,0,0,0,1,.8,0,0,0,0], knee=[0,14,44,-2,-66,-63,-18,6,0,0]
 const kickLeg=leg(1,knee,[0,3,14,23,-22,-25,-14,-8,0,0],[0,-4,-12,6,23,22,12,0,0,0],6,keys)
 const bootX=69+16+45
 const table=desk(132,138,99,81)+monitor(184,119,.78)+at(keyboard(),162,140,.46)
 const pc=rect(141,140,43,78,6,u('case'),ink,3.2)+rect(147,146,31,13,2,band,ink,2)+times(4,i=>rect(149,173+i*6,27,3,1,ink))+dot(172,207,3.8,red)+line('M185 200 Q229 211 220 171',ink,3)+monitor(201,152,.85)
 const target=around(tower?pc:table,tower?178:217,218,impact.map(x=>x*5),6,keys)
 let flash=at(fade(scale(fill('M0 -34 L5 -15 L20 -23 L16 -7 L34 -1 L17 5 L26 19 L6 11 L-1 35 L-7 12 L-23 23 L-17 3 L-31 -5 L-12 -9 L-19 -24 L-3 -14',gold)+at(star('#fffcec'),0,0,1.66),impact,6,keys),impact,6,keys),bootX+7,163)
 const hero=at(leg(-1,13,-4,-6)+kickLeg,69,166)+body(69,139)+at(roll(head(),impact.map(i=>i*-7),6,keys),70,79,.585)
 let arms=arm(40,129,130,-53,fist,0,25,24)+arm(99,131,45,impact.map(i=>-105+i*64),fist,0,20,20,6,keys)
 return at(at(floorShadow(121,221,104)+target+hero+arms+flash,-120,-120),120,120,.926)
}
const weight=rect(-23,-4,46,8,2,band,ink,2)+both(d=>rect(d*17-5,-14,10,28,4,band,ink,2.4)+rect(d*24-3,-10,6,21,3,u('case'),ink,2))
const wrench=p('M-3 15 L-5 -19 Q-18 -26 -7 -38 L-5 -28 L4 -28 L7 -38 Q18 -26 5 -19 L4 15Z',shell,ink,2.6)
const tool=line('M0 -3 V-36',ink,6)+line('M0 -3 V-36','#c2d4df',2.4)+rect(-6,-18,12,35,3,red,ink,2.4)
function play(){
 const run=is('treadmill'), ride=is('chair-ride')
 let x=120,y=143,z=.693,hY=76,bot='',props='',front='',arms='',base='',fac=head()
 if(run){
  let marks=times(8,i=>rect(15+i*26,0,13,3,1.4,'#a8b7c8'))
  base=rect(24,206,191,19,9,u('case'),ink,3)+line('M205 211 L216 130 L187 130',ink,12)+line('M205 211 L216 130 L187 130','#9ab0c2',6)+rect(192,119,35,16,5,glass,ink,2.6)+line('M197 128 L208 128 L212 124 L218 128',mint,2)
  base+=el('svg',{x:42,y:209,width:156,height:3,overflow:'hidden'},move(marks,[[0,0],[-26,0]],.5))+both(d=>dot(120+84*d,216,6,band,ink,2))
  let a=[45,-2,-54,5,45],b=[39,20,2,9,39]
  bot=at(leg(-1,a,b,[0,17,51,3,0],1)+leg(1,[-54,5,45,-2,-54],[2,9,39,20,2],[51,3,0,17,51],1),110,151)
  x=116;y=125;z=.62;hY=66
  arms=arm(82,114,[35,110,142,110,35],-84,fist,0,27,24,1)+arm(144,113,[121,75,18,75,121],-94,fist,0,25,24,1)
  fac=at(fac,9,1,1,7)
 }else if(ride){
  base=at(back,117,127,.923)+rect(66,165,102,17,8,band,ink,3)+rect(109,182,14,22,4,chrome,ink,3)+line('M80 212 Q115 193 153 212',joint,9)
  base+=times(3,i=>at(spin(dot(0,0,9,joint,ink,2)+dot(0,0,4,'#95a7b6')+dot(0,-4,2,pale),1,1.5),80+i*36,216))
  y=135;hY=74;z=.64
  bot=at(leg(1,[-68,-36,-15,-65,-68],[-2,1,-2,2,-2],14,3)+leg(-1,[-20,-72,-24,-10,-20],4,25,3),120,161)
  arms=arm(89,127,158,17,at(palm,0,0,.7),-89)+arm(152,126,22,-56,at(palm,0,0,.72),96)
 }else{
  bot=at(legs(),120,166)
  arms=both(d=>arm(120+d*31,129,d<0?122:58,d<0?27:-27,at(palm,0,0,.72),d*116,25,26))
 }
 if(is('hello','energised','ready')){
  arms=arm(89,130,118,is('ready')?[30,50,30]:-34,is('ready')?at(palm,0,0,.72):fist,-92,25,29)
  arms+=is('hello')?arm(151,131,17,[-88,-117,-81,-114,-88],at(palm,0,0,.88),77,37,43,1.5):is('energised')?arm(151,131,33,[-93,-106,-93],thumb,65,35,27,2):arm(151,131,62,[-30,-50,-30],at(palm,0,0,.72),92,25,29)
 }else if(is('dumbbells')){
  hY=78;z=.64
  const bell=at(weight,0,0,.76)+at(fist,0,0,.88)
  arms=arm(89,133,133,[-56,35,114,35,-56],bell,[-77,-168,-247,-168,-77],29,35,3)+arm(151,133,47,[-114,-35,56,-35,-114],bell,[67,-12,-103,-12,67],29,35,3)
 }else if(is('stretch','excited','electric','surprised')){
  const high=is('stretch'), palms=at(palm,0,0,.74)
  z=.64
  arms=arm(89,134,act(142,high?203:174),act(9,high?28:53),palms,-136,38,31,6,beat)+arm(151,134,act(38,high?-23:6),act(-9,high?-28:-53),palms,116,38,31,6,beat)
  if(is('excited'))props=sparks(120,58,8)
  if(is('electric'))props+=both(d=>at(pulse(bolt('#ecc15a'),1.5,1.4),120+94*d,157,1.04,d*22))
 }else if(is('thanks','low-energy','sad','shy','love','amused','oops','frozen')){
  const up=is('amused','oops')
  arms=both(d=>reach(x+31*d,132,x+50*d,159,x+9*d,145,fist,d*22))
  if(is('shy','love'))arms=both(d=>arm(x+31*d,135,d<0?112:68,d<0?[-135,-146,-135]:[135,146,135],fist,0,24,33,2))
  if(is('thanks','low-energy','sad', 'amused','oops')){
   arms=arm(89,130,116,-32,fist)+ (up?arm(151,132,77,act(93,143),at(palm,0,0,.82),168,24,54,6,beat):is('thanks')?reach(151,132,164,159,120,143,at(palm,0,0,.71),-62):arm(151,132,66,33))
  }
  if(is('thanks','low-energy','sad'))fac=move(fac,[[0,0],[0,0],[0,13],[0,10],[0,0]],6)
  if(is('frozen'))arms=reach(89,134,80,154,143,134,fist)+reach(151,134,160,161,99,143,fist)
 }else if(is('blocked')){
  front=rect(25,168,190,25,4,'#f1bc64',ink,3)+times(9,i=>fill('M'+(29+20.5*i)+' 190 l10 -19 h10 l-10 19Z',joint))+both(d=>rect(x+d*84-5,192,10,26,3,chrome,ink,2.5)+rect(x+d*84-13,214,26,7,3,band,ink,2.5))
  arms=arm(89,132,156,78,palm,116,27,25)+arm(151,132,24,-78,palm,54,27,25)
 }else if(is('listen','uncertain','confused','overheated','dizzy','curious','suspicious')){
  arms=arm(88,131,130,[11,36,11],at(palm,0,0,.75),-85,30,30,3)
  arms+=is('uncertain','confused')?arm(152,131,50,[-37,-92,-37],at(palm,0,0,.77),88,30,29,3):arm(152,131,22,is('overheated')?[-77,-117,-77]:[-108,-123,-108],at(palm,0,0,.76),62,39,44,is('overheated')?1:3)
  if(is('curious','suspicious'))arms=reach(89,134,84,157,118,123,fist)+arm(151,133,49,-6,fist)
 }else if(is('repair')){
  arms=arm(89,132,142,[83,106,83],wrench+fist,104,30,25,2)+arm(151,132,38,[-76,-113,-76],tool+fist,74,30,25,3)
 }else if(is('wink')){
  arms=arm(89,132,121,-67,fist)+arm(151,132,27,act(-58,-107),thumb,60,30,33,6,beat)
 }
 let man=base+props+bot+body(x,y)+at(fac,x,hY,z)+arms+front
 if(ride)man=move(at(at(man,-120,-120),118,120,.93),[[-15,0],[-14,0],[15,0],[15,0],[-15,0]],6)
 if(is('excited'))man=move(man,[[0,0],[0,0],[0,4],[0,-10],[0,-13],[0,-9],[0,2],[0,0],[0,0]],3,[0,.27,.39,.45,.51,.57,.65,.71,1])
 return floorShadow(120,run?225:219,run?101:ride?85:63)+man
}
const art=!scene?head():is('angry','kick-pc')?kick():is('working','question-while-working','waiting-tool','question','needs-human','error','finished','delighted','disconnected','sleeping','idea','coffee','thinking','reading','verify','compare','scanning','frustrated')?station():play()
return el('svg',{xmlns:'http://www.w3.org/2000/svg',viewBox:'0 0 240 240',width:512,height:512,'stroke-linecap':'round','stroke-linejoin':'round',role:'img'},el('title',{},state.en+' / '+format)+defs+art)
}
if(typeof module!='undefined')module.exports=roboticon
