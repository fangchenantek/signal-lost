import {hangar} from './wander35'
import {annexe,geologyDoor} from './lab322'
import {ceramic,alloy,enamel} from './optics322'
import {paintings} from './gallery321'
import {stationTrim,carUI} from './transit321'
import {fang} from './fang26'
import {instruments} from './sample07'
import {pledge} from './pledge'
import {chamber} from './vault32'
import {reserve} from './reserve'
import {bedding,botanics} from './salon'
import {trim,letter,pack as realPack,seat} from './interior'
import {beverage} from './cola'
import {mess,lockerWine} from './mess'
import {aquarium} from './aquarium'
import {frost} from './ice31'
import {pinch} from './handling322'
import * as T from 'three'
import {box,tube,orb,glow,texture,V} from './art'
import {at,bevel,flatten,face,print,pipe,lamp,rand,steel,brass,black,cream,dark,amber,ice,oak,leather,fabric,ao,lampstand,led,cola,packet,bookcase,antiques} from './atelier'
const pi=Math.PI
function shell(p,w,d,window=true,lab=false){
 const metal=lab?steel:black,wall=lab?ceramic:steel,col=lab?ice:amber
 box(p,dark,0,-.093,0,w,.16,d)
 let n=Math.round(w/1.18)
 for(let i=0;i<n;i++){
  let x=(i+.5-n*.5)*w/n
  for(let j=0;j<5;j++)bevel(p,lab?alloy:fabric,x,-.033,(j-2)*d/5,w/n-.009,.064,d/5-.009,.009)
  box(p,metal,x,3.23,0,w/n-.018,.12,d)
  for(let z of [-d*.32,d*.32]){
   box(p,dark,x,3.14,z,w/n-.13,.06,.26);box(p,col,x,3.103,z,w/n-.22,.012,.074)
  }
  for(let z of [-d*.2,d*.2])box(p,steel,x,3.16,z,w/n-.09,.04,.08)
 }
 for(let side of [-1,1]){
  if(lab&&window)continue
  const g=at(p,0,0,side*d/2,side===1?pi:0)
  if(side>0&&w===9.2){
   for(let s of [-1,1])box(g,metal,2.76*s,1.6,0,3.69,3.2,.2)
   box(g,metal,0,2.92,0,1.88,.62,.2)
   continue
  }
  for(let [y,h] of [[.27,.56],[2.98,.52]]){
   box(g,metal,0,y,0,w,h,.29)
   for(let i=0;i<n;i++)bevel(g,wall,(i+.5-n*.5)*w/n,y,.14,w/n-.019,h-.057,.1)
  }
  if(side>0||!window)box(g,metal,0,1.6,0,w,2.3,.2)
  for(let y of [.6,2.66]){
   bevel(g,dark,0,y,0,w,.17,.42,.05)
   box(g,steel,0,y,.19,w,.09,.09);box(g,col,0,y,.238,w,.009,.008)
   bevel(g,metal,0,y<1?y-.23:y+.23,.33,w,.47,.16,.023).rotation.x=y<1?.76:-.76
  }
  for(let x of [-w/2+.095,-w*.28,w*.28,w/2-.095]){
   box(g,metal,x,1.6,0,.17,3.2,.32)
   for(let k of [-1,1]){
    bevel(g,wall,x+k*.15,2.51,.03,.145,.68,.3).rotation.z=-k*.68
    box(g,steel,x+k*.07,1.65,.17,.018,1.93,.04)
   }
   for(let y of [.84,2.36]){bevel(g,black,x,y,.18,.21,.28,.1);box(g,col,x,y,.234,.068,.016,.012)}
  }
  if(side<0){
   for(let y of [.75,2.54])tube(g,steel,0,y,-.36,.055,w,.055).rotation.z=pi/2
   for(let x=-w/2;x<w/2;x+=.21)box(g,steel,x,.76,-.39,.085,.095,.07)
  }
  for(let x of [-w/2+.46,w/2-.46]){
   box(p,black,x,3.085,0,.46,.21,d)
   for(let r of [-.19,.19])tube(p,steel,x+r,2.977,0,.06,d,.06).rotation.x=pi/2
  }
 }
}
function sidewall(p,x,mid,d,dir,door=false,lab=false){
 let g=at(p,x,0,mid,dir*pi/2),col=lab?ice:amber
 function panel(a,b){
  if(b<=a)return
  box(g,black,(a+b)/2,1.55,0,b-a,3.3,.23)
  let n=Math.ceil((b-a)/.82)
  for(let j=0;j<n;j++){
   let m=(b-a)/n,u=a+m*(.5+j)
   bevel(g,lab?ceramic:oak,u,1.55,.118,m-.012,2.71,.07)
   for(let v of [.24,2.9])box(g,steel,u,v,.15,m-.02,.12,.09)
  }
 }
 if(!door){panel(-d/2,d/2);return}
 panel(-d/2,-1);panel(1,d/2)
 box(g,black,0,2.87,0,2.13,.74,.47)
 for(let s of [-1,1]){
  bevel(g,steel,s*1.045,1.25,0,.2,2.65,.53)
  box(g,dark,s,1.38,.26,.115,1.99,.037)
  box(g,col,s,1.58,.284,.024,1.12,.018)
  for(let i=0;i<7;i++)box(g,steel,s,.47+i*.034,.286,.085,.012,.016)
  bevel(g,steel,s*.89,2.42,.03,.21,.53,.52).rotation.z=s*.72
 }
 led(g,0,2.52,.242,1.31,col)
}
function chair(p,x,z,r=0,m=leather){
 let g=at(p,x,0,z,r)
 tube(g,black,0,.05,0,.62,.1,.62);tube(g,steel,0,.185,0,.122,.265,.122)
 bevel(g,black,0,.319,0,.66,.105,.66,.05)
 bevel(g,m,0,.43,.01,.69,.15,.67,.072)
 bevel(g,black,0,.751,-.32,.714,.79,.11,.05).rotation.x=-.16
 for(let j=0;j<4;j++)bevel(g,m,0,.59+j*.162,-.2-j*.031,.663,.177,.17,.067).rotation.x=-.16
 for(let s of [-1,1]){
  pipe(g,steel,[[s*.24,.32,.15],[s*.377,.36,.17],[s*.4,.636,.18],[s*.388,.61,-.245]],.031)
  bevel(g,m,s*.39,.659,-.02,.116,.09,.54,.03)
 }
 ao(g,0,0,0,1.35,1.26)
}
function speaker(p,x){
 let g=at(p,x,0,0)
 bevel(g,oak,0,.49,0,.385,.91,.32,.026);bevel(g,black,0,.51,.165,.341,.823,.03)
 for(let [y,r] of [[.37,.146],[.731,.084]]){
 for(let j=0;j<4;j++)tube(g,[brass,dark,fabric,black][j],0,y,.19+j*.009,r*[2,1.88,1.66,.77][j],.014,r*[2,1.88,1.66,.77][j]).rotation.x=pi/2
 orb(g,black,0,y,.22,r*.67,r*.67,r*.35)
 }
 print(g,'R A I N M A N',0,.145,.184,.168,.031)
}
export function suite(s){
 const p=at(s,0,0,0)
 shell(p,9.2,7.6)
 sidewall(p,-4.6,0,7.6,1)
 sidewall(p,4.6,-1.25,5.1,-1,true);sidewall(p,4.6,2.55,2.5,-1)
 const wall=at(p,0,0,3.56,pi)
 for(let j=0;j<13;j++)if(Math.abs(j-6)>1)bevel(wall,j%4?oak:black,(j-6)*.701,1.61,0,.693,2.67,.12)
 print(wall,'E9    /    CTO     ·     老方',0,2.78,.17,.87,.152)
 // Window writing desk
 bevel(p,oak,.87,.744,-3.04,4.38,.112,1.03,.037)
 box(p,brass,.87,.719,-2.521,4.26,.014,.01)
 for(let x of [-1.06,2.76]){
  bevel(p,black,x,.348,-3.07,.5,.696,.81)
  for(let i=0;i<3;i++){
   bevel(p,oak,x,.15+i*.212,-2.657,.464,.203,.064)
   bevel(p,brass,x,.19+i*.212,-2.622,.19,.019,.029)
  }
 }
 for(let x of [1.46,-.09]){
  bevel(p,0x28231f,x,.802,-3.08,1.156,.006,.846)
  ao(p,x,.81,-3.06,1.17,1)
 }
 ao(p,1.53,0,-2.969,4.8,2.4)
 lampstand(p,-.951,.8,-3.263)
 lamp(p,0xffb867,-.951,1.23,-3.05,1.38,2.43)
 lamp(p,0xffd29b,1.71,2.04,-2.45,2.2,3.8)
 lamp(p,0x88ffc9,1.46,1.18,-2.869,.06,.63)
 const pack=realPack(s,1.922,.808,-2.807),can=beverage(s,2.089,.804,-2.843)
 pack.rotation.y=.19
 letter(p,.51,-3.015,.04);letter(p,-.776,-2.865,.094,true)
 tube(p,brass,.717,.808,-2.89,.012,.185,.012).rotation.x=pi/2
 bookcase(p,2.58,.823,-3.246,.676)
 seat(p,2.46,-1.894,.24)
 let rug=bevel(p,leather,-1.1,.002,.062,4.5,.012,3.2)
 for(let k of [-1,1])for(let j of [0,.064]){
  box(p,brass,-1.1+k*(2.13-j),.009,.062,.015,.002,2.968-j*2)
  box(p,brass,-1.1,.009,.062+k*(1.48-j),4.272-j*2,.002,.015)
 }
 let g=at(p,-4.06,0,-.91,pi/2)
 bevel(g,oak,0,.75,0,2.29,.128,.737,.034)
 for(let a of [-1,1]){
  speaker(g,a*1.39)
  bevel(g,black,a*.59,.39,0,1.022,.66,.63)
  for(let j=0;j<18;j++){
   let x=a*.59+(j-8.5)*.05
   box(g,[oak,fabric,leather,black][Math.floor(rand()*4)],x,.34,.24,.042,.433,.243)
   box(g,brass,x,.426,.362,.017,.092,.005)
  }
 }
 ao(g,0,.816,0,1.21,.91)
 for(let j=0;j<3;j++)bookcase(g,0,1.46+j*.411,-.146,2.87,57)
 led(g,0,1.399,.031,1.5)
 lamp(g,0xffbd79,.08,1.485,.521,1.83,2.7)
 print(g,'雨 人    /    300 B',0,.753,.373,.496,.066)
 trim(p);reserve(s);paintings(p)

 tube(p,oak,-2.72,.469,.82,.684,.064,.684);tube(p,brass,-2.72,.226,.82,.079,.44,.079);tube(p,black,-2.72,.047,.82,.48,.09,.48)
 ao(p,-2.72,0,.82,1.14,1.14)
 tube(p,cream,-2.81,.572,.86,.11,.143,.11)
 // Sleep alcove
 let bed=at(p,3.28,0,2.24,-pi/2)
 bevel(bed,black,0,.223,0,1.986,.42,2.19,.1)
 bevel(bed,cream,0,.501,0,1.9,.231,2.177,.113)
 bevel(bed,fabric,0,.63,.335,1.93,.176,1.56,.081)
 bedding(bed)
 botanics(p,3.635,-2.833,1.184)
 botanics(p,1.269,2.718,.76)
 botanics(at(p,2.298,.805,-3.077),0,0,.344)
 botanics(at(p,-2.617,.504,.752),0,0,.266)
 botanics(p,-1.981,-3.04,1.156)
 botanics(p,5.395,-3.046,.82)
 botanics(p,10.661,-3.046,.82)
 for(let j of [-1,1]){
  const f=at(p,2.777,0,.584+j*.176)
  bevel(f,black,0,.25,0,.651,.474,.321,.044)
  bevel(f,oak,0,.526,0,.667,.088,.338)
  bevel(f,brass,0,.455,0,.658,.008,.334)
 }
 lampstand(p,2.777,.575,.565)
 lamp(p,0xffb971,2.77,.957,.73,1.38,2)

 for(let j=0;j<7;j++)bevel(bed,leather,(j-3)*.299,.994,-1.08,.294,1.65,.153,.063)
 led(bed,0,1.841,-.948,1.65)
 lamp(bed,0xffbd78,0,2.02,-.49,2.53,3.8)
 for(let j=0;j<5;j++)bookcase(wall,2.863,.44+j*.407,.27,2.48,46)
 led(wall,2.86,2.602,.29,2.36)
 lamp(wall,0xffc58d,2.665,2.42,.86,2.41,3.6)
 print(p,'观景廊    /    LOUNGE    ›',4.345,2.813,-1.25,1.64,.207,amber,'',-pi/2)
 const lounge=at(p,8.05,0,-1.25)
 shell(lounge,6.9,5.1);stationTrim(lounge,false)
 sidewall(lounge,-3.45,0,5.1,1,true);sidewall(lounge,3.45,0,5.1,-1,true,true)
 print(lounge,'04    /    科研升降机',3.18,2.817,0,1.52,.216,ice,'',-pi/2)
 decorate(p);flatten(p)
 p.traverse(o=>{if(o.isMesh&&!o.material.transparent){o.castShadow=true;o.receiveShadow=true}})
 const cafe=mess(s,()=>{})
 cafe.position.set(8.05,0,-2.788)
 cafe.scale.set(1.086,.93,.644)
 lamp(s,0xffc691,7.92,2.45,-2.1,3.58,3.7)
 const props=antiques(s)
 s.traverse(o=>{if(o.isMesh&&!o.material.transparent&&o.material.isMeshStandardMaterial)o.castShadow=o.receiveShadow=true})
 return {cafe,hangar:hangar(s),pack,can,...props,tank:aquarium(s)}
}

