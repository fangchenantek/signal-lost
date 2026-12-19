import {mount,kiosks} from './kiosk'
import * as T from 'three'
import {emblem} from './brand'
import {box,tube,group,batch,texture,glow,label,V} from './art'
import {casting,pipe} from './industry'
import {finish} from './materials'
const ink=finish(0x0c1924),shell=finish(0x405769),metal=finish(0x9caeb8),red=finish(0xbc301b,'paint')
const cyan='#6ffaff',amber='#ffb64f',smooth=T.MathUtils.smoothstep
const password='GZE9168168'
const keys='GZE1234567890'
const pad=Array.from(keys,(k,i)=>[k,i<3?205+i*195:109+(i-3)%5*146,i<3?211:327+113*Math.floor((i-3)/5)])
const taps=Array.from(password,k=>pad.find(a=>a[0]===k))
const nav=[['航线',133,394],['自动巡航',425,394],['确认关闭',681,394]]
export const actions={...kiosks,
 suppression:{x:77,y:1.422,z:66.92,w:.64,h:.48,keys:[['F',400,250]],start:.98,interval:1,duration:5.85},
 card:{x:94,y:1.456,z:66.72,w:.695,h:.434,keys:taps,start:.91,interval:.391,duration:6.09},
 pilot:{x:18,y:1.379,z:8.136,w:1.12,h:.7,keys:nav,start:1.18,interval:1.184,duration:5.32}
}
function text(c,s,x,y,size,color=cyan){
 c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.font='bold '+size+'px "Microsoft YaHei",monospace';c.fillText(s,x,y)
}
function base(c){
 c.fillStyle='#031423';c.fillRect(0,0,800,500)
 c.fillStyle='#103345'
 for(let n=0;n<=800;n+=25){c.fillRect(n,0,1,500);c.fillRect(0,n,800,1)}
}
function key(c,s,x,y,lit,w=126,h=90){
 c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,8)
 c.fillStyle=lit?'#7affed':'#102e46';c.fill()
 c.lineWidth=2;c.strokeStyle=lit?'#fff':'#51879b';c.stroke()
 text(c,s,x,y,h===90?44:26,lit?'#0a2835':'#daf6ff')
}
function plot(c,manual,large=false){
 base(c)
 for(let i=0;i<392;i++){
  let x=(i*127.59+31*Math.sin(i*61))%800,y=(i*78.321+53*Math.sin(i*5))%500
  c.fillStyle=i%5?'#548bac':'#e1faff';c.fillRect(x,y,i%5?1:2,1.5)
 }
 c.save();c.translate(401,242);c.scale(1,.58);c.rotate(-.28)
 for(let j=0;j<6;j++){
  c.beginPath();c.ellipse(0,0,56+j*62,43+j*46,0,0,Math.PI*2);c.lineWidth=1.6;c.strokeStyle='#3e778e';c.stroke()
  const x=(56+j*62)*Math.cos(j*2.49),y=(43+j*46)*Math.sin(j*2.49)
  c.beginPath();c.ellipse(x,y,6+j,10+j*1.7,0,0,Math.PI*2)
  c.fillStyle=[amber,'#7bcee5','#708597','#5185ce','#f39162',cyan][j];c.fill()
 }
 c.restore()
 let g=c.createRadialGradient(401,242,4,401,242,74)
 g.addColorStop(0,'#fff9ba');g.addColorStop(.32,'#ffa23091');g.addColorStop(1,'#ff890000')
 c.fillStyle=g;c.fillRect(324,165,154,154)
 c.beginPath();c.moveTo(107,305);c.bezierCurveTo(219,126,439,342,664,142)
 c.setLineDash([8,5]);c.strokeStyle=manual?'#4a6d75':amber;c.lineWidth=3;c.stroke();c.setLineDash([])
 for(const [x,y] of [[107,305],[664,142]]){
  c.strokeStyle=cyan;c.lineWidth=2;c.beginPath();c.arc(x,y,16,0,Math.PI*2);c.stroke()
 }
 emblem(c,20,16,40);text(c,'E9   /   NAVIGATION     +     03 : 21',273,35,19)
 text(c,manual?'MANUAL':'AUTO CRUISE',670,35,21,manual?cyan:amber)
 text(c,'NEW EARTH',115,341,14)
 text(c,'TERRA   01',664,104,15)
 if(large){
  text(c,'星 图 导 航    /    '+(manual?'已移交手动控制':'自动巡航中'),400,453,22,manual?cyan:amber)
  text(c,'X 37.8   Y 11.5   Z 08.4',123,76,13)
 }
}
function screen(g,x,y,z,w,h,n=1){
 const map=texture(800*n,500*n,c=>c.scale(n,n))
 const o=box(g,new T.MeshBasicMaterial({map}),x,y,z,w,h,1,new T.PlaneGeometry())
 return f=>{f(map.image.getContext('2d'));map.needsUpdate=true}
}
export function stations(deck){
 const drawUnits=mount(deck,screen)
 const g=group(deck),consoleRig=group(g)
 // Recessed fire station and a physical travel button.
 casting(consoleRig,red,77,1.23,66.501,.86,2.45,.56,.064)
 casting(consoleRig,ink,77,1.45,66.773,.758,1.72,.126)
 for(let s of [-1,1]){
  pipe(consoleRig,red,[[77+s*.293,2.4,66.5],[77+s*.293,3.1,66.5],[77+s*.293,5.27,66.5],[77+s*.293,5.4,67.6]],.039)
  box(consoleRig,'#ff6037',77+s*.355,1.426,66.844,.014,1.516,.021)
 }
 for(let i=0;i<7;i++)box(consoleRig,metal,77,.805+i*.039,66.843,.479,.013,.019)
 label(consoleRig,'FIRE    /    09',77,2.134,66.847,.553,.105,'#ff693e')
 label(consoleRig,'干雾灭火',77,1.899,66.85,.481,.126)
 for(let [d,z,m] of [[.473,66.848,metal],[.422,66.869,ink],[.36,66.883,'#ffb049']])tube(consoleRig,m,77,1.422,z,d,.031,d).rotation.x=1.571
 const button=group(g)
 tube(button,red,0,0,0,.316,.081,.316).rotation.x=1.571
 label(button,'PUSH',0,0,.042,.193,.055)
 button.position.set(77,1.422,66.901)
 const halo=glow(button,0xff5322,0,0,.065,.71,.71,.56)
 casting(consoleRig,ink,94,1.456,66.64,.789,.535,.141,.025)
 const lcd=screen(g,94,1.456,66.72,.695,.434)
 // Wide navigation console and isolated touch surface.
 casting(consoleRig,metal,18,.56,7.809,1.88,1.116,.687,.071)
 casting(consoleRig,shell,18,1.36,7.931,2.017,1.023,.336,.065)
 casting(consoleRig,ink,18,1.379,8.101,1.267,.832,.053,.019)
 const map=screen(g,18,1.379,8.136,1.12,.7)
 for(let s of [-1,1]){
  const wing=group(consoleRig);wing.position.set(18+s*1.66,1.19,8.27);wing.rotation.y=-s*.347
  casting(wing,metal,0,-.46,0,1.312,1.47,.524)
  casting(wing,shell,0,-.73,.194,1.142,.805,.158)
  casting(wing,metal,0,-.279,.25,1.319,.094,.467,.035)
  box(wing,cyan,0,-.265,.487,1.148,.016,.012)
  casting(wing,ink,0,.16,.263,1.244,.62,.079)
  for(let j=0;j<9;j++)for(let k=0;k<4;k++)casting(wing,k===0&&j%2?cyan:j===6?amber:metal,-.484+j*.12,.31-k*.101,.318,.09,.061,.04,.007)
  label(wing,s<0?'INERTIAL  /  01':'TRACKING  /  02',0,.564,.271,1,.086)
  for(let j=0;j<7;j++)tube(consoleRig,j===2?amber:metal,18+s*.817,1.023+j*.108,8.128,.062,.063,.062).rotation.x=1.571
 }
 casting(consoleRig,ink,18,3.667,5.98,6.41,3.98,.326,.079)
 const atlas=screen(g,18,3.667,6.153,6.13,3.754,2)
 for(let s of [-1,1]){
  casting(consoleRig,metal,18+s*3.237,3.56,5.986,.128,4.33,.425)
  box(consoleRig,cyan,18+s*3.241,3.65,6.21,.053,3.923,.016)
 }
 batch(consoleRig)
 let cache=''
 return (q,clip,clock=0)=>{
  const id=clip?.id,t=clip?.t??0,a=actions[id]
  const n=a?Math.min(a.keys.length,Math.max(0,1+Math.floor((t-a.start)/a.interval))):0
  const press=a&&n>0&&t-(a.start+(n-1)*a.interval)<.147
  drawUnits(q,clip,n,press,clock)
  const unlocked=q.card||id==='card'&&n===10&&t>5.13,manual=q.pilot||id==='pilot'&&n===3&&t>3.83
  const pushed=q.suppression||id==='suppression'&&n
  button.position.z=pushed?66.875:66.921
  halo.material.opacity=pushed?0:.64
  const keyId=[id,n,press,unlocked,manual].join('/')
  if(keyId===cache)return
  cache=keyId
  lcd(c=>{
   base(c);emblem(c,32,19,40);text(c,'09    /    佳佳     +     CREW ACCESS',400,36,24)
   text(c,unlocked?'✓   ACCESS GRANTED':password.slice(0,id==='card'?n:0).padEnd(10,'_').split('').join('  '),400,105,39,unlocked?cyan:amber)
   if(unlocked){
    text(c,'已解锁',400,256,68);text(c,'通行卡  /  09',400,381,31)
   }else for(const [s,x,y] of pad)key(c,s,x,y,id==='card'&&press&&taps[n-1][0]===s)
  })
  atlas(c=>plot(c,manual,true))
  map(c=>{
   plot(c,manual)
   const index=id==='pilot'?n:0
   if(manual)text(c,'自动巡航已关闭',400,416,37)
   else nav.forEach(([s,x,y],j)=>key(c,s,x,y,index===j+1||j===0&&!index,213,68))
  })
 }
}
export function perform(clip,cam,gesture,movie,display,scene,world,time,q,quality,elapsed){
 const {id,t}=clip,a=actions[id],s=t-a.start,d=a.duration
 const i=T.MathUtils.clamp(Math.floor(s/a.interval),0,a.keys.length-1)
 const u=smooth(s-i*a.interval,.098,a.interval-.094)
 const at=(k)=>a.keys[Math.min(k,a.keys.length-1)]
 const blend=k=>T.MathUtils.lerp(at(i)[k],at(i+1)[k],u)
 const weight=smooth(t,.22,a.start-.09)*(1-smooth(t,a.start+(a.keys.length-1)*a.interval+.16,a.start+(a.keys.length-1)*a.interval+.73))
 const tap=1-smooth(Math.abs(s-Math.round(s/a.interval)*a.interval),.021,.144)
 const fog=id==='suppression'&&t>1.83,wide=id==='pilot'?smooth(t,3.94,5.18):0
 movie.frame('','',0,Math.max(1-smooth(t,0,.26),smooth(t,d-.25,d),id==='suppression'?1-smooth(Math.abs(t-1.83),0,.19):0),t/d)
 cam.fov= fog?72:53
 cam.aspect=innerWidth/innerHeight
 if(fog){cam.position.set(76.95+.31*smooth(t,2,5.6),1.65,71.2);cam.lookAt(82,2.45,72.85)}
 else{
  const dist=(id==='pilot'?1.13:kiosks[id]?a.h*1.36:.755)*Math.max(1,1.17/cam.aspect)
  cam.position.set(a.x+Math.sin(a.r||0)*dist,a.y+.052+wide*.37,a.z+Math.cos(a.r||0)*dist+wide*2.18)
  cam.lookAt(a.x,a.y+wide*1.417,a.z)
 }
 cam.updateProjectionMatrix();cam.updateMatrixWorld()
 const dx=(blend(1)/800-.5)*a.w,tip=new V(a.x+Math.cos(a.r||0)*dx,a.y+(.5-blend(2)/500)*a.h,a.z-Math.sin(a.r||0)*dx+(id==='suppression'?.028:0))
 gesture.tap(cam.worldToLocal(tip),tap,weight)
 const sim=id==='suppression'&&s>0?{...q,suppression:true,suppressedAt:time+a.start}:q
 world.update(cam.position,time+t,sim,elapsed,0,quality)
 world.stations(sim,clip,time+t)
 display(scene,cam,0,0,0,quality)
}
