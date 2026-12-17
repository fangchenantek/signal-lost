import * as T from 'three'
import {box,glow,tube,orb} from './art'
import {at,bevel,black,steel,ice,brass,amber,print,pipe,lamp,flatten,ao} from './atelier'
import {alloy,enamel,ceramic} from './optics322'
import {chassis} from './transfer33'
import {createBug} from './actors'
import {filament} from './mycelium34'
import {spatter} from './remains34'
const S=T.MathUtils.smoothstep,P=Math.PI
export function struggle(){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(57,1,.023,40)
 scene.fog=new T.FogExp2(0x1b2c36,.084)
 const red='#ff5028',orange=0xc95523,p=at(scene,0,0,0),doors=[]
 scene.add(new T.HemisphereLight(0xbad5ee,0x5e3a43,1.29))
 for(let side of [-1,1]){
  const a=at(scene,0,0,0);doors.push([a,side])
  bevel(a,steel,side*.93,1.34,0,1.84,2.78,.217)
  for(let k of [-1,1]){
   const b=at(a,0,0,k*.108,k<0?P:0)
   bevel(b,enamel,side*k*.715,1.37,.027,1.118,2.356,.065)
   bevel(b,black,side*k*.705,1.675,.054,.862,.751,.062)
   print(b,k*side>0?'隔离门':'B-03',side*k*.708,1.746,.096,.792,.267,ice)
   print(b,'EMERGENCY',side*k*.703,1.47,.096,.672,.114,red)
   bevel(b,black,side*k*.124,1.38,.09,.163,2.69,.102)
   for(let j=0;j<15;j++)box(b,j%2?orange:black,side*k*.236,.214+j*.16,.093,.076,.131,.012).rotation.z=.27
   for(let j=0;j<4;j++)box(b,alloy,side*k*.732,.551+.119*j,.084,.809,.056,.068)
  }
  flatten(a)
  for(let j=0;j<9;j++){
   let z=-5+j*1.14
   const a=at(p,1.716*side,0,z,-P/2*side)
   bevel(a,enamel,0,1.446,0,1.128,3.089,.193)
   bevel(a,black,0,1.29,.102,.867,2.161,.184)
   for(let q=0;q<6;q++)bevel(a,steel,0,.461+q*.315,.197,.805,.295,.084)
   bevel(a,alloy,.502,1.435,.166,.097,2.901,.297)
   for(let y of [.28,2.06,2.26])tube(a,black,0,y,.291,.098,1.144,.098).rotation.z=P/2
   box(a,j%3===0?red:ice,0,2.422,.218,.833,.077,.089)
   bevel(a,steel,0,2.736,.32,1.134,.092,.82).rotation.x=.74
  }
  bevel(p,black,1.478*side,1.402,0,.475,2.871,.73)
  box(p,red,1.252*side,1.422,.331,.046,1.95,.071)
 }
 box(p,black,0,1.43,-5.61,3.44,2.89,.145)
 for(let i=0;i<14;i++){
  bevel(p,steel,0,-.06,-5.11+i*.711,3.44,.115,.7)
  bevel(p,black,0,2.914,-5.11+i*.711,3.44,.175,.708)
  for(let s of [-1,1])box(p,i%3?alloy:ice,s*.674,2.82,-5.11+i*.711,.067,.022,.66)
 }
 const carrier=at(p,-.51,-.281,-3.848,.35);carrier.scale.setScalar(.906);chassis(carrier,7)
 flatten(p)
 const latch=at(scene,-.422,1.208,.232)
 bevel(latch,black,.43,0,0,.979,.213,.107)
 bevel(latch,orange,.418,0,.077,.912,.135,.067)
 for(const x of [0,.82])tube(latch,alloy,x,0,.127,.093,.073,.093).rotation.x=P/2
 const light=lamp(scene,0xff3b15,.512,2.28,-1.06,6,6),alarm=lamp(scene,0xff5522,-.786,2.266,1.3,5,5)
 lamp(scene,0x7edeff,-1.146,2.31,-3.478,7,5)
 lamp(scene,0x9feaff,.821,1.667,2.634,3,5)
 const bug=createBug(scene,0,-2,false,'base')
 const splash=spatter(scene,0,.015,-2.128,1,2.447,3.448,.03)
 const fibers=at(scene,-.748,0,-3.113)
 const hypha=filament(fibers,[[.28,.05,.31],[.168,.456,.012],[.198,.846,-.018],[.56,1.039,-.236],[.741,1.104,-.356]],.046,'case',45)
 const arm=at(scene,0,0,0)
 for(let i=0;i<3;i++){
  const d=i-1
  pipe(arm,0x533231,[[0,0,-.52],[.04,d*.133,.071],[.13,d*.21,.28],[.29,d*.235,.423]],.047)
  pipe(arm,0xbea487,[[.28,d*.235,.416],[.37,d*.231,.515],[.389,d*.217,.546]],.031)
  const tusk=box(arm,0xe8d9be,.372,d*.199,.636,1,1,1,new T.ConeGeometry(.044,.232,9));tusk.rotation.x=1.89
  for(let k=0;k<4;k++)orb(arm,0x978271,.091+k*.052,d*(.184+k*.019),.198+.069*k,.137,.088,.102)
 }
 flatten(arm)
 return (renderer,u)=>{
  hypha(1,u)
  const pulse=(start)=>Math.exp(-Math.max(0,u-start)*6)*S(u,start-.136,start)
  const hit=pulse(11.56)+pulse(16.18)+pulse(17.29)+pulse(19.72)+pulse(23.44)
  const gap=.018+.276*(1-S(u,10.2,11.38))+.098*S(u,16,17.79)+.082*hit
  for(const [a,s] of doors){a.position.x=gap*s;a.position.z=hit*.107}
  latch.position.x=-.422-gap;latch.rotation.z=-.066*hit-1.44*S(u,17.18,17.693)
  arm.visible=u>17.4;arm.position.set(.014,1.327+.104*Math.sin(u*11),-.54+.784*S(u,17.44,17.973)+.11*Math.sin(14*u))
  arm.rotation.z=.46*Math.sin(u*9)
  light.intensity=1.48+8.1*Math.sin(u*6)**4;alarm.intensity=light.intensity*.67
  const v=S(u,9.673,11.63)
  bug.g.position.set(.231*Math.cos(u*5),.07+.17*v,-2.924+1.814*v+.17*hit)
  bug.g.rotation.y=.103*Math.cos(7*u);bug.body.rotation.x=-.19-.13*Math.sin(8*u)
  for(let {leg,shin,j,s} of bug.legs){
   leg.rotation.z=s*(.041+.398*Math.sin(u*13+j+s));shin.rotation.z=s*(.728+.382*Math.cos(13*u+j+s))
  }
  if(u<11.68){
   cam.position.set(.681,1.825,-.524)
   cam.lookAt(-.29,1.032,-2.776+v*1.283);cam.fov=68+v*16
  }else if(u<17.452){
   cam.position.set(-.508,1.287,2.198);cam.lookAt(0,1.311,0);cam.fov=68-29*S(u,15.76,17.39)
  }else{
   cam.position.set(.764,1.66,1.684+.892*S(u,18.5,20.42));cam.lookAt(.152,1.307,.315);cam.fov=47+18*S(u,18.41,20.33)
  }
  cam.rotateZ(-.08+.055*hit*Math.cos(53*u));cam.rotateX(.089*hit*Math.sin(45*u))
  cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();renderer.render(scene,cam)
 }
}
