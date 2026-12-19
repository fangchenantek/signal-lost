import {T,P,at,bevel,box,tube,print,pipe,silver,coal,rubber,copper,amber,cold,hot,link,white,dark,lathe,ring,gold,flatten} from './hull53'
import {line54} from './service54'
const bolt=new T.CylinderGeometry(.5,.5,1,6)
function hex(g,x,y,z,r=.057){
 box(g,silver,x,y,z,r,.035,r,bolt).rotation.x=P/2
 box(g,rubber,x,y,z+.022,r*.45,.015,r*.45,bolt).rotation.x=P/2
}
// Brass bushings and steel clevises. The pivot and supply hoses stay on
// the dock. The rod ends, bridge and contact pads ride the swing arm.
export function latch54(body,arm,s){
 for(const d of [-1,1]){
  const pivot=at(body,d*1.563,0,1.333)
  for(const [i,m] of [coal,silver,rubber,gold,coal,silver].entries())
   tube(pivot,m,0,0,i*.043,.414-.063*i,.056,.414-.063*i).rotation.x=P/2
  for(let j=0;j<8;j++)hex(pivot,.166*Math.cos(j*P/4),.166*Math.sin(j*P/4),.061,.039)
  const v=at(body,d*2.042,s*.031,.36)
  bevel(v,dark,0,0,0,.39,.983,1.424,.064)
  for(let k=-3;k<=3;k++)box(v,steel54,0,k*.118,.729,.264,.047,.121).rotation.x=-.46
  pipe(body,coal,[[2.231*d,.163*s,.19],[2.493*d,.391*s,.61],[2.451*d,.657*s,.37],[2.079*d,1.24*s,-.263]],.073)
  for(let k=0;k<2;k++){
   const x=d*(1.08+k*.16)
   link(arm,k?coal:silver,[x,-.046*s,.678],[x,-1.14*s,-.016],.061)
   link(arm,k?gold:rubber,[x,-.074*s,.666],[x,-.647*s,.307],.083)
   link(arm,silver,[x,-.543*s,.374],[x,-.628*s,.319],.097)
  }
  bevel(arm,silver,.676*d,-.749*s,.109,.091,.856,.152,.018).rotation.x=s*.48
  for(let j=0;j<3;j++)hex(arm,.542*d,-s*(.78+j*.144),.184-.068*j,.071)
  bevel(arm,rubber,d*.793,-1.492*s,-.003,.436,.265,.091)
  for(let k=0;k<4;k++)box(arm,k===3?amber:silver,d*.793+(k-1.5)*.084,-s*1.487,.056,.032,.182,.041).rotation.z=.25
  for(let y of [-.26,.26])hex(body,.973*d,y,1.426,.09)
 }
 const a=at(arm,0,-.537*s,.135);a.rotation.x=.47*s
 bevel(a,rubber,0,0,0,.983,.398,.079,.029)
 line54(a,0,-.117,.046,.824,.078)
 print(a,'LATCH    /    08.6 kN',0,.047,.051,.793,.117,hot,'#141f27')
}
const steel54=silver
export function yard54(g){
 // Recessed bus runs beneath the window band. Visible after the boat departs.
 for(const s of [-1,1]){
  const rail=at(g,-3,s*6.305,14.06)
  bevel(rail,rubber,0,0,0,28.81,.98,.326)
  for(let k=0;k<4;k++){
   const y=s*(.249-.17*k)
   link(rail,[silver,coal,copper,silver][k],[-14.225,y,.235],[14.225,y,.235],.069)
  }
  for(let k=-8;k<=8;k++){
   const x=k*1.704
   bevel(rail,k%4?dark:silver,x,0,.288,.244,.912,.192,.036)
   for(let d of [-1,1])hex(rail,x,d*.31,.394,.113)
   if(k===8)continue
   if(k%3){
    bevel(rail,white,x+.844,0,.241,1.388,.869,.369,.066)
    bevel(rail,dark,x+.844,0,.416,1.203,.583,.101)
    for(let j=0;j<10;j++)box(rail,silver,x+.336+j*.112,0,.495,.055,.467,.121).rotation.z=-.315
   }else{
    for(let d of [-1,1]){
     bevel(rail,silver,x+.834,d*.427,.4,1.211,.076,.133)
     box(rail,amber,x+.853,d*.427,.479,.643,.037,.021)
    }
   }
  }
  for(let j=0;j<10;j++){
   const x=-12.609+j*2.749
   const t=at(rail,x,1.868*s,-.233)
   bevel(t,coal,0,0,0,2.676,.707,.474,.056)
   bevel(t,j%4?white:dark,0,0,.226,2.581,.614,.124,.034)
   for(let d of [-1,1])hex(t,1.127*d,0,.316,.116)
   bevel(t,coal,-.247,0,.313,1.249,.308,.069)
   for(let i=0;i<6;i++)box(t,i===1&&j%3===0?amber:silver,-.713+i*.186,0,.37,.089,.246,.093).rotation.z=-.36
   line54(t,.673,0,.306,.372,.131)
  }
  for(let j=0;j<14;j++){
   const x=-16.65+j*2.106
   const p=at(g,x,s*2.47,8.519)
   bevel(p,silver,0,0,0,1.408,.617,.536)
   bevel(p,coal,0,0,.272,1.227,.51,.102)
   line54(p,0,0,.329,.839,.146)
   for(let d of [-1,1]){
    hex(p,d*.524,0,.357,.107)
    link(p,silver,[d*.519,.308,.164],[d*.847,1.379,.173],.074)
    link(p,coal,[d*.519,-.308,.164],[d*.847,-1.379,.173],.074)
   }
  }
 }
}
export function thruster54(g){
 for(let j=0;j<10;j++){
  const m=at(g,0,0,0);m.rotation.x=P*j/5
  const p=at(m,7.764,0,.886)
  p.rotation.y=-.055
  bevel(p,coal,0,0,0,1.45,.251,.072)
  bevel(p,j%3?silver:dark,0,0,.044,1.306,.201,.061)
  for(const d of [-1,1])hex(p,d*.563,0,.079,.046)
  if(j%3===0)line54(p,-.069,0,.08,.646,.068)
  const rad=at(m,10.119,0,.916);rad.rotation.y=.046
  bevel(rad,rubber,0,0,0,1.178,.317,.093)
  for(let k=0;k<9;k++)box(rad,silver,-.489+k*.119,0,.066,.043,.246,.112).rotation.y=.372
 }
 for(let [x,r] of [[6.782,.85],[8.48,.955],[9.101,.981],[11.116,.9]])ring(g,coal,x,0,0,r,.047)
 for(let j=0;j<12;j++){
  const m=at(g,0,0,0);m.rotation.x=P*j/6
  bevel(m,coal,6.514,0,.698,.358,.122,.122,.016).rotation.y=-.414
  box(m,j%3?silver:amber,6.548,0,.785,.184,.061,.012).rotation.y=-.414
 }
}
