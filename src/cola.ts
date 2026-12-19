import {kiosk,overtime,serviceClock} from './beverageUI'
import * as T from 'three'
import {box,orb,glow,texture,V,tube} from './art'
import {at,ao,bevel,brass,black,steel,cream,ice,pipe,flatten,print,lamp,face,led,rand} from './atelier'
import {emblem} from './brand'
import {finish} from './materials'
const P=Math.PI,S=T.MathUtils.smoothstep
const alloy=new T.MeshStandardMaterial({color:0xcfd7de,metalness:.86,roughness:.26,envMapIntensity:1.53})
const red=finish(0x961e1f,'paint'),rubber=finish(0x151d28)
const label=texture(1536,1024,(c,w,h)=>{
 c.fillStyle='#b60915';c.fillRect(0,0,w,h)
 for(let j=0;j<20000;j++){c.fillStyle=j%2?'#f0a89b14':'#11040613';c.fillRect(w*rand(),h*rand(),.8,rand()*4)}
 for(let x of [384,1152]){
 c.save();c.translate(x,0)
 c.strokeStyle='#85121c';c.lineWidth=100;c.beginPath();c.moveTo(-470,796);c.bezierCurveTo(-140,826,190,605,386,615);c.stroke()
 c.textAlign='center';c.fillStyle='#ffedcf';c.font='bold 27px Arial';c.fillText('N E W   E A R T H     •     0 9',0,97)
 emblem(c,-73,129,146)
 c.transform(1,-.12,-.146,1,57,0);c.font='1000 226px Arial Black, Arial';c.fillStyle='#fff3d3';c.fillText('E9',-5,464)
 c.font='italic bold 190px Georgia';c.fillText('Cola',29,629)
 c.restore()
 c.fillStyle='#ffebc5';c.font='bold 28px Arial';c.textAlign='center';c.fillText('O R I G I N A L    •    330 mL',x,913)
 }
 for(let y of [32,51,958,977]){c.fillStyle='#f4b975';c.fillRect(0,y,w,5)}
 for(let i=0;i<3;i++){
 c.beginPath();c.moveTo(0,782+i*18)
 for(let x=0;x<=w;x+=2)c.lineTo(x,749+68*Math.sin(4*P*x/w)+i*18)
 c.lineWidth=i===1?18:6;c.strokeStyle=i===1?'#ffeed4':'#ec9e5c';c.stroke()
 }
 c.fillStyle='#ecdcbf';c.fillRect(690,325,153,211);c.fillStyle='#301516'
 for(let i=0;i<40;i++)c.fillRect(701,334+4.74*i,131,rand()*5)
})
// Seam at the back, one complete lockup facing the player.
label.wrapS=T.RepeatWrapping;label.offset.x=.25
const ink=new T.MeshPhysicalMaterial({map:label,roughness:.287,metalness:.34,clearcoat:.74,clearcoatRoughness:.227,envMapIntensity:1.47})
function lathe(pts,n=56){return new T.LatheGeometry(pts.map(([x,y])=>new T.Vector2(x,y)),n)}
const body=lathe([[0,-.066],[.021,-.069],[.025,-.072],[.029,-.072],[.03,-.069],[.0349,-.062],[.0349,.053],[.034,.057],[.03,.063],[.029,.068],[.031,.069],[.031,.072],[.027,.072],[.026,.069],[0,.069]])
const wrap=lathe([[.035,-.062],[.035,.054]])
function rim(g,x,y,z,r,w,k=1,m=alloy){
 const a=box(g,m,x,y,z,1,k,1,new T.TorusGeometry(r,w,9,44));a.rotation.x=-P/2;return a
}
let master
function can(openable=false){
 if(master&&!openable)return master.clone()
 const p=new T.Group()
 p.add(new T.Mesh(body,alloy),new T.Mesh(wrap,ink))
 rim(p,0,.071,0,.0296,.00122)
 rim(p,0,.0692,0,.023,.00067)
 rim(p,0,-.071,0,.027,.00104)
 if(openable)orb(p,black,0,.069,.012,.02,.001,.016)
 rim(p,0,.0697,.012,.0094,.00062,.803)
 if(!openable)rim(p,0,.071,-.006,.0061,.0021,1.57)
 orb(p,steel,0,.071,.003,.013,.002,.006)
 tube(p,alloy,0,.072,.001,.004,.0018,.004)
 flatten(p)
 if(!openable)master=p;return p
}
function wet(p){
 let g=new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.MeshPhysicalMaterial({color:0xdbeaff,metalness:.33,roughness:.06,transparent:true,opacity:.57,clearcoat:1}),182)
 let o=new T.Object3D()
 for(let i=0;i<182;i++){
  let a=rand()*P*2,r=.00027+.00081*rand()**3
  o.position.set(.035*Math.sin(a),rand()*.109-.058,.035*Math.cos(a));o.scale.set(r,r*1.42,r);o.updateMatrix()
  g.setMatrixAt(i,o.matrix)
 }
 p.add(g)
}
export function beverage(p,x,y,z){
 let g=at(p,x,y,z),o=can();g.add(o);o.position.y=.072;wet(o);return g
}
function graphics(g,state,count){
 g.fillStyle='#031222';g.fillRect(0,0,640,900)
 g.fillStyle='#0a2c42';g.fillRect(24,30,592,99)
 g.fillStyle='#aaeeff';g.font='bold 27px monospace';g.fillText('E9   /   GALLEY   03        3°C',50,91)
 g.fillStyle='#153348'
 for(let i=0;i<7;i++)g.fillRect(40,157+i*91,562,1)
 const color=state===1?'#ff6950':state===2?'#ffbf5e':'#66efdc'
 g.fillStyle=color;g.font='bold 65px Arial';g.fillText(['E9 Cola','DECLINED','SERVICE','RELEASE'][state],52,259)
 g.font='bold 34px Microsoft YaHei';g.fillText(['冰镇原味   /   330 mL','可用余额不足','本地检修模式','老方　 /　团队建设'][state],52,335)
 g.strokeStyle=color;g.lineWidth=3;g.strokeRect(51,400,535,242)
 if(state===0||state===1){
  g.font='bold 30px monospace';g.fillText('CREDIT      '+(state?'0.00':'— — —'),88,462)
  g.font='bold 68px monospace';g.fillText('¥  3.00',91,567)
 }else{
  g.font='28px monospace'
  ;['> PANEL  B      ONLINE','> MOTOR  01 – 06    OK','> '+(state===3?'OVERRIDE   /   ALL':'TEST   /  SINGLE')].forEach((l,i)=>g.fillText(l,78,455+i*65))
 }
 g.fillStyle=color;g.fillRect(51,721,535,102)
 g.fillStyle='#05162a';g.textAlign='center';g.font='bold 36px monospace';g.fillText(['TAP  TO  PAY','TRY  AGAIN','RUN  TEST','STOCK    '+String(count).padStart(2,'0')][state],319,787)
 g.textAlign='left'
}
export function vending(s,tone){
 const p=at(s,8.01,0,.821,P),m=at(p,0,0,0)
 bevel(m,black,0,1.312,0,1.98,2.65,.742,.103)
 bevel(m,steel,0,1.36,.281,1.937,2.47,.261,.079)
 bevel(m,rubber,0,1.378,.333,1.836,2.364,.204,.08)
 for(let k of [-1,1]){
  bevel(m,red,.928*k,1.36,.374,.088,2.481,.13,.035)
  box(m,steel,.864*k,1.423,.454,.01,2.13,.036)
  for(let y of [.24,.697,1.982,2.465]){
   tube(m,alloy,k*.934,y,.447,.036,.024,.036).rotation.x=P/2
   box(m,black,k*.934,y,.46,.022,.006,.004)
  }
 }
 bevel(m,red,0,2.372,.438,1.719,.277,.106,.037)
 const head=texture(1536,206,c=>{
  emblem(c,58,31,139);c.fillStyle='#fff2da';c.font='italic bold 151px Georgia';c.fillText('E9 Cola',251,151)
  c.font='bold 35px Arial';c.fillText('N E W   E A R T H',1086,95);c.fillText('R E S E R V E    09',1086,145)
 })
 face(m,new T.MeshBasicMaterial({map:head,transparent:true}),0,2.375,.494,1.652,.225)
 // Recessed glass-front rack and actual feed helixes.
 bevel(m,black,-.272,1.522,.419,1.163,1.347,.072)
 const cans=[],coils=[]
 for(let j=0;j<5;j++){
  const y=.963+j*.241
  bevel(m,steel,-.272,y,.526,1.094,.049,.181,.01)
  box(m,'#dcf6ff',-.272,y-.024,.619,1.066,.006,.009)
  for(let i=0;i<6;i++){
   const x=-.724+i*.181,o=can()
   o.scale.setScalar(1.216);o.position.set(x,y+.111,.547);p.add(o)
   cans.push(o)
   let helix=at(p,x,y+.091,.484)
   pipe(helix,alloy,Array.from({length:64},(_,k)=>[.064*Math.cos(k*.247),.064*Math.sin(k*.247),k*.00214]),.0033)
   coils.push(helix)
   print(m,String.fromCharCode(65+j)+(i+1)+'    3.00',x,y,.619,.119,.027,'#c8efff','#092033')
  }
 }
 for(let x of [-.832,.291])box(m,ice,x,1.55,.579,.016,1.196,.016)
 const glass=new T.MeshPhysicalMaterial({roughness:.081,metalness:.38,transparent:true,opacity:.128,clearcoat:1,color:0x9accdd,depthWrite:false})
 face(m,glass,-.269,1.57,.641,1.136,1.21)
 bevel(m,steel,.581,1.564,.466,.505,1.242,.101,.036)
 bevel(m,rubber,.58,1.829,.523,.445,.62,.035)
 const ui=texture(640,900,g=>graphics(g,0,30))
 face(m,new T.MeshBasicMaterial({map:ui}),.58,1.832,.545,.391,.55)
 bevel(m,black,.58,1.39,.536,.411,.177,.059)
 for(let k of [-1,1])box(m,ice,.58+.153*k,1.399,.569,.01,.117,.006)
 print(m,'ID   )))',.58,1.399,.57,.195,.062,ice)
 const flap=at(p,.381,1.117,.594)
 bevel(flap,black,.193,0,0,.395,.275,.03)
 print(flap,'M A I N T   /   09',.193,.056,.017,.256,.038)
 for(let i=0;i<8;i++)box(flap,steel,.064+.036*i,-.029,.019,.024,.061,.01)
 const service=kiosk(p,tone)
 // Collection bin, hinged safety visor and air intake.
 bevel(m,steel,-.194,.605,.453,1.292,.48,.18,.055)
 bevel(m,0x050914,-.194,.61,.539,1.181,.363,.068)
 led(m,-.195,.8,.586,1.066)
 bevel(m,alloy,-.195,.414,.617,1.236,.042,.204)
 const shield=at(p,-.194,.776,.604)
 bevel(shield,black,0,-.148,0,1.139,.279,.039)
 print(shield,'P U S H     /     取 货',0,-.155,.023,.501,.061)
 for(let j=0;j<15;j++)box(m,steel,.662,.382+j*.027,.469,.294,.012,.043)
 for(let j=0;j<36;j++)box(m,black,(j-17.5)*.045,.231,.469,.024,.126,.058)
 lamp(m,0xffcabc,0,2.029,1.37,2.062,3)
 lamp(m,0x8cdfff,-.29,1.95,.798,.348,1.68)
 flatten(m)
 let pay=at(p,0,0,0)
 bevel(pay,0x163757,0,0,0,.156,.103,.007)
 print(pay,'E9     /     FANG',0,.014,.005,.139,.026,ice)
 box(pay,brass,-.034,-.023,.005,.046,.023,.004)
 let spill=Array.from({length:17},(_,i)=>{
  let o=can();p.add(o)
  let shadow=at(p,0,0,0);ao(shadow,0,0,0,.285,.151)
  const j=(i*7)%17
  const x=(j%6-2.5)*.403+rand()*.084,z=1.028+Math.floor(j/6)*.493+rand()*.279
  return {o,shadow,x,z,time:10.87+.171*i,turn:rand()*1.91-1}
 })
 let hero=can(true);wet(hero);p.add(hero)
 let tab=at(hero,0,.072,.004);rim(tab,0,0,-.01,.006,.00185,1.49);orb(tab,alloy,0,0,-.003,.012,.002,.006)
 let seal=at(hero,0,.07,.004);orb(seal,alloy,0,0,.008,.02,.0012,.016)
 let fizz=Array.from({length:23},()=>orb(hero,ice,0,0,0,.0015,.0015,.0015))
 let previous=''
 function sound(time,dt){
  service.sound(time,dt)
  const u=serviceClock(time)
  dt=u-serviceClock(time-dt)
  function hit(at,f,d,end,v=.055,wave='triangle'){if(u-dt<at&&u>=at)tone(f,d,end,v,wave)}
  hit(2.08,1440,.127,1440);hit(2.38,393,.252,268);hit(2.56,289,.25,183)
  hit(7.62,169,.193,58,.19);hit(8.91,486,.057,129,.21)
  for(let j=0;j<5;j++)hit(9.07+j*.094,680+92*j,.105,640+j*86)
  hit(9.64,57,1.5,138,.055,'sawtooth')
  for(let {time} of spill)for(let [n,y] of [[0,0],[1,.34],[2,.49],[3,.56]]){
   let f=527+155*Math.sin(time*12+n)
   hit(time+y,f,.112,139,.123/(1+n));hit(time+y+.006,3*f,.103,2.72*f,.051/(1+n))
  }
  hit(16.356,724,.082,90,.2);hit(16.45,3545,.4,430,.064,'sawtooth')
 }
 function draw(u,done,cut,hands){
  let active=u>=0
  if(!active)u=done?19:0
  const time=active?u:done?19+overtime:0
  u=serviceClock(time)
  service.draw(time,hands[1])
  const count=spill.filter(a=>a.time<=u).length,mode=u<2.39?0:u<7.68?1:u<9.08?2:3
  if(previous!==mode+'-'+count+'-'+(u>=13.91)){
   graphics(ui.image.getContext('2d'),mode,30-count-(u>=13.91?1:0));ui.needsUpdate=true;previous=mode+'-'+count+'-'+(u>=13.91)
  }
  for(let i=0;i<30;i++){
   let k=i%6*5+Math.floor(i/6)
   cans[i].visible=k>=count+(u>=13.91?1:0)
   coils[i].rotation.z=Math.min(6.283,Math.max(0,u-9.54-.17*k)*7.4)
  }
  let card=S(u,1.19,2.07)*(1-S(u,2.9,3.96))
  pay.visible=card>.003;pay.position.set(.58+.131*(1-card),1.399-.482*(1-card),.596+.4*(1-card))
  flap.rotation.y=-1.84*S(u,7.45,8.12)
  shield.rotation.x=-1.179*S(u,10,10.74)
  for(let [i,b] of spill.entries()){
   let a=u-b.time,roll=Math.max(0,a-.305),l=1-Math.exp(-3.1*roll),x0=-.19+.417*Math.sin(i*13.36)
   let y=a<.305?.492-4.905*a*a:.037+.089*Math.abs(Math.sin(roll*18))*Math.exp(-roll*7)
   b.o.visible=b.shadow.visible=a>=0
   b.o.position.set(x0+(b.x-x0)*l,y,.672+Math.min(.305,Math.max(0,a))*1.04+(b.z-.989)*l)
   b.shadow.position.set(b.o.position.x,.002,b.o.position.z)
   b.o.rotation.set(-(b.o.position.z-.66)/.035,b.turn*l,1.57+.287*Math.exp(-roll*6)*Math.cos(a*26),'YXZ')
  }
  // The last tin is caught and lifted from the lip of the machine.
  const grab=S(u,14.25,15.39)*(1-S(u,17.3,18.35))
  hero.visible=u>13.91&&u<18.15
  hero.position.set(.063,.508+grab*.669,.666+grab*.68)
  hero.rotation.set((.056+.325*S(u,15.65,16.23)*(1-S(u,16.69,17.2)))*grab,.14*Math.sin(u*1.5),.31*(1-grab))
  tab.rotation.x=1.18*S(u,16.05,16.44);seal.rotation.x=1.23*S(u,16.31,16.48)
  fizz.forEach((o,i)=>{let t=(u-16.42-i*.009);o.visible=t>0&&t<.42;o.position.set(Math.sin(i*52)*t*.153,.076+.67*t-1.7*t*t,.012+Math.cos(i*7)*t*.14)})
  if(!active)return ''
  let focus=S(u,1.2,1.99)*(1-S(u,6.6,7.78)),repair=S(u,6.63,7.94)*(1-S(u,9.6,10.91)),low=S(u,9.74,11.7),close=S(u,13.67,15.41)
  let eye=new V(8.06,1.613,-1.89),aim=new V(8.01,1.33,.292)
  eye.lerp(new V(7.55,1.732,-.435),focus).lerp(new V(7.56,1.373,-.524),repair).lerp(new V(7.73,.364,-1.583),low).lerp(new V(7.963,1.267,-.945),close)
  aim.lerp(new V(7.429,1.767,.27),focus).lerp(new V(7.462,1.129,.236),repair).lerp(new V(8.08,.239,-.259),low).lerp(new V(7.956,1.185,-.525),close)
  let reveal=S(u,9.23,9.67)*(1-S(u,10.36,11.09))
  eye.lerp(new V(7.86,1.643,-.555),reveal)
  aim.lerp(new V(7.557,1.798,.291),reveal)
  const panel=S(time,7.65,8.71)*(1-S(time,18.31,18.82))
  eye.lerp(new V(7.514,1.174,-.248),panel)
  aim.lerp(new V(7.428,1.117,.26),panel)
  cut(eye.toArray(),aim.toArray(),55-focus*3-13*repair+low*4-close*24-panel*8)
  // Use the other hand to lift the ring while the right one supports the can.
  const pull=S(u,15.49,16.12)*(1-S(u,16.48,16.96))
  if(pull>.01){
   const a=hands[0],r=a.root,up=S(u,16.05,16.44)
   r.visible=true;r.rotation.set(-.059,2.185,.235,'YXZ')
   a.joints.forEach((list,j)=>list.forEach((bone,k)=>bone.rotation.x=j===3?-.22*up:j===4?-.39:-.91))
   a.root.updateMatrixWorld(true)
   const tip=a.joints[3][2].localToWorld(new V(0,0,-.032))
   const hit=tab.localToWorld(new V(0,.004,-.014))
   r.position.add(hit.sub(tip));r.position.x+=.28*(1-pull);r.position.y-=.151*(1-pull)
  }
  let hand=hands[1],o=hand.root
  if(card>.12||time>7.15&&time<8.12||grab>.06){
   o.visible=true
   o.rotation.set(-.01,P,.03,'YXZ')
   let point=S(u,7.16,7.48)*(1-S(u,7.51,8.12))+S(u,8.42,8.92)*(1-S(u,8.991,9.48))
   if(card>.12)o.position.set(8.01-pay.position.x-.059,pay.position.y-.074,.821-pay.position.z-.092)
   else if(grab>.06){
    o.position.set(7.884,hero.position.y-.017,.821-hero.position.z-.083)
    o.rotation.set(.071,P+.359,.959,'YXZ')
   }else o.position.set(7.238+.081*point,1.01+.131*point-.093*S(u,7.66,8.45),-.292+.37*point)
   hand.joints.forEach((list,j)=>list.forEach((bone,k)=>bone.rotation.x=-(j===3&&point>.2?.04:j===4?.41:grab>.06?.741:.616)))
  }
  if(u>=5.26&&u<6.59)return '老方　　Kurwa jego mać!'
  if(u>2.25&&u<5.22)return '售货机　　对不起，您的余额不足。'
  if(time>=6.65&&time<10.81)return '老方　　老子的钱都买 GPT-6.3 ASTRA 的 token 了，'
  if(time>=10.81&&time<13.02)return '老方　　Gemini 的账单还欠着呢。'
  if(time>=13.02&&time<15.56)return '老方　　喝个可乐还跟我要钱？'
  return ''
 }
 return {draw,sound}
}