export function research(s,world){
 const p=at(s,17.55,8,-1.25)
 shell(p,6.1,5.1,true,true);stationTrim(p,true)
 sidewall(p,-3.05,0,5.1,1,true,true);sidewall(p,3.05,0,5.1,-1,false,true)
 let g=at(p,0,0,5.168,pi)
 bevel(g,steel,0,.48,0,5.5,.956,.88)
 bevel(g,ceramic,0,.98,0,5.56,.09,.934)
 for(let j=0;j<8;j++){
  let a=at(g,(j-3.5)*.666,0,0)
  for(let i=0;i<3;i++){
   bevel(a,black,0,.203+i*.287,.443,.641,.272,.055)
   box(a,steel,0,.27+i*.287,.477,.31,.021,.028)
  }
 }
 const bench=instruments(s,p,g)
 chair(g,-.7,1.062,-2.74,fabric)
 let locker=at(p,2.48,0,0,-pi/2)
 for(let i=-1;i<=1;i++){
  let a=at(locker,i*1.04,0,0)
  bevel(a,enamel,0,1.399,-.29,1.03,2.745,.26)
  for(let k of [-1,1])box(a,alloy,k*.49,1.354,0,.043,2.69,.573)
  for(let y of [.159,.761,1.32,1.91,2.34,2.614])box(a,alloy,0,y,0,.979,.037,.579)
  if(i===0){
   lockerWine(a)
   bookcase(a,-.061,1.943,.05,.768,16)
   bookcase(a,-.217,.214,.049,.42,8)
   for(let j=0;j<3;j++){
    let t=at(a,-.352+j*.097,.782,.131,.151*(j-1))
    // Keep instanced condensation out of the static mesh batch.
    const col=beverage(t,0,0,0)
    col.traverse(m=>{if(m.isInstancedMesh)m.visible=false})
   }
   for(let j=0;j<3;j++)bevel(a,j===1?leather:steel,.16,.274+j*.12,.031,.432,.107,.324)
   for(let y of [.72,1.281,1.862,2.297])led(a,0,y,.173,.722,ice)
   for(let y of [1.773,1.197])lamp(a,0xffde9c,0,y,.364,.396,.947)
   for(let k of [-1,1])for(let i=0;i<15;i++)box(a,steel,k*.455,.244+i*.137,.206,.043,.011,.118)
   for(let j=0;j<3;j++){
    let b=at(a,.072+j*.114,.82,-.086)
    tube(b,black,0,.091,0,.083,.226,.083)
    tube(b,steel,0,.196,0,.091,.024,.091)
   }
   print(a,'FIELD NOTES    /    07',-.038,1.322,.293,.336,.037,'#233346','#d2cdb2')
  }else{
   geologyDoor(at(a,-.46,0,.3),i+7)
  }
  print(a,'0'+(7+i)+'    /    '+['卢晓茜','夏天明','谭泽友'][i+1],0,2.486,.345,.757,.133,i===0?amber:ice,'#142331')
 }
 const pivot=at(s,19.73,8,-1.714,-pi/2)
 geologyDoor(pivot,7)
 flatten(pivot)
 for(let j=0;j<3;j++){
  let y=.388+j*.871
  tube(pivot,steel,.023,y,0,.054,.151,.054)
  for(let k of [-1,1])tube(pivot,brass,.023,y+k*.059,0,.061,.016,.061)
 }
 const note=pledge(s)
 const photo=at(s,19.885,9.47,-1.1,-pi/2)
 const shot=texture(684,804,(c,w,h)=>{
  c.fillStyle='#eee4cf';c.fillRect(0,0,w,h)
  c.fillStyle='#041e38';c.fillRect(24,24,w-48,587)
  for(let i=0;i<190;i++){
   c.beginPath();let x=rand()*390+152,y=rand()*439+94
   for(let j=0;j<3;j++)c.lineTo(x+rand()*183-91,y+rand()*139-68)
   c.fillStyle=i%2?'#7cc6ea58':'#f2ffff59';c.fill()
  }
  c.strokeStyle='#0a2635';c.lineWidth=9;c.beginPath();c.moveTo(339,134);c.bezierCurveTo(112,336,554,321,264,507);c.stroke()
  c.font='bold 41px KaiTi, serif';c.fillStyle='#222e3d';c.fillText('它在冰里活了两亿年。',74,704)
  c.font='23px monospace';c.fillText('NE   /   CRYO 07         T. M. XIA',75,759)
 })
 face(photo,new T.MeshBasicMaterial({map:shot,side:T.DoubleSide}),0,0,0,.185,.218)
 lamp(p,0x8fe7ff,1.105,2.37,.158,4.55,4)
 lamp(p,0x76a3ff,-1.4,1.99,1.152,2.673,3.2)
 const hall=chamber(s)
 const bay=at(p,0,.463,-6.9)
 let crystal=new T.IcosahedronGeometry(1,2),v=crystal.attributes.position
 for(let j=0;j<v.count;j++){
  let x=v.getX(j),y=v.getY(j),z=v.getZ(j)
  v.setXYZ(j,x*(1.75+.22*Math.sin(y*12))+.43*y,y*3,z*(1.45+.24*Math.sin(14*x)))
 }
 crystal.computeVertexNormals()
 let glass=frost(hall.line)
 const inclusion=at(s,17.55,8.463,-8.15)
 let rock=box(bay,glass,0,2.76,0,1,1,1,crystal)
 const short=pipe(bay,dark,[[.01,.63,.51],[-.31,1.4,1.07],[-.15,2.02,1.32],[.19,2.39,1.36],[.29,2.93,1.32],[-.18,3.62,1.18],[.33,4.39,.84]],.058)
 box(bay,0x22566b,0,2.76,0,.71,.91,.56,crystal)
 for(let i=0;i<47;i++){
  let pts=[],u=rand()*6.28,b=rand()*3
  for(let j=0;j<9;j++){
   let y=b+.3*j-2.95,a=u+j*.15+rand()*.3,r=Math.sqrt(Math.max(0,1-y*y/9))
   pts.push([r*1.4*Math.sin(a)+.12*y,y+2.76,r*1.23*Math.cos(a)])
  }
  pipe(inclusion,i%9?dark:ice,pts,.011+rand()*.028)
 }
lamp(bay,0x5adfff,0,1.75,2.21,14,5)
 print(p,'低 温 样 本    /    CRYO   07',0,.589,-2.296,1.734,.14,ice)
 flatten(p)
 flatten(inclusion)
 let exposure=null
 function reveal(renderer,t,scan){
  inclusion.rotation.y=.038*Math.sin(t*1.4)
  inclusion.scale.x=1+.018*Math.sin(t*2.2)-.35*Math.exp(-3.8*(scan-1.87)**2)
  if(exposure)return
  const filmCam=new T.PerspectiveCamera(63,636/587,1.32,30)
  filmCam.position.set(17.55,10.693,-3.18)
  filmCam.lookAt(17.55,10.693,-8.15)
  exposure=new T.WebGLRenderTarget(636,587)
  inclusion.visible=false;hall.g.visible=false
  const r=renderer.getRenderTarget()
  renderer.setRenderTarget(exposure);renderer.render(world,filmCam);renderer.setRenderTarget(r)
  inclusion.visible=true;hall.g.visible=true
  face(photo,new T.MeshBasicMaterial({map:exposure.texture}),0,.022,.0004,.172,.159)
  print(photo,'CAM 07    /    03:16',-.032,.087,.001,.09,.008,'#eaffff','#000b18')
 }
 const actor=fang(s);actor.root.visible=false
 const shadow=at(s,19.071,.002+8,-1.145);ao(shadow,0,.002,0,.965,1.014);shadow.visible=false
 return {holo:annexe(s,crystal),paperGrip:pinch(note,-1),photoGrip:pinch(photo,1),pivot,photo,note,bench,rock,reveal,hall,actor,shadow}
}
export function lift(s){
 let shaft=at(s,13,0,-1.25),car=at(s,13,0,-1.25)
 const doors=[]
 for(let k of [-1,1]){
  box(shaft,black,0,5,k*1.74,3.55,14,.32)
  box(shaft,steel,1.546*k,k<0?7:-1,0,.1,7.84,3.26)
  for(let j of [-1,1]){
   box(shaft,black,1.524*k,5.5,1.301*j,.126,12,.62)
   bevel(car,black,1.43*k,1.399,1.236*j,.163,2.97,.576)
   box(car,steel,1.335*k,1.405,1.08*j,.035,2.36,.039)
   for(let n=0;n<15;n++)box(shaft,steel,j*1.037,n*.804,1.528*k,.19,.44,.114)
  }
  box(car,black,1.43*k,2.747,0,.158,.502,2.757)
  print(car,k<0?'03     /     RESIDENCE':'04    /    RESEARCH',k*1.344,2.737,0,1.32,.121,ice,'#062037',k<0?pi/2:-pi/2)
  // Adapt the amber/cyan vertical ribbons of the V29 gravity well.
  for(let i=0;i<75;i++)box(shaft,i%4?ice:amber,rand()*2.91-1.45,rand()*12,k*1.524,.012+rand()*.023,.13+rand()*1.78,.019)
  for(let j=0;j<12;j++)box(shaft,steel,0,j,k*1.56,3.1,.175,.116)
  for(let h of [0,8])print(shaft,h?'04    /    RESEARCH':'03    /    RESIDENCE',0,h+1.826,k*1.49,1.973,.209,ice,'#09243d',k<0?0:pi)
  for(let j of [-1,1]){
   let b=at(car,k*1.27,0,j*1.23)
   bevel(b,steel,0,1.53,0,.233,3.1,.18)
   box(b,ice,-.121*k,1.53,0,.012,1.91,.037)
   let door=at(s,13+k*1.433,0,-1.25,k<0?pi/2:-pi/2)
   bevel(door,black,0,1.25,0,1.01,2.57,.115)
   for(let a of [-1,1]){
    bevel(door,steel,0,1.41,a*.054,.91,1.96,.081)
    box(door,ice,.36*j,1.55,.102*a,.026,.83,.012)
   }
   doors.push({door,j,k})
  }
  for(let h of [.128,.85,2.531])tube(car,brass,0,h,k*1.18,.063,2.66,.063).rotation.z=pi/2
  box(car,black,0,2.816,k*1.25,2.96,.19,.291)
  box(car,amber,0,2.705,k*1.25,2.23,.036,.064)
 }
 box(car,black,0,-.077,0,3.118,.147,2.94)
 for(let j=0;j<10;j++)bevel(car,steel,0,-.014,(j-4.5)*.261,2.808,.031,.252)
 box(car,black,0,3.037,0,3.16,.213,3)
 const drawPanel=carUI(car)
 flatten(car);flatten(shaft)
 return (h,open,u,hold,ride)=>{
  drawPanel(h,u,hold,ride)
  car.position.y=h
  for(let {door,j,k} of doors){door.position.y=h;door.position.z=-1.25+j*(.505+(k<0?Math.max(0,-open):Math.max(0,open)))}
 }
}


