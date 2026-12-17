import {crewRig} from './eva'
import {filament} from './mycelium34'
import * as T from 'three'
import {at,bevel,black,steel,ice,amber,pipe,print,flatten,lamp,ao} from './atelier'
import {box,tube,orb,V,glow} from './art'
import {alloy,ceramic,enamel} from './optics322'
const P=Math.PI,S=T.MathUtils.smoothstep
const chrome=new T.MeshStandardMaterial({color:0xabcddd,metalness:.79,roughness:.195})
const frost=new T.MeshPhysicalMaterial({color:0x9debff,emissive:0x155269,transparent:true,opacity:.7,depthWrite:false,roughness:.14,clearcoat:.8})
export function record(scene){
 const g=at(scene,17.55,8,-8.15),unit=at(g,1.295,0,-4.793)
 bevel(unit,enamel,0,1.361,0,1.276,2.69,.467,.062)
 for(const k of [-1,1]){
  bevel(unit,ceramic,k*.552,1.41,.23,.145,2.371,.172)
  box(unit,ice,k*.546,1.588,.319,.027,1.758,.012)
 }
 for(let j=0;j<12;j++)box(unit,steel,0,.28+.051*j,.252,.788,.032,.052)
 print(unit,'R-07   /   事故记录',0,2.346,.24,.93,.142,amber,'#092431')
 const glass=at(unit,0,1.566,.298);glass.rotation.x=-.14
 bevel(glass,alloy,0,0,0,.987,.883,.143)
 bevel(glass,black,0,0,.075,.952,.823,.031)
 print(glass,'CAM   /   07',0,.281,.096,.765,.107,ice,'#092431')
 print(glass,'本地缓存    ▷',0,-.246,.096,.711,.114,amber,'#122937')
 for(let i=-21;i<=21;i++){
  const q=.036+.138*Math.abs(Math.cos(i*.257)*Math.sin(i*19))
  box(glass,Math.abs(i)<4?amber:ice,i*.018,.026,.096,.009,q,.004)
 }
 flatten(unit)
 // Bench attached between two clamps on the north rim. Local +Z is downstage.
 const p=at(g,.827,.454,-1.997,P-P/8),base=at(p,0,0,0)
 bevel(base,enamel,0,-.05,0,.882,.162,.54,.042)
 for(let s of [-1,1]){
  bevel(base,alloy,s*.369,.036,0,.142,.101,.549)
  for(const z of [-.19,.19])tube(base,steel,s*.372,.099,z,.053,.027,.053)
  box(base,ice,s*.362,.09,0,.02,.006,.244)
 }
 bevel(base,ceramic,0,.033,0,.569,.055,.449)
 bevel(base,chrome,0,.067,0,.531,.016,.381,.008)
 for(const s of [-1,1]){
  bevel(base,ceramic,0,.088,s*.195,.547,.047,.02,.007)
  bevel(base,ceramic,.266*s,.088,0,.017,.047,.391,.006)
 }
 print(base,'07  /  MELTWATER',0,-.04,.274,.529,.072,ice,'#081e31')
 const xyz=(x,y,z)=>p.localToWorld(new V(x,y,z)).toArray()
 const axle=at(base,.36,.168,-.012)
 tube(axle,enamel,0,0,0,.133,.174,.133)
 for(let i=0;i<4;i++)tube(axle,i===2?ice:alloy,0,.024*i,0,.14,.013,.14)
 flatten(base)
 const arm=at(p,.36,.261,-.012)
 tube(arm,black,0,0,0,.149,.055,.149)
 bevel(arm,alloy,-.166,0,0,.338,.048,.061)
 bevel(arm,ceramic,-.21,.016,0,.196,.039,.068)
 for(let j=0;j<6;j++)box(arm,black,-.157-.019*j,.037,0,.009,.005,.037)
 pipe(arm,black,[[0,.024,0],[-.095,.068,0],[-.283,.089,0],[-.34,.036,0]],.008)
 const stem=at(arm,-.34,0,0)
 for(let [y,h,d,m] of [[.033,.071,.039,alloy],[0,.052,.061,enamel],[-.027,.011,.057,ice],[-.057,.061,.039,chrome],[-.103,.046,.009,steel]] as any)tube(stem,m,0,y,0,d,h,d)
 const fragment=at(p,0,.142,0)
 for(let i=0;i<7;i++){
  box(fragment,frost,.035*Math.cos(i*4),.028*Math.sin(8*i),.023*Math.sin(i),.061,.042,.049,new T.IcosahedronGeometry(1,0)).rotation.set(3*i,i,2*i)
 }
 const drop=orb(p,frost,0,0,0,.027,.056,.027),film=orb(p,frost,0,.079,-.012,.29,.012,.193)
 const run=filament(p,[[-.129,.088,-.011],[-.112,.092,.007],[-.09,.092,.023],[-.076,.091,.011],[-.062,.093,-.024],[-.043,.092,-.034],[-.037,.091,-.028],[-.021,.092,-.031],[-.006,.091,-.014],[-.014,.092,.013],[.002,.091,.023],[.021,.09,.007],[.02,.091,-.013],[.02,.103,-.012]],.0076,'tray',31)
 const crawl=filament(arm,[[-.34,-.156,0],[-.347,-.109,.005],[-.352,-.071,.018],[-.362,-.049,.018],[-.362,-.031,.02],[-.359,-.013,.027],[-.347,.006,.034],[-.336,.022,.033],[-.302,.032,.022],[-.287,.038,.001],[-.253,.042,.015],[-.241,.046,.019],[-.211,.036,.007],[-.166,.041,-.017],[-.115,.032,.009],[-.065,.027,.043],[-.035,.033,.069],[.014,.033,.077],[.047,.013,.062],[.066,-.033,.02]],.0096,'free',9)
 const gasket=filament(p,[[.386,.229,-.076],[.373,.183,-.085],[.315,.153,-.069],[.305,.112,-.067],[.292,.109,-.103],[.322,.105,-.195],[.388,.095,-.246]],.0083,'free',8)
 const halo=glow(p,0x91ffec,.02,.098,-.013,.122,.072,.74)
 const floorShadow=at(g,0,.004,0);ao(floorShadow,0,.002,0,1.06,1.12)
 const snag=at(g,-.194,7.507,-2.565)
 const escape=filament(snag,[[-.48,.26,1.5],[-.32,.162,1.02],[-.193,-.026,.756],[-.088,.008,.541],[-.116,.069,.276],[.044,.002,.094],[.093,.039,-.101],[.158,.001,-.26]],.032,'free',4)
 const lampHead=lamp(g,0xaaffff,.094,1.076,-2.433,1.18,1.733)
 const past=(u)=>u>=2.29&&u<19.52
 // R-07 was recorded before Fang was woken. This is crewman 02.
 const actor=crewRig(scene,2)
 actor.root.name='02 / 样本操作员'
 actor.root.scale.set(1.012,.957,.976)
 actor.root.visible=false
 function frame(u,cut){
  const old=past(u)
  floorShadow.visible=old&&u<5.4
  actor.root.visible=floorShadow.visible
  if(floorShadow.visible){
   const approach=S(u,2.29,3.99),bend=S(u,3.714,4.937)
   actor.root.position.set(19.68-.661*approach,8,-11.38+.803*approach)
   actor.root.rotation.y=-.708-.279*approach
   actor.pose(u,u<3.94?'walk':'idle',rig=>{
    rig.chest.rotation.x+=.73*bend
    rig.head.rotation.x+=.35*bend+.18*approach
    rig.pelvis.position.y-=187*bend
    for(const {s,upper,fore,glove,thigh,shin,boot} of rig.limbs){
     if(u<3.94)continue
     rig.reach(thigh,shin,boot,new V(s*155,111-rig.pelvis.position.y,s*87),new V(.19*s,0,1),0,s*.09,0)
     const v=new V(s*(339-133*bend),-151-86*bend,64+(s<0?480:243)*bend)
     rig.reach(upper,fore,glove,v.applyQuaternion(rig.chest.quaternion.clone().invert()),new V(.62*s,-1,-.61),-.09-.77*bend,0,s*.09)
    }
   })
   floorShadow.position.set(actor.root.position.x-17.55,.004,actor.root.position.z+8.15)
  }
  fragment.visible=old&&u>=5.035&&u<9.311
  let fall=S(u,5.08,6.18),melt=S(u,6.39,9.311)
  fragment.position.set(-.104,.914-.791*fall*fall,-.321+.339*fall)
  fragment.rotation.set(fall*2.734,.79,fall*1.31);fragment.scale.setScalar(1-melt)
  drop.visible=u>=7.09&&u<8.144
  drop.position.set(.02,.413-.32*S(u,7.12,8.144)**2,-.012)
  film.visible=old&&u>6.17
  film.scale.set(.304*(melt*.7+.3),.012,.202*(melt*.7+.3))
  arm.rotation.y=old?-.47+.47*S(u,8.08,10.025)+1.474*S(u,11.51,14.04):1.474
  stem.position.y=-.046*S(u,9.33,10.035)*(1-S(u,10.83,11.446))
  run(old?S(u,7.891,10.142):0,u);crawl(old?S(u,10.018,13.682):0,u)
  gasket(old?S(u,13.632,14.27):0,u);escape(old?S(u,14.27,17.25):0,u)
  halo.visible=old&&u>9.52&&u<11.83;halo.material.opacity=.212+.142*Math.sin(u*17)
  lampHead.intensity=old?1.23:.19
  if(u<0)return
  if(old&&u<5.4)cut([14.27,10.352,-10.966],[18.63,9.02,-11.123],43,true)
  else if(u<5.4||u>=19.52)cut([14.27,10.352,-10.966],[17.368,9.18,-12.05],58,true)
  else if(u<8.466)cut(xyz(-.25,.415,.757),xyz(0,.141+.32*(1-S(u,5.41,6.23)),-.006),36,true)
  else if(u<14.27){
   const v=S(u,10.741,14.107)
   const q=S(u,8.46,10.19)
   cut(xyz(-.133-.041*v,.271+.33*v,.368-.137*q+.142*v),xyz(-.062+.065*q+.278*v,.096+.157*v,-.006+.076*v),36-8*q+22*v,true)
  }else if(u<17.89)cut([16.285,15.943,-9.484],[17.29,15.538,-10.513],49,true)
  else cut([15.689,9.407,-10.456],[16.723,9.141,-12.181],54,true)
 }
 return {past,frame}
}
