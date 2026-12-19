import {accelerator} from './accelerator38'
import * as T from 'three'
import {box,tube,glow,V} from './art'
import {at,bevel,black,steel,brass,ice,pipe,print,flatten} from './atelier'
import {silver as alloy,white as ceramic,dark,tile,belly,copper,skin,link,lathe,ring as hoop} from './hull53'
import {fireAt,impactAt} from './nova37'
const P=Math.PI,S=T.MathUtils.smoothstep
export function emitter55(scene){
 const body=at(scene,0,0,0),base=at(body,0,0,0),rotor=at(body,0,0,0),jaws=[]
 const ring=(p,m,r,z,w)=>box(p,m,0,0,z,1,1,1,new T.TorusGeometry(r,w,8,88))
 const trim=copper
 // L-01, ventral bow. All positions measured back from the optical carriage.
 const jacket=at(base,0,0,0,-P/2)
 skin(jacket,belly,[[6,0,0,4.56,4.62],[9,.05,0,4.85,4.96],[15,1.02,0,5.46,5.72],[23,3.256,0,4.33,5.21],[32,5.56,0,1.69,2.331]],.72,0,2*P,4,6)
 for(let [x,r,w,c] of [[5.44,4.56,.72,dark],[6.23,4.64,.31,alloy],[6.69,4.7,.58,copper],[7.12,4.74,.21,steel]])lathe(jacket,c,x,0,0,r,w)
 for(let s of [-1,1]){
  const fairing=at(base,4.85*s,1.89,11.26,-s*P/2)
  fairing.rotation.z=s*.166
  bevel(fairing,dark,0,0,0,13.29,3.94,1.237,.314)
  bevel(fairing,ceramic,0,.081,-.614,11.41,3.523,.346,.152)
  print(fairing,'E9    /    LANCE    01',0,.085,-.804,7.781,.86,'#1b2a34','',P)
  for(let i=-4;i<=4;i++)box(fairing,steel,1.064*i,-1.06,-.803,.704,.38,.133).rotation.z=.39
  for(let j=0;j<4;j++)link(base,j===1?trim:steel,[s*(3.59+j*.26),.4,3.31],[s*(4.29+j*.34),3.98,14.14],.114)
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
 focus(0,0,0)
 return {body,rotor,jaws,focus,ring}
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
  if(once(.41)||once(1.28)||once(2.03)||once(2.76)){tone(182,.169,41,.078);rush(1131,112,.287,.089)}
  if(once(3.14)){rush(8600,208,1.07,.18);tone(103,.337,34,.161)}
  if(once(4.12))rush(3404,937,1.711,.12)
  if(once(7.94)){rush(451,2870,2.55,.136);tone(46,2.44,125,.123)}
  if(once(10.43)){rush(1856,56,.82,.31);tone(160,.54,35,.213)}
  if(once(7.22)||once(9.27)){rush(2200,170,.51,.184);tone(96,.41,31,.097)}
  for(let i=0;i<16;i++)if(once(9.11+5.44*(1-(1-i/16)**1.53)))tone(104+i*i*2,.475,227+i*i*3,.028+.003*i,'triangle')
  if(once(13.14)){tone(95,2.64,1262,.096);tone(212,2.41,2187,.041)}
  if(once(fireAt)){rush(12700,684,1.94,.524);tone(2189,.947,56,.148,'sawtooth');tone(366,1.39,38,.41)}
  if(once(impactAt)){rush(8100,380,.293,.67);tone(1050,.23,193,.23)}
  if(once(impactAt+.071)){rush(12337,3238,.221,.23);tone(730,.301,78,.132)}
  if(once(impactAt+.262)){rush(6577,72,2.983,1.29);tone(121,3.97,22,.579);tone(68,4.53,19,.353,'triangle')}
  for(const v of [.23,.54,.78,1.27,1.66,2.47])if(once(impactAt+v)){rush(3128,73,1.72,.52/(.7+v));tone(102+v*41,1.49,31,.216/(1+v))}
 }
}
export function targeting(t){
 const caption=t<1.62?'右舷 09　 /　 前舱保持对接　·　10 人已撤回':t<3.14?'K-07　 /　 低温封存　·　尾段解锁':t<6.82?'B-03  +  K-07　 /　 污染尾段分离':t<fireAt?'L-01　 /　 主炮充能　 '+Math.floor(S(t,7.37,fireAt)*100)+'%':t<19.31?'':t<21.39?'K-07　 /　 尾段已销毁　　 生物信号　00':'右舷 09　 /　 前舱在泊　·　密封正常'
 return '<div class="scope37">'+(caption?'<span>'+caption+'</span>':'')+'</div>'
}
