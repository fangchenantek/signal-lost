import {iris61,port61} from './iris61'
import * as T from 'three'
import {at,bevel,black,steel,ice,brass,amber,print,pipe,lamp,flatten,ao} from './atelier'
import {steel54 as alloy,slate54 as enamel,porcelain54 as ceramic,deck54,line54,servicePanel} from './service54'
import {cabinFit,crashSeat,porthole} from './cabin54'
import {box,glow,orb,tube,V} from './art'
import {passage} from './airlock35'
import {jiajia} from './jia38'
import {crewRig} from './eva'
import {finish} from './materials'
import {filament} from './mycelium34'
import {garden} from './abyss'
import {chassis} from './transfer33'
import {spatter} from './remains34'
const P=Math.PI,S=T.MathUtils.smoothstep,red='#ff4823',safe='#4cfacc',orange=0xbe5026,strap=finish(0x232330)
export function walker(p,id){
 if(id===8)return jiajia(p)
 const actor=crewRig(p,id)
 ao(actor.root,0,0,0,.91,.76)
 return actor
}
import {led56,med56} from './fittings56'
export function evac(scene){
 const root=at(scene,0,8,0),f=at(root,0,0,0),crew=[],bolts=[],webs=[]
 const {interior,hatches}=passage()
 interior.children.filter(o=>o.isHemisphereLight).forEach(o=>o.removeFromParent())
 interior.position.y=.866;root.add(interior)
 const b03=iris61(root,0,1.351,-16.668,1.293,'',0,false,true)
 port61(f,0,1.351,-16.733,4.62,4.19,1.314)
 const deck=deck54
 // A narrow personnel passage with two outward retracting emergency pins.
 for(const s of [-1,1]){
  const bolt=at(root,s*.443,1.123,-3.658)
  bevel(bolt,black,0,0,0,.27,.391,.093)
  for(const k of [-1,1])tube(bolt,steel,0,.115*k,.061,.123,.083,.123)
  tube(bolt,orange,0,0,.06,.091,.191,.091)
  tube(bolt,amber,0,0,.061,.105,.044,.105)
  const halo=glow(bolt,0xff8c2d,0,0,.147,.488,.488,.61)
  bolts.push({bolt,halo,s})
  box(f,enamel,s*1.96,1.44,-4.12,1.884,3.09,.14)
  box(f,steel,0,2.635,-4.12,2.1,1.543,.14)
  box(f,black,2.319*s,1.619,-16.78,1.293,3.34,.484)
  box(f,red,1.773*s,1.543,-16.447,.08,2.581,.082)
  for(let j=0;j<6;j++){
   const p=at(f,2.636*s,0,-5.212-j*2.065,-s*P/2)
   bevel(p,enamel,0,1.531,0,2.045,3.156,.27,.064)
   if(j<5){
    if(s>0)cabinFit(at(f,0,0,p.position.z),true)
    porthole(p)
    crashSeat(at(f,s*1.916,0,p.position.z),j*4+(s<0?1:4))
    continue
   }
   bevel(p,black,0,1.377,.12,1.72,2.482,.084)
   for(const k of [-1,1]){
    bevel(p,steel,k*.941,1.567,.184,.142,3.152,.332)
    box(p,ice,k*.934,1.671,.363,.033,1.433,.017)
    bevel(p,alloy,k*.936,2.726,.538,.148,1.07,.233).rotation.x=.742
   }
   bevel(p,alloy,0,2.261,.185,1.615,.68,.134)
   bevel(p,black,0,2.276,.274,1.405,.51,.058)
   for(let i=0;i<9;i++)box(p,i%4?steel:ice,-.57+i*.14,2.269,.316,.08,.368,.018).rotation.z=-.275
   for(let i=0;i<4;i++)tube(p,i===2?orange:steel,0,2.739+.077*i,.268,.076,2.066,.076).rotation.z=P/2
   if(s>0){
    bevel(p,ceramic,0,1.27,.308,1.48,1.62,.409)
    print(p,'+    AID    /    O₂',0,1.5,.525,1.21,.291,ice,'#134a54')
    for(let n=0;n<3;n++)bevel(p,alloy,0,.72+n*.219,.554,1.316,.19,.122)
   }else{
    for(let i=0;i<13;i++)box(p,steel,0,.451+i*.091,.219,1.373,.054,.146)
   }
   box(p,j===5?red:ice,0,.11,.399,1.919,.044,.032)
  }
  for(let j=0;j<7;j++){
   const b=at(f,s*2.014,0,-17.49-j*1.416,-s*P/2)
   bevel(b,steel,0,1.483,0,1.409,3.171,.213)
   bevel(b,black,0,1.379,.113,1.237,2.53,.078)
   if(j%2===0&&j<6){
    med56(b,j)
   }else if(j===6){
    led56(b,0,1.68,.227,1.03,s<0?'B–03':'O₂  04','03',s<0?'ISOLATE':'RESERVE')
   }else for(let k=0;k<8;k++)bevel(b,alloy,0,.456+k*.283,.159,1.029,.204,.139)
   for(const d of [-1,1]){
    pipe(b,d===1?steel:black,[[d*.61,.05,.086],[d*.616,.328,.272],[d*.616,2.433,.272],[d*.457,2.863,.076]],.045)
    for(let h of [.469,1.839,2.33])tube(b,orange,d*.616,h,.273,.113,.068,.113)
   }
   line54(b,0,.266,.192,.913,.079)
   box(b,j%2?red:amber,0,2.636,.246,1.23,.042,.083)
   if(j%2===1){
    for(let l=0;l<6;l++)garden(b,Math.cos(l*4)*.489,.514+.255*l,.321,.122+.053*(l%3),true)
    webs.push(filament(b,[[0,0,.368],[.315,.698,.414],[.05,.932,.511],[-.39,1.636,.36],[0,2.535,.39],[.29,2.93,.876]],.053,'case',j))
   }
  }
 }
 for(let j=0;j<22;j++){
  const z=-4.638-j*1.033
  for(let k=-2;k<=2;k++){
   box(f,k===0?alloy:deck,1.061*k,-.077,z,1.05,.154,1.024)
   if(k===0)for(let n=0;n<7;n++)box(f,black,0,.001,z-.341+n*.108,.707,.003,.033)
   if(Math.abs(k)===1)box(f,j<12?ice:red,k*.643,.003,z,.024,.006,.983)
  }
  box(f,black,0,3.178,z,5.311,.162,1.034)
  bevel(f,steel,0,3.024,z,3.591,.196,.346)
  box(f,j>=12?red:j%3?ice:amber,0,2.91,z,1.676,.041,.193)
 }
 const aft=at(f,0,0,-27.44)
 box(aft,black,0,1.54,0,5,3.36,.27)
 const bin=at(aft,0,0,.989,.491);chassis(bin,7);bin.rotation.z=.183
 for(let i=0;i<7;i++)spatter(f,.771*Math.cos(9*i),.009,-16.4-1.51*i,i%6,2.141,2.76,.73*i)
 const bar=at(f,0,2.841,-16.409)
 print(bar,'B-03    /    设备夹层',0,0,0,1.896,.219,amber,'#091221')
 for(let i=0;i<9;i++){
  const a=walker(root,i),s=i%2?1:-1
  a.root.scale.setScalar(i===8?.907:.942+.023*Math.sin(i*4.45))
  crew.push({...a,s,from:-5.26-2.06*Math.floor(i/2),x:s*.942})
 }
 flatten(f)
 const flash=lamp(root,0xff300a,0,2.16,-16.01,6,7)
 for(const z of [-6,-11,-21,-25])lamp(root,z< -17?0xff361a:0x9aceff,0,2.58,z,10,6.61)
 const hot=glow(root,0xff6213,0,0,0,.72,.72,.91)

 return {root,f,crew,draw(t,cut,gap,elapsed,open){
  for(const {gate,z} of hatches)gate.open(z< -2?gap:1)
  flash.intensity=3+9*Math.max(0,Math.sin(t*4.4))**6
  for(const w of webs)w(1,t)
  hot.visible=false
  for(const [i,{bolt,halo,s}] of bolts.entries()){
   const v=cut[i]
   bolt.position.y=1.123-S(v,.872,1)*.946
   bolt.rotation.z=-s*S(v,.754,1)*1.284
   bolt.visible=v<1;halo.material.opacity=.41+.19*Math.sin(t*6)
   if(v>0&&v<1){hot.position.copy(bolt.position);hot.position.z+=.16;hot.visible=true}
  }
  b03.open(open)
  let saved=0
  for(const [i,a] of crew.entries()){
   const v=elapsed-(i*1.69+.41)
   const d=Math.max(0,v)*2.293
   a.root.position.set(a.x*(1-S(d,0,1.63)),0,a.from+d)
   if(a.root.position.z>1.21)saved++
   a.root.visible=a.root.position.z<2.32
   a.root.rotation.y=-a.s*((.417+.268*Math.sin(.55*t+i*2.871))*(1-S(d,0,.89)))
   a.pose((v>0?v:t)+i,S(v,-.16,.15))
  }
  return saved
 }}
}
