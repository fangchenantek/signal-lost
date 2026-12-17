import {accelerator,discharge} from './accelerator38'
import * as T from 'three'
import {box,tube,glow,V} from './art'
import {at,bevel,black,steel,brass,ice,pipe,print,flatten} from './atelier'
import {alloy,ceramic} from './optics322'
import {nova,fireAt,impactAt} from './nova37'
const P=Math.PI,S=T.MathUtils.smoothstep
export function lance(scene,rig,rails,cam){
 const body=at(scene,0,0,0),base=at(body,0,0,0),rotor=at(body,0,0,0),jaws=[],aura=[]
 const ring=(p,m,r,z,w)=>box(p,m,0,0,z,1,1,1,new T.TorusGeometry(r,w,8,88))
 const trim=0xc64922
 // Armoured recoil cradle embedded in the bow.
 for(const k of [-1,1]){
  for(let i=0;i<6;i++){
   const a=at(base,k*(2.86+1.94*i),-.087,6.26+.71*i)
   bevel(a,steel,0,0,3,1.9,12.71,5.91,.17)
   for(let j=-3;j<4;j++){
    const b=at(a,0,1.754*j,.05)
    bevel(b,(j+i)%4?alloy:ceramic,0,0,0,1.803,1.63,.4,.078)
    for(let l=0;l<5;l++)box(b,l===4&&j===1?ice:black,.121*l-.29,0,-.214,.064,1.021,.026)
    bevel(b,steel,.617,.037,-.242,.257,1.27,.097)
    box(b,j%2?brass:trim,-.597,.086,-.243,.09,.496,.04)
   }
  }
  for(let j=0;j<4;j++){
   const p=at(base,0,k*(4.61+j*.73),6.39)
   bevel(p,steel,0,0,0,6.64,.697,1.28)
   box(p,j===2?ice:black,0,0,-.68,5.617,.141,.097)
  }
 }
 for(let i=0;i<24;i++){
  const p=at(base,0,0,0);p.rotation.z=i*P/12
  bevel(p,alloy,0,3.53,6.8,.907,1.74,8,.06)
  bevel(p,i%4?ceramic:trim,0,4.38,6.78,.946,.23,7.61)
  for(let j=0;j<8;j++)box(p,black,0,4.53,4.58+j*.35,.723,.11,.158)
  tube(p,steel,0,2.327,2.04,.42,6,.42).rotation.x=P/2
  bevel(p,black,0,2.761,1.37,.612,.66,3.38)
  for(let j=0;j<9;j++){
   const z=-.17+j*.31
   bevel(p,j===2?trim:steel,0,3.12,z,.595,.35,.13)
   box(p,j===3?ice:brass,0,3.307,z,.326,.029,.069)
  }
  box(p,ice,0,2.576,-.337,.316,.094,.131)
 }
 for(let j=0;j<8;j++){
  const p=at(body,0,0,0);p.rotation.z=j*P/4
  const a=at(p,0,0,0)
  bevel(a,black,0,1.774,-.615,.83,.762,5.37,.142)
  bevel(a,alloy,0,1.375,-.614,.771,.174,4.908)
  bevel(a,ice,0,1.276,-.722,.189,.056,4.491)
  bevel(a,ceramic,0,2.127,-1.996,.802,.252,2.77,.084)
  bevel(a,trim,0,2.126,-2.831,.825,.27,.278)
  for(let k of [-1,1]){
   pipe(a,brass,[[.28*k,2.122,-2.64],[.26*k,2.329,-2.374],[.26*k,2.324,-1.27],[.22*k,2.123,-.937]],.044)
   for(let i=0;i<16;i++)box(a,i%3?steel:brass,.408*k,1.771,-2.86+i*.237,.11,.537,.093)
  }
  for(let n=0;n<3;n++)box(a,n===1?ice:black,0,1.631+n*.184,-3.31,.486,.082,.046)
  print(a,'LANCE   /   0'+(j+1),0,1.968,-3.408,.64,.089,'#142531','',P)
  flatten(a);jaws.push(a)
 }
 for(let i=0;i<32;i++){
  const b=at(rotor,0,0,0);b.rotation.z=i*P/16
  bevel(b,i%4?steel:ceramic,0,3.51,2.67,.618,.753,.606,.04)
  box(b,i%4?ice:trim,0,3.524,2.341,.357,.383,.072)
 }
 for(let i=0;i<6;i++)ring(base,i===4?ice:i%2?steel:brass,3.14+i*.179,2.725,.066)
 for(let i=0;i<4;i++)ring(base,i===1?ice:steel,2.41,-.57+.157*i,.069)
 flatten(base);flatten(rotor)
 const focus=accelerator(body)
 const field=at(body,0,0,-3.61),coils=[]
 for(let i=0;i<8;i++)coils.push(ring(field,i%3?ice:'#228dff',1,0,.017))
 for(const [c,w,h] of [[0x13aaff,16,16],[0x53eeff,10,10],[0xffffff,5,5],[0x70deff,39,.162],[0x25bfff,27,.486]])aura.push([glow(field,c,0,0,-.74,w,h,0),w,h])
 const flash=new T.PointLight(0x34dcff,0,15);field.add(flash);flash.position.z=-1.2
 const beam=at(scene,0,0,-3.7)
 for(const [r,c,o] of [[.76,0xffffff,1],[1.25,0x64ffff,.77],[1.97,0x0ccfff,.35],[3.16,0x087eff,.18],[6.35,0x124fff,.059]]){
  const m=new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false})
  tube(beam,m,0,0,-.5,r,1,r).rotation.x=P/2
 }
 for(let i=0;i<96;i++){
  const p=at(beam,0,0,0);p.rotation.z=i*2.4
  box(p,i%2?ice:'#4db6ff',0,.68+i%7*.163,-.07-i*.009,.014,.014,.039)
 }
 flatten(beam)
 const burst=discharge(beam)
 const bloom=nova(scene),impactZ=-89
 return (t)=>{
  const age=t-impactAt,charge=S(t,7.37,fireAt),kick=S(t,fireAt,fireAt+.086)*(1-S(t,fireAt+.12,fireAt+.92))
  const pulse=(charge+.035*Math.sin(t*27))*(1-S(age,.29,1.21))
  const mode=t>=6.82
  body.visible=mode&&age<.9;rig.visible=age<.018;rails.forEach(o=>o.visible=!mode)
  bloom(age,impactZ)
  beam.visible=t>=fireAt&&age<.517
  if(!mode)return
  rig.position.set(0,0,impactZ-Math.min(0,age)*6.57)
  rig.rotation.z=-.182*t
  rotor.rotation.z=.16*t+charge*charge*5.711;body.position.z=kick*.814
  for(const a of jaws){a.position.y=S(t,7,9.34)*.697+.141*kick;a.position.z=-.54*S(t,9,10.4)+kick*.637}
  field.position.z=focus(t,charge,kick)
  burst(t-fireAt)
  field.visible=pulse>.001;flash.intensity=210*pulse*pulse+654*kick
  for(const [o,w,h] of aura){
   o.scale.set(w*(pulse*.66+.78*kick),h*(pulse*.66+.78*kick),1);o.material.opacity=Math.min(1,pulse*.85+kick)
  }
  coils.forEach((o,i)=>{
   const f=(t*(.62+charge*.17)+i/8)%1
   o.position.z=-1.32*f+.51;o.scale.setScalar((1.8-.82*pulse)*(1-f));o.visible=f>1-pulse
  })
  const tail=201*Math.max(0,age-.094)
  beam.scale.z=Math.max(.001,(fireAt<t?Math.min(1,(t-fireAt)/(impactAt-fireAt)):0)*(89+field.position.z+body.position.z)-tail)
  beam.scale.x=beam.scale.y=.83+.141*Math.sin(t*71)+.47*kick
  beam.rotation.z=t*3.1;beam.position.z=field.position.z+body.position.z-tail
  if(t<11.12){
   const f=S(t,6.82,11.16)
   cam.position.set(-6.64+4.27*f,2.79-1.54*f,-10.58-1.38*f);cam.lookAt(0,.055,-2.14-2*f);cam.fov=54-9*f
  }else if(t<14.977){
   const f=S(t,11.12,14.94)
   cam.position.set(-7.95+.741*f-.73*kick,4.276-.71*f+.13*kick*Math.sin(t*107),-.515-1.21*f+.88*kick)
   cam.lookAt(.018,.22*kick*Math.cos(t*83),-10.378-5.89*f);cam.fov=60+kick*8
  }else{
   const a=Math.max(0,age),shake=.685*Math.exp(-a*3)
   cam.position.set(-13.51+1.12*a,3.091+1.24*a,impactZ+14.8+2.834*a)
   cam.lookAt(shake*Math.sin(a*83),shake*Math.sin(a*64)+.27*a,impactZ)
   cam.fov=46+16*S(a,0,1.45)-6*S(a,2.3,5.1)
  }
 }
}

