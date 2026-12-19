import {command} from './command35'
import * as T from 'three'
import {at,bevel,steel,black,amber,ice,pipe,print,lamp,flatten,ao,face} from './atelier'
import {box,orb,tube,V,glow} from './art'
import {ceramic,alloy,enamel} from './optics322'
import {setProp} from './gear27'
import {meters} from './signals34'
const P=Math.PI,S=T.MathUtils.smoothstep
const dark=new T.MeshStandardMaterial({color:0x182532,metalness:.58,roughness:.37})
const leather=new T.MeshStandardMaterial({color:0x273849,roughness:.66})
const red=new T.MeshStandardMaterial({color:0xb44e23,metalness:.48})
const gold='#ff9842',blue='#66e4ff',white='#edffff'
function seat(p,x,y,z,main=false){
 const a=at(p,x,y,z)
 if(!main)a.scale.setScalar(.827)
 ao(a,0,0,0,1.93,1.63)
 for(let j=0;j<5;j++)tube(a,[black,alloy,dark,steel,black][j],0,.043+j*.079,0,[.87,.79,.47,.32,.46][j],.087,[.87,.79,.47,.32,.46][j])
 bevel(a,dark,0,.44,0,.799,.173,.751,.067)
 bevel(a,leather,0,.536,-.029,.676,.103,.587,.046)
 const back=at(a,0,.502,.317);back.rotation.x=.123
 bevel(back,enamel,0,.504,.032,.75,1.13,.228,.104)
 bevel(back,black,0,.515,.159,.592,.946,.09,.039)
 for(let j=0;j<6;j++)bevel(back,leather,0,.089+j*.151,-.096,.601,.148,.122,.046)
 for(let j=0;j<4;j++)box(back,alloy,0,.297+j*.067,.206,.421,.031,.016)
 bevel(back,dark,0,.93,.061,.914,.182,.261,.092)
 bevel(back,leather,0,1.028,-.081,.528,.307,.229,.086)
 print(back,main?'01   /   CMD':'E9',0,.731,.208,.352,.122,ice,'#16293a')
 for(let s of [-1,1]){
  bevel(back,main?red:alloy,.352*s,.508,-.007,.106,.838,.271,.043)
  box(back,blue,.35*s,.655,.13,.018,.253,.011)
  pipe(a,steel,[[s*.37,.382,-.13],[s*.429,.631,-.239],[s*.429,.83,-.232]],.041)
  bevel(a,black,s*.431,.81,-.038,.139,.133,.572,.054)
  bevel(a,alloy,s*.431,.777,-.038,.151,.037,.514,.017)
 }
}
function keys(a,w){
 bevel(a,alloy,0,0,0,w,.09,.475,.035)
 bevel(a,black,0,.044,0,w-.046,.041,.451,.018)
 for(let i=-6;i<=6;i++)for(let k=0;k<4;k++){
  box(a,k===3&&Math.abs(i)>4?red:i%5===0?steel:enamel,i*w/17,.082,k*.065-.09,w/18,.042,.055)
  if(k===0||i===5)box(a,i%3?blue:gold,i*w/17,.104,k*.065-.092,.021,.003,.012)
 }
 for(let i of [-1,1])for(let j=0;j<3;j++)tube(a,j===1?blue:black,w*.437*i,.072+.021*j,0,.092-j*.013,.023,.092-j*.013)
}
function station(g,x,y,z,screen,tag,sub){
 const a=at(g,x,y,z)
 ao(a,0,0,0,3.49,1.94)
 for(let s of [-1,1]){
  const p=at(a,s*.763,.48,0);p.rotation.x=-.245
  bevel(p,enamel,0,0,0,.153,1.036,.461,.053)
  bevel(p,alloy,0,.02,.199,.115,.802,.094)
  box(p,ice,0,0,.25,.029,.566,.009)
  bevel(a,black,.767*s,.052,.112,.337,.109,.914)
 }
 bevel(a,dark,0,.915,.148,2.174,.214,.884,.061)
 bevel(a,ceramic,0,.985,.135,2.21,.125,.927,.038)
 box(a,black,0,.905,.611,1.543,.097,.018)
 for(let s of [-1,1])box(a,blue,s*.894,.912,.611,.183,.025,.012)
 keys(at(a,0,1.031,.36),1.605)
 const frame=at(a,0,1.594,-.002);frame.rotation.x=-.13
 bevel(frame,enamel,0,0,0,1.968,1.158,.189,.079)
 bevel(frame,alloy,0,0,.078,1.906,1.105,.077,.038)
 bevel(frame,black,0,0,.116,1.872,1.066,.04,.019)
 face(frame,screen,0,0,.138,1.788,1.006)
 for(let i of [-1,1]){
  box(frame,ice,i*.941,0,.12,.01,.387,.009)
  for(let j=0;j<4;j++)box(frame,j===0?gold:steel,i*(.781-.057*j),.551,.101,.031,.012,.009)
 }
 bevel(frame,dark,0,.684,0,1.671,.193,.11)
 print(frame,tag,0,.688,.059,1.55,.138,ice,'#082336')
 print(a,sub,0,.904,.622,1.417,.082,amber,'#071520')
 lamp(a,0x72eaff,0,1.621,.597,1.06,1.93)
}
export function bridge(parent){
 const root=at(parent,54,8,-8.7,-P/2),g=at(root,0,0,0),f=meters()
 // Rear pressurised transfer tunnel opens into the stepped flight deck.
 for(let j=0;j<5;j++){
  let a=at(g,0,0,11.602-j*.787)
  box(a,enamel,0,3.159,0,3.82,.27,.794)
  box(a,alloy,0,-.085,0,3.82,.17,.794)
  for(let s of [-1,1]){
   box(a,black,1.883*s,1.591,0,.184,3.17,.799)
   bevel(a,steel,1.715*s,1.492,0,.226,3.178,.169)
   box(a,blue,s*1.586,1.693,0,.031,1.724,.041)
   box(a,dark,.721*s,.004,0,.055,.009,.789)
   box(a,j%2?steel:amber,.464*s,3.013,0,.851,.014,.053)
  }
 }
 for(const s of [-1,1]){
  box(g,dark,s*4.379,2.614,8.088,5.21,5.67,.284)
  box(g,black,s*6.893,2.386,1.391,.26,5.821,13.659)
  for(let j=0;j<9;j++){
   let a=at(g,s*6.744,0,7.113-j*1.398,-s*P/2)
   bevel(a,enamel,0,2.426,0,1.35,5.28,.237,.073)
   for(let y of [.88,3.19]){
    bevel(a,steel,0,y,.113,1.219,1.924,.064,.03)
    bevel(a,dark,0,y,.161,1.046,1.722,.067)
    for(let k=0;k<8;k++)box(a,alloy,0,y-.589+.087*k,.211,.88,.028,.036)
    box(a,j%4?blue:gold,0,y+.652,.197,.836,.029,.011)
   }
   bevel(a,alloy,.566,2.132,.206,.073,4.87,.164)
   if(j===1||j===5||j===7){
    face(a,f.maps[8+(s>0?3:0)+[1,5,7].indexOf(j)],0,2.19,.294,1.23,.692)
    lamp(a,0x55acff,0,2.55,1,7,4)
   }
  }
  for(let j=0;j<4;j++){
   const a=at(g,s*(2.534+j*1.151),0,7.801,P)
   bevel(a,steel,0,1.68,0,1.114,3.24,.335,.075)
   bevel(a,dark,0,1.583,.191,.989,2.961,.124,.053)
   for(let k=0;k<11;k++){
    bevel(a,enamel,0,.397+k*.231,.269,.92,.192,.103)
    for(let n=0;n<8;n++)box(a,n%5?black:(n+k)%3?ice:amber,-.346+.089*n,.401+k*.231,.328,.059,.041,.015)
   }
  }
 }
 box(g,dark,0,4.163,8.042,4.157,2.114,.402)
 print(g,'01    /    主舰桥    +    FLIGHT DECK',0,2.874,8.456,3.218,.241,ice,'#082339',P)
 for(let j=0;j<13;j++){
  for(let k=-6;k<=6;k++){
   const a=at(g,k*1.046,0,7.564-j*1.06)
   bevel(a,(Math.abs(k)===1||Math.abs(k)===5)?dark:enamel,0,-.076,0,1.034,.151,1.048,.022)
   if(!k&&j<7){
    for(let s of [-1,1])box(a,j%3?steel:ice,.068*s,.004,0,.042,.006,.218).rotation.y=-s*.625
   }
   if(Math.abs(k)===1||Math.abs(k)===5){
    box(a,Math.abs(k)===1?blue:gold,.399*Math.sign(k),.004,0,.021,.009,.966)
    for(let i=0;i<9;i++)box(a,black,-.21,.004,-.357+.076*i,.275,.007,.04)
   }
  }
 }
 // Wide reinforced forward viewport and a recessed overhead bus.
 box(g,dark,0,5.054,1,14.16,.283,14.288)
 for(let i=0;i<7;i++){
  const a=at(g,0,4.793,7.544-i*1.973)
  bevel(a,enamel,0,0,0,13.628,.383,.405,.085)
  for(let s of [-1,1]){
   box(a,alloy,s*3.22,-.16,0,5.743,.14,.29)
   box(a,white,s*3.133,-.24,0,3.46,.014,.092)
   bevel(a,steel,s*6.322,-.739,0,.327,2.105,.637).rotation.z=s*.668
  }
  for(let j=-5;j<=5;j++)box(a,black,j*.132,-.214,0,.078,.074,.4)
  if(i%2===0)lamp(a,0xc1e4ff,0,-.534,0,13,6)
 }
 for(let i=-3;i<=3;i++){
  const a=at(g,i*2.187,2.5,-5.182)
  a.rotation.x=-.296
  bevel(a,enamel,0,0,0,.213,5.573,.383,.067)
  for(let s of [-1,1]){
   box(a,alloy,s*.098,0,.143,.047,5.462,.172)
   box(a,blue,s*.068,1.652,.195,.023,1.752,.012)
  }
 }
 for(let s of [-1,1]){
  for(let j=0;j<3;j++){
   bevel(g,j===1?alloy:dark,0,s>0?4.236+j*.244:.131+j*.178,-5.14-s*.568,13.84,.27,.67,.064)
  }
  box(g,ice,0,s>0?4.091:.482,-4.276,13.583,.026,.039)
 }
 // Two mission desks and matching wing stations on stepped plinths.
 station(g,-2.5,0,5.27,f.maps[0],'01   /   生命遥测','LSV  09      +      09  VITALS')
 station(g,2.5,0,5.27,f.maps[1],'02   /   电力调度','REACTOR      +      BUS  04')
 for(let s of [-1,1]){
  for(let j=0;j<2;j++){
   const a=at(g,s*4.634,0,1.504-j*3.766,-s*.352)
   const y=.434-j*.217
   bevel(a,dark,0,y/2,.375,3.54,y,3.11,.064)
   bevel(a,steel,0,y-.06,.376,3.536,.088,3.121)
   box(a,blue,0,y-.097,1.953,3.105,.024,.013)
   const k=2+j+(s>0?2:0)
   station(a,0,y,0,f.maps[k],'0'+(k+1)+'    /    '+['星图导航','近场雷达','推进监视','对接联锁'][k-2],['ORBIT  /  INS','RADAR  /  X','PORT  +  STBD','POD  /  SEAL'][k-2])
   seat(a,0,y,1.204)
  }
  for(let j=0;j<2;j++){
   const a=at(g,2.344*s,0,1.341-j*3.103)
   pipe(a,alloy,[[0,.012,1.17],[0,.864,1.16],[0,1.058,1.042],[0,1.058,-1.04],[0,.832,-1.141],[0,0,-1.141]],.043)
   pipe(a,blue,[[0,1,1],[0,1,-1]],.012)
   for(let k of [-1,1])bevel(a,enamel,0,.253,k*1.149,.152,.479,.159)
  }
 }
 // Captain's cradle, controls, HUD combiner, and rifle clamp.
 for(let j=0;j<4;j++)tube(g,[dark,alloy,black,enamel][j],0,.039+j*.077,0,3.848-.218*j,.083,3.848-.218*j)
 for(let i=0;i<96;i++){
  const a=at(g,0,.082,0,i*P/48)
  box(a,i%8?alloy:blue,0,0,1.891,.032,.014,i%8?.068:.116)
 }
 seat(g,0,.313,.27,true)
 for(let s of [-1,1]){
  const a=at(g,s*.578,.313,-.301,-s*.348)
  bevel(a,enamel,0,.493,0,.269,.853,.719,.069)
  bevel(a,alloy,0,.936,0,.326,.14,.788,.047)
  bevel(a,black,0,1.01,0,.277,.053,.697,.017)
  for(let j=0;j<5;j++)tube(a,j%2?black:alloy,0,1.039+j*.028,.132,.147-j*.018,.031,.147-j*.018)
  bevel(a,dark,0,1.233,.132,.094,.215,.099,.027)
  bevel(a,red,0,1.343,.132,.106,.052,.102)
  for(let i=0;i<6;i++)box(a,i%4?steel:gold,(i%2-.5)*.089,1.051,-.204+.061*Math.floor(i/2),.072,.047,.044)
 }
 const brow=at(g,0,.31,-1.327)
 for(let s of [-1,1]){
  bevel(brow,enamel,s*.826,.5,0,.176,.871,.274)
  const a=at(brow,s*.593,.969,0,-s*.22);a.rotation.x=-.57
  bevel(a,dark,0,0,0,1.174,.706,.152,.057)
  face(a,f.maps[s<0?6:7],0,0,.078,1.077,.606)
 }
 const rack=at(g,.669,.31,.689)
 bevel(rack,steel,0,.622,0,.125,1.198,.139)
 for(let j=0;j<2;j++)bevel(rack,dark,0,.368+j*.5,-.073,.218,.099,.236)
 const gun=setProp(root,true);gun.rotation.set(-P/2,0,-.15);gun.scale.setScalar(.93)
 const animate=command(root,g,f.maps)
 flatten(g)
 return {root,maps:f.maps,frame(t,m,state,act,u){
  const on=state.bulk35||act==='bulk35'
  root.visible=!!on
  if(!on)return
  for(let i=0;i<f.maps.length;i++)f.update(i,t,m,state)
  animate(t,state,act,u)
  gun.visible=act==='turn34'||state.turned34
  const v=act==='turn34'?1-S(u,0,1.7):0
  gun.position.set(.671+.09*v,.996+.568*v,.551-.212*v)
 }}
}
