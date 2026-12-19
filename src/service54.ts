import * as T from 'three'
import {box,tube,orb,texture,glow} from './art'
import {at,bevel,print,pipe,flatten} from './atelier'
import {finish} from './materials'
const P=Math.PI
// Same anodized blue steel, painted skins, service orange and cool strips as D01.
export const steel54=finish(0x8296a7),porcelain54=finish(0xcad5d4,'paint'),deck54=finish(0x91a3ac,'deck'),slate54=finish(0x304054),rubber54=finish(0x1f2a38),safety54=finish(0xdc5920,'paint')
const blue='#54efff',amber='#ff8634',snow='#e6faff',red='#ff3920',black=rubber54,steel=steel54,orange=safety54,ivory=porcelain54
const fastener=new T.CylinderGeometry(.5,.5,1,6)
function bolt(g,x,y,z,w=.044){
 const m=box(g,steel,x,y,z,w,.023,w,fastener);m.rotation.x=P/2
}
const warning=new T.MeshStandardMaterial({map:texture(512,64,(c,w,h)=>{
 c.fillStyle='#161f25';c.fillRect(0,0,w,h)
 for(let i=-1;i<=13;i++){
  c.fillStyle='#e99421';c.beginPath();c.moveTo(i*44,0);c.lineTo(i*44+22,0);c.lineTo(i*44+52,64);c.lineTo(i*44+30,64);c.fill()
 }
 for(let i=1;i<310;i++){c.fillStyle=i%2?'#18101194':'#ece7ce6e';c.fillRect((i*174.33)%w,(i*i*.692)%h,i%16,1.65)}
}),metalness:.32,roughness:.57})
export function line54(g,x,y,z,w,h){return box(g,warning,x,y,z,w,h,.012)}
// Repeated pressure frame built as one static layer. Local +Z is down the corridor.
export function collar54(g,x,z,rot,w,h,id,lit=blue){
 const a=at(g,x,0,z,rot)
 const a1=Math.min(1.214,w*.34,h*.235),r=w/2
 for(const s of [-1,1]){
  const elbow=at(a,s*(r-.5*a1),h-.5*a1,0)
  elbow.rotation.z=s*P/4
  bevel(elbow,black,0,0,0,.424,a1*1.719,.505,.045)
  for(const d of [-1,1]){
   box(elbow,steel,0,0,d*.262,.31,a1*1.426,.059)
   box(elbow,lit,0,0,d*.301,.065,a1*.929,.027)
  }
  bevel(a,black,s*r,(h-a1*.58)/2,0,.362,h-a1*.58,.447)
  box(a,steel,s*(r-.195),h*.423,0,.079,h*.75,.352)
  box(a,lit,s*(r-.243),1.614,0,.024,1.593,.078)
  for(const d of [-1,1]){
   const b=at(a,s*r,1.463,d*.236,d>0?0:P)
   bevel(b,slate54,0,0,0,.277,1.419,.084)
   for(let j=0;j<4;j++)box(b,j===0?lit:steel,0,.52-.071*j,.052,.177,.034,.012)
   line54(b,0,-.149,.052,.214,.109)
   for(let j of [-1,1])bolt(b,.082*j,-.571,.054)
  }
  bevel(a,steel,s*(r-.114),.38,0,.414,.754,.494,.051).rotation.z=s*.219
 }
 bevel(a,black,0,h,0,w+.32,.387,.536)
 box(a,steel,0,h-.203,0,w-.41,.089,.41)
 for(const s of [-1,1]){
  const b=at(a,0,h-.194,s*.284,s>0?0:P)
  bevel(b,slate54,0,0,0,2.09,.343,.075)
  if(id)print(b,id,0,0,.046,1.794,.216,snow,'#122132')
  for(let j of [-1,1])box(b,lit,.968*j,0,.044,.027,.23,.026)
 }
 for(let i=-1;i<=1;i++){
  box(a,i===0?steel:black,0,.003,i*.171,w-.37,.016,.152)
  for(let s of [-1,1])box(a,lit,s*(r-.469),.014,i*.171,.239,.014,.054)
 }
}
export function track54(g,x,z,rot,len,height=.017,spread=1.55){
 const a=at(g,x,height,z,rot)
 for(let s of [-1,1]){
  const v=spread*s
  box(a,black,v,0,0,.227,.02,len)
  box(a,orange,(spread-.178)*s,0,0,.043,.019,len)
  const n=Math.ceil(len/1.96),step=len/n
  for(let j=0;j<n;j++){
   const b=(j+.5)*step-len/2
   box(a,j%5===4?amber:blue,v,.016,b,.042,.013,step*.82)
   for(let k=-1;k<=1;k++)box(a,snow,s*(spread+.186),.014,b+.131*k,.133,.012,.047).rotation.y=s*.5
  }
 }
}
// Flush electrical enclosures, removable seals, asymmetric latch and cooling slots.
export function servicePanel(g,x,y,z,index){
 const b=at(g,x,y,z)
 bevel(b,black,0,0,0,1.667,1.727,.156,.058)
 bevel(b,index%3?steel:ivory,0,.012,.065,1.591,1.638,.097,.048)
 bevel(b,slate54,-.12,.031,.106,1.117,1.254,.049,.024)
 for(let j=0;j<9;j++){
  box(b,black,-.12,.39-.094*j,.143,.846,.072,.016)
  box(b,steel,-.12,.42-.094*j,.166,.822,.028,.072).rotation.x=.497
 }
 for(let j=0;j<2;j++){
  bevel(b,orange,.602,.443-j*.851,.144,.118,.23,.088)
  bolt(b,.602,.443-j*.851,.203)
 }
 for(let a of [-1,1])for(let d of [-1,1])bolt(b,.69*a,.74*d,.132)
 line54(b,-.268,-.694,.13,.774,.073)
 box(b,index%3?blue:amber,.267,-.694,.137,.146,.021,.018)
}
export function pump54(g,lab){
 const a=at(g,0,0,0)
 for(let i=0;i<6;i++){
  if(lab&&i>=4)break
  const z=5.39-i*5.985
  collar54(a,0,z,0,13.684,5.881,i%2?'':'E9   /   '+(lab?'X-07':'D-02')+'     '+String(6-i).padStart(2,'0'),i%3?blue:amber)
  for(let s of [-1,1]){
   const v=at(a,s*6.979,0,z-2.697,-s*P/2)
   if(i===5||lab&&i===1||!lab&&i%3===1)continue
   for(let j of [-1,1]){
    const q=at(v,j*1.22,0,0)
    bevel(q,slate54,0,.762,.009,2.313,1.45,.247)
    box(q,black,0,1.459,.128,2.309,.184,.071)
    box(q,blue,0,1.468,.177,2.227,.039,.042)
    if(!lab||i>1)servicePanel(q,0,2.677,.146,i+j)
    for(let k=0;k<5;k++)box(q,steel,0,.533+.089*k,.148,1.701,.053,.09).rotation.x=-.47
   }
   const b=at(v,0,0,.912)
   for(let j of [-1,1])pipe(b,steel,[[2.32*j,0,0],[2.32*j,1.106,0],[2.138*j,1.273,0],[.28*j,1.273,0],[.121*j,1.106,0],[.121*j,0,0]],.062)
   box(b,black,0,.182,0,4.66,.362,.084)
   line54(b,0,.193,.053,4.529,.137)
  }
 }
 for(let s of [-1,1]){
  for(let i=0;i<(lab?6:10);i++){
   const o=at(a,s*3.72,5.906,3.537-i*3.004)
   bevel(o,black,0,0,0,.719,.356,2.767,.077)
   box(o,ivory,0,-.171,0,.57,.071,2.529)
   box(o,i%5===1?amber:snow,0,-.22,0,.31,.023,2.128)
   for(let k of [-1,1])box(o,silver54,.305*k,-.199,0,.038,.102,2.296)
  }
 }
 track54(a,0,lab?-4.58:-10,0,lab?20.44:31.58,.036)
 // Under-floor extraction bed on either side of the route.
 for(let s of [-1,1])for(let i=0;i<(lab?9:15);i++){
  const x=s*4.472,z=4.713-i*2.08
  box(a,black,x,.008,z,.794,.017,2.014)
  for(let j=0;j<14;j++)box(a,steel,x,.027,z-.913+.139*j,.692,.026,.056)
  for(let j of [-1,1])box(a,steel,x+.405*j,.032,z,.037,.052,2.021)
 }
 flatten(a)
}
const silver54=steel