export function salvoAudio(ac,out,tone){
 const noise=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate)
 const c=noise.getChannelData(0)
 for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1
 function rush(lo,hi,dur,power){
  const a=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),now=ac.currentTime
  a.buffer=noise;f.type='lowpass';f.frequency.setValueAtTime(lo,now);f.frequency.exponentialRampToValueAtTime(hi,now+dur)
  g.gain.setValueAtTime(.001,now);g.gain.exponentialRampToValueAtTime(power,now+.018);g.gain.exponentialRampToValueAtTime(.0001,now+dur)
  a.connect(f).connect(g).connect(out);a.start();a.stop(now+dur)
 }
 return (t,dt)=>{
  const once=u=>t-dt<u&&t>=u
  if(once(7.94)){rush(451,2870,2.55,.136);tone(46,2.44,125,.123)}
  if(once(10.43)){rush(1856,56,.82,.31);tone(160,.54,35,.213)}
  if(once(7.22)||once(9.27)){rush(2200,170,.51,.184);tone(96,.41,31,.097)}
  for(let i=0;i<16;i++)if(once(9.11+5.44*(1-(1-i/16)**1.53)))tone(104+i*i*2,.475,227+i*i*3,.028+.003*i,'triangle')
  if(once(13.14)){tone(95,2.64,1262,.096);tone(212,2.41,2187,.041)}
  if(once(fireAt)){rush(12700,684,1.94,.524);tone(2189,.947,56,.148,'sawtooth');tone(366,1.39,38,.41)}
  if(once(impactAt)){rush(6577,72,2.983,1.29);tone(121,3.97,22,.579);tone(68,4.53,19,.353,'triangle')}
  for(const v of [.23,.54,.78,1.27,1.66,2.47])if(once(impactAt+v)){rush(3128,73,1.72,.52/(.7+v));tone(102+v*41,1.49,31,.216/(1+v))}
 }
}
export function targeting(t){
 const caption=t<3.14?'生物信标　10 / 10　　准备抛离':t<6.82?'K-07　 /　 已脱离':t<fireAt?'主炮充能　 '+Math.floor(S(t,7.37,fireAt)*100)+'%':t<19.31?'':'K-07　 /　 已摧毁　　 生物信号　00'
 return '<div class="scope37">'+(caption?'<span>'+caption+'</span>':'')+'</div>'
}
