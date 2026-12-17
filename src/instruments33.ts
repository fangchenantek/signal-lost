import * as T from 'three'
import {at,bevel,black,ice,amber,steel,pipe,face,print,ao} from './atelier'
import {alloy,ceramic,enamel} from './optics322'
import {box,tube,orb,texture,glow} from './art'
const P=Math.PI,chromium=new T.MeshStandardMaterial({color:0xcbd9ea,metalness:.87,roughness:.166})
const gasket=new T.MeshStandardMaterial({color:0x101c23,roughness:.48})
const optic=new T.MeshPhysicalMaterial({color:0x054696,emissive:0x00305a,clearcoat:1,roughness:.09,metalness:.45})
const lens=new T.MeshPhysicalMaterial({color:0x8adfff,roughness:.092,transparent:true,opacity:.18,clearcoat:.83,depthWrite:false})
const cyan='#4dffff',gold='#ffaf47',white='#dfffff'
const charts=new Map()
function oled(g,x,y,z,w,h,type,tilt=0){
 const a=at(g,x,y,z);a.rotation.x=tilt
 if(!charts.has(type))charts.set(type,new T.MeshBasicMaterial({map:texture(720,340,c=>{
  const text=(msg,x,y,size,col=white)=>{c.fillStyle=col;c.font='bold '+size+'px Consolas,Microsoft Yahei';c.fillText(msg,x,y)}
  c.fillStyle='#011321';c.fillRect(0,0,720,340)
  c.fillStyle='#0d3045';c.fillRect(0,0,720,52)
  text(['E9   /   AXIAL     +     07-A','E9   /   CRYO     +     R14','E9   /   STERILE     +     C2'][type],24,36,27)
  text('●   LINK',562,36,24,cyan)
  for(let j=0;j<12;j++)for(let k=0;k<8;k++){c.strokeStyle='#184052';c.strokeRect(12+j*27,77+k*29,27,29)}
  if(type===0){
   for(let j=0;j<1000;j++){
    c.fillStyle=j%3?'#43c6e465':'#19c9ca36';c.fillRect(19+(j*.71413%1)*312,79+(j*.234491%1)*225,3,3)
   }
   for(let j=0;j<28;j++){
    const x=173+66*Math.sin(j*.163-.77),y=105+6.707*j
    c.save();c.translate(x,y);c.rotate(-.82*Math.cos(j*.163-.77))
    c.strokeStyle=cyan;c.lineWidth=2;c.beginPath();c.ellipse(0,0,13+18*Math.sin(j*.11),7,0,0,P*2);c.stroke()
    c.fillStyle=gold;c.fillRect(-5,-3,10,6);c.restore()
   }
   text('50 µm ━━━',28,298,20)
  }else for(let j=0;j<14;j++){
   const t=P*j/7
   c.strokeStyle=j<10?cyan:gold;c.lineWidth=7;c.beginPath();c.arc(175+95*Math.cos(t),192+95*Math.sin(t),13,0,P*2);c.stroke()
  }
  text(['×480','12 000','0.25'][type],361,157,67,cyan)
  text(['DIC  /  532 nm','RCF  × g','mL  /  PORT 04'][type],366,201,29)
  text(['ΔZ  1.20 µm','− 04.0 °C','READY'][type],366,256,32,gold)
  for(let k=0;k<36;k++){c.fillStyle=k===30?gold:k<30?cyan:'#334961';c.fillRect(366+8.54*k,289,6,15)}
 })}))
 bevel(a,enamel,0,0,0,w+.029,h+.025,.023,.011)
 bevel(a,gasket,0,0,.011,w+.016,h+.015,.014,.006)
 face(a,charts.get(type),0,0,.019,w,h)
}
function bolt(g,x,y,z){
 tube(g,gasket,x,y,z,.015,.005,.015).rotation.x=P/2
 tube(g,chromium,x,y,z+.003,.009,.003,.009).rotation.x=P/2
}
export function microscope(p,x,r){
 const g=at(p,x,1.028,.054,r*.42)
 ao(g,0,0,0,.78,.83)
 bevel(g,gasket,0,.023,0,.449,.043,.499,.017)
 bevel(g,alloy,0,.052,0,.443,.022,.486,.009)
 bevel(g,ceramic,0,.086,-.013,.439,.075,.437,.026)
 const skirt=at(g,0,.067,.211);skirt.rotation.x=-.369
 bevel(skirt,enamel,0,0,0,.389,.071,.049)
 print(skirt,'E9    /    AX–07',-.071,.001,.026,.177,.038,ice,'#102239')
 for(let j=0;j<9;j++)box(skirt,j===7?gold:cyan,.056+j*.012,0,.026,.007,.016,.004)
 for(let s of [-1,1]){
  const a=at(g,.165*s,.329,-.126)
  a.rotation.x=-.087
  bevel(a,enamel,0,0,0,.093,.482,.169,.031)
  bevel(a,ceramic,.027*s,0,-.024,.081,.506,.139,.03)
  tube(a,chromium,-.018*s,0,.078,.036,.418,.036)
  for(let j of [-1,1])tube(a,alloy,-.018*s,j*.159,.078,.057,.058,.057)
  box(a,cyan,.047*s,.062,.051,.012,.233,.011)
  for(let j=0;j<14;j++)box(a,alloy,-.055*s,.166-.018*j,.061,.023,.006,.018)
  const wheel=at(g,.204*s,.244,-.108,s*P/2)
  for(let [z,d,h,m] of [[.019,.121,.021,enamel],[.034,.112,.016,chromium],[.046,.089,.018,black],[.058,.063,.009,cyan],[.066,.058,.011,enamel]] as any)
   tube(wheel,m,0,0,z,d,h,d).rotation.x=P/2
  for(let j=0;j<24;j++){const t=P*j/12;box(wheel,alloy,.046*Math.sin(t),.046*Math.cos(t),.049,.005,.008,.02).rotation.z=-t}
  pipe(g,s===1?black:alloy,[[.14*s,.106,-.135],[.106*s,.24,-.213],[.094*s,.446,-.207],[.12*s,.567,-.117]],.011)
 }
 // Illuminator, field condenser, moving XY stage and sample clamp.
 for(let [y,d,h,m] of [[.14,.207,.034,enamel],[.163,.175,.016,chromium],[.184,.135,.035,optic],[.205,.121,.016,cyan],[.224,.172,.029,black],[.243,.187,.015,alloy]] as any)
  tube(g,m,0,y,.078,d,h,d)
 bevel(g,enamel,0,.267,.058,.381,.044,.249,.012)
 bevel(g,chromium,0,.291,.077,.341,.011,.203,.003)
 bevel(g,gasket,0,.299,.077,.329,.009,.191,.003)
 tube(g,cyan,0,.305,.078,.074,.004,.074)
 box(g,lens,0,.311,.077,.227,.006,.083)
 for(let s of [-1,1]){
  bevel(g,alloy,s*.127,.313,.077,.028,.016,.139,.004)
  for(let k=0;k<6;k++)box(g,white,s*(.077+k*.009),.301,.162,.002,.003,k%3?.009:.017)
  bevel(g,ceramic,.179*s,.268,.077,.035,.049,.164,.011)
 }
 const turret=at(g,0,.468,.012)
 tube(turret,enamel,0,0,0,.233,.041,.233)
 tube(turret,alloy,0,-.019,0,.212,.014,.212)
 for(let j=0;j<5;j++){
  const a=at(turret,0,0,0,2*P*j/5)
  for(let [y,d,h,m] of [[-.039,.063,.031,black],[-.059,.056,.026,chromium],[-.081,.056,.024,enamel],[-.095,.055,.007,[cyan,white,gold,'#f96747',ice][j]],[-.108,.042,.019,chromium],[-.121,.031,.009,optic]] as any)tube(a,m,0,y,.066,d,h,d)
 }
 tube(g,new T.MeshBasicMaterial({color:0x5ffaff,transparent:true,opacity:.33,depthWrite:false}),0,.326,.078,.018,.046,.018)
 glow(g,0x58faff,0,.321,.078,.142,.051,.79)
 bevel(g,ceramic,0,.544,-.037,.429,.126,.329,.043)
 bevel(g,enamel,0,.557,.079,.378,.127,.148,.027)
 for(const s of [-1,1]){
  for(let j=0;j<7;j++)box(g,gasket,.214*s,.542,-.12+j*.021,.006,.061,.012)
  bolt(g,.173*s,.556,.154)
 }
 oled(g,0,.559,.164,.289,.132,0,-.164)
 bevel(g,alloy,0,.623,-.074,.256,.054,.167,.021)
 for(let s of [-1,1])for(let j=0;j<7;j++)box(g,gasket,.057*s,.651,-.129+j*.018,.089,.007,.009)
}
export function analyzer(g){
 const a=at(g,1.899,1.029,.032,-.107)
 ao(a,0,0,0,1,.84)
 bevel(a,black,0,.026,0,.685,.05,.559,.019)
 bevel(a,alloy,0,.062,0,.701,.029,.567,.013)
 bevel(a,ceramic,0,.211,0,.702,.288,.559,.048)
 bevel(a,enamel,0,.194,.26,.645,.229,.089,.031)
 oled(a,-.081,.198,.309,.309,.149,1)
 for(let i of [-1,1])for(let j=0;j<10;j++)box(a,black,i*.351,.181,-.158+j*.029,.006,.141,.015)
 for(let [z,d,h,m] of [[.302,.154,.024,alloy],[.325,.124,.026,black],[.339,.108,.012,cyan],[.349,.091,.013,enamel]] as any)
  tube(a,m,.185,.198,z,d,h,d).rotation.x=P/2
 for(let k of [-1,1])for(let j of [-1,1])bolt(a,.294*k,.198+j*.076,.307)
 for(let y of [.338,.371,.389])tube(a,y===.371?cyan:enamel,0,y,0,.541,.024,.541)
 tube(a,alloy,0,.403,0,.474,.023,.474)
 for(let j=0;j<14;j++){
  const f=at(a,0,.416,0,j*P/7)
  for(let k=0;k<4;k++)tube(f,[enamel,chromium,optic,j%4?cyan:gold][k],0,k*.013,.181,.063-k*.004,.013,.063-k*.004)
  box(f,white,0,0,.227,.007,.006,.018)
 }
 for(let j=0;j<4;j++)tube(a,[enamel,alloy,black,cyan][j],0,.432+j*.024,0,.209-.035*j,.023,.209-.035*j)
 const lid=at(a,0,.404,-.249);lid.rotation.x=-1.036
 tube(lid,lens,0,0,.248,.509,.021,.509)
 for(let r of [.218,.25])box(lid,r>.24?alloy:ice,0,0,.248,1,1,1,new T.TorusGeometry(r,r>.24?.018:.003,8,64)).rotation.x=P/2
 for(let s of [-1,1])tube(a,steel,.069*s,.383,-.246,.086,.091,.086).rotation.z=P/2
}
export function microPrep(g){
 for(let s of [-1,1]){
  const ctl=at(g,s*1.059,.256,.491)
  oled(ctl,0,0,0,.438,.201,2)
  for(let j=0;j<3;j++)tube(g,j===1?cyan:enamel,s*.966,.106+j*.021,0,.288,.015,.288)
  for(let j=0;j<12;j++)box(g,alloy,s*1.277,.536+j*.046,.462,.103,.014,.043)
  pipe(g,chromium,[[.081*s,.862,0],[.213*s,.769,.042],[.363*s,.902,.052],[.374*s,1.247,.084]],.019)
 }
 for(let i=0;i<8;i++){
  const f=at(g,0,0,0,i*P/4)
  for(let j=0;j<3;j++)box(f,ice,0,.304+.026*j,.397,.042,.006,.009)
 }
}