function decorate(p){
 // Woven wool inset with stepped medallions and bands of fine knots.
 let rug=texture(1536,1024,(c,w,h)=>{
 c.fillStyle='#713c34';c.fillRect(0,0,w,h)
 for(let [v,b,color] of [[12,12,'#ab7d53'],[36,25,'#273035'],[72,28,'#543326'],[103,4,'#cab086'],[122,8,'#946044']]){
  c.strokeStyle=color;c.lineWidth=b;c.strokeRect(v,v,w-2*v,h-2*v)
 }
 function diamond(x,y,r,color){
  c.fillStyle=color;c.beginPath();c.moveTo(x,y-r);c.lineTo(x+r,y);c.lineTo(x,y+r);c.lineTo(x-r,y);c.fill()
 }
 for(let j=0;j<2;j++){
  for(let i=0;i<29;i++){diamond(70+i*50,37+j*(h-74),12,'#d0b285');diamond(70+i*50,73+j*(h-146),6,'#9f8058')}
  for(let i=0;i<18;i++)diamond(37+j*(w-74),88+50*i,12,'#c4975a')
 }
 for(let i=-5;i<=5;i++)for(let j=-3;j<=3;j++){
  let x=768+i*108,y=512+j*98;diamond(x,y,37,'#592c28');diamond(x,y,31,'#80463a');diamond(x,y,22,'#393634');diamond(x,y,12,'#c48c5b')
 }
 for(let j=0;j<65000;j++){c.fillStyle=j%2?'#120c1845':'#ffebc726';c.fillRect(rand()*w,rand()*h,2,rand()*6)}
 })
 face(p,new T.MeshStandardMaterial({map:rug,bumpMap:rug,bumpScale:.002,roughness:.95}),-1.1,.012,.062,4.47,3.17).rotation.x=-pi/2
 ao(p,-1.63,.013,.51,1.81,1.63);ao(p,-2.72,.013,.82,1.06,1.06)
 // Armoured window perimeter and layered ribs visible along the port side.
 for(let x of [-4.21,-2.592,2.592,4.199,5.04,6.118,9.982,11.077]){
  let g=at(p,x,0,-3.513)
  bevel(g,steel,0,1.652,0,.155,2.165,.126,.045)
  for(let o of [-1,1]){box(g,black,.079*o,1.652,.072,.015,1.83,.033);box(g,brass,.059*o,1.652,.071,.009,1.76,.017)}
  for(let y of [.73,2.492]){
   bevel(g,black,0,y,.081,.244,.3,.098)
   for(let i of [-1,1])for(let j of [-1,1])tube(g,brass,i*.076,y+j*.111,.138,.022,.012,.022).rotation.x=pi/2
   for(let j=0;j<4;j++)box(g,j===1?ice:steel,0,y-.054+j*.036,.134,.11,.014,.012)
  }
 }
 for(let x=-4.3;x<11.3;x+=.303){
  box(p,black,x,.598,-3.501,.233,.036,.12)
  box(p,steel,x,.594,-3.442,.154,.028,.022)
 }
 for(let j=0;j<15;j++){
  let x=-4.13+j*.583
  for(let k of [-1,1]){
   box(p,steel,x,3.098,k*2.442,.037,.076,.354)
   box(p,brass,x,3.08,k*2.442,.014,.016,.389)
  }
 }
 // Retained straps, bookends, old vinyl and a jacket on the table.
 let corner=at(p,-4.06,0,-.91,pi/2)
 for(let j=0;j<3;j++){
  let y=1.46+j*.411
  box(corner,brass,0,y,.044,2.85,.023,.026)
  for(let x of [-1.41,-.721,.66,1.416])box(corner,black,x,y+.204,-.092,.026,.395,.303)
 }
 for(let k of [-1,1])for(let j=0;j<5;j++){
  let x=k*(.213+j*.181)
  box(corner,brass,x,.366,.38,.009,.47,.012)
 }
 for(let s of [-1,1]){
  box(p,brass,.0+1.46+s*.586,.803,-3.046,.01,.004,.791)
  box(p,brass,-.09+s*.581,.803,-3.046,.01,.004,.791)
 }
 for(let j=0;j<3;j++){
  let disc=at(p,-2.72,.511+j*.008,.913,-.3+j*.13)
  box(disc,j%2?leather:cream,0,0,0,.255,.008,.249)
  tube(disc,black,0,.005,0,.221,.003,.221);tube(disc,brass,0,.007,0,.061,.002,.061)
 }
}
