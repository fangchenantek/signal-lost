import {emitter55} from './lance37'
import {T,V,P,D,at,bevel,box,orb,tube,glow,flatten,print,pipe,coat,white,silver,coal,rubber,copper,gold,amber,cold,hot,pane,tile,belly,spinePaint,railPaint,motorPaint,dark,stripe,skin,lathe,link,tag,rib,ring,pin} from './hull53'
const blackglass=coat(0x152432,.66,.164),rim=coat(0x574539,.84,.34)
const smooth=T.MathUtils.smoothstep
import {yard54,latch54} from './yard54'
function spine(g){
 yard54(g)
 for(let s of [-1,1]){
  // Main dock bridges span the full vessel beam, without covering the berths.
  skin(g,s>0?spinePaint:belly,[[-27,s*6.94,0,2.91,11.53],[-21,s*7.17,0,3.271,13.447],[-15,s*7.677,0,2.911,14.078],[5,s*7.58,0,3.09,13.914],[13,s*7.11,0,3.322,13.933],[19,s*6.71,0,3.544,12.572]],.44,0,D,6)
  for(let j of [-1,1]){
   for(let k=0;k<19;k++){
    bevel(g,coal,-14.61+1.361*k,7.395*s,j*14.034,1.396,.84,.512)
    box(g,k%4===2?gold:amber,-14.61+1.361*k,7.381*s,j*14.306,1.069,.238,.089)
   }
   for(let i=0;i<15;i++){
    const x=-17.135+i*2.253
    bevel(g,dark,x,s*4.831,j*10.557,2.154,.672,4.97)
    box(g,amber,x,s*4.471,j*11.67,1.681,.069,.117)
    box(g,coal,x,s*5.175,j*13.448,2.167,.613,.69)
    for(let k=0;k<4;k++)box(g,silver,x-.772+k*.517,s*5.163,j*13.81,.145,.302,.072)
   }
  }
 }
 skin(g,dark,[[-20,0,0,9.93,6.48],[1,0,0,10.077,6.47],[16,0,0,9.797,6.55]],.52)
 skin(g,tile,[[12,0,0,9.972,13.61],[15,0,0,10.484,14.01],[18,0,0,10.284,13.74],[21,0,0,10.144,11.756]],.629,0,D,6)
 for(let s of [-1,1]){
  const wall=at(g,-3,0,s*7.11,s<0?P:0)
  bevel(wall,rubber,0,0,0,31.22,9.75,1.491)
  for(let i=0;i<14;i++){
   const x=-13.65+2.106*i
   bevel(wall,coal,x,0,.868,2.046,8.536,.29)
   for(let j of [-1,1]){
    bevel(wall,dark,x,j*2.69,1.05,1.78,2.857,.23)
    box(wall,j>0?amber:cold,x,j*2.68,1.204,.11,1.84,.064)
   }
   for(let j=0;j<4;j++)link(wall,j===0?copper:silver,[x-.65+.36*j,-1.226,1.147],[x-.65+.36*j,1.145,1.147],.107)
  }
  for(let a of [-1,1]){
   const x=a*14.728
   bevel(wall,silver,x,0,3.676,.662,9.031,6.163)
   for(let j=0;j<18;j++){
    bevel(wall,j%2?coal:copper,x,.443*j-3.8,6.793,.506,.329,.164).rotation.z=.4
    box(wall,j%2?amber:hot,x-a*.371,.443*j-3.8,5.524,.081,.276,.123)
   }
   for(let j of [-1,1]){
    bevel(wall,dark,a*13.957,j*3.806,4.32,1.937,2.317,4.61).rotation.z=a*j*.633
    box(wall,amber,a*13.991,j*3.757,6.645,.179,1.824,.125).rotation.z=a*j*.633
   }
  }
  if(s<0){
   bevel(wall,coal,0,0,4.609,28.779,8.656,1.329)
   for(let i=-7;i<=7;i++)bevel(wall,i%6===0?stripe:tile,i*1.78,0,5.884,1.699,8.292,1.051)
   print(wall,'E9   /   S–02     •     HANGAR',0,0,6.422,15.781,1.662,'#20252b','#d2d1ce')
  }
 }
 // Dorsal optical well, raised geodesic survey dome, service trenches.
 for(let s of [-1,1]){
  for(let j=0;j<48;j++){
   const x=-58+j*1.475,y=9.423+.985*smooth(x,-58,-25)
   bevel(g,dark,x,y,s*2.071,1.443,.734,4.072)
   box(g,j%5?gold:hot,x,y+.389,s*3.451,1.145,.133,.242)
   bevel(g,silver,x+.52,y+.45,s*1.866,.206,.261,1.599)
  }
  for(let i=0;i<4;i++)link(g,i===0?gold:silver,[-40,10.83,s*(.65+i*.35)],[-3,10.83,s*(.65+i*.35)],.143)
  for(let i=0;i<22;i++){
   const x=-60+i*2.98
   bevel(g,dark,x,-9.474,s*3.89,2.857,1.361,2.986)
   for(let j=0;j<4;j++)box(g,j===0?amber:coal,x-1+j*.65,-10.198,3.89*s,.311,.163,1.82)
  }
 }
 const obs=at(g,1.35,10.948,0)
 for(let j=0;j<5;j++)tube(obs,[rubber,silver,dark,gold,coal][j],0,-.512+j*.254,0,12.21-.56*j,.304,12.07-.53*j)
 const dome=new T.IcosahedronGeometry(4.788,3)
 const mesh=new T.Mesh(dome,new T.MeshPhysicalMaterial({color:0x829fb5,metalness:.62,roughness:.15,transparent:true,opacity:.41,depthWrite:false}))
 obs.add(mesh)
 const edges=new T.EdgesGeometry(dome,1),a=edges.attributes.position
 for(let i=0;i<a.count;i+=2)if(a.getY(i)>.08||a.getY(i+1)>.08)link(obs,gold,new V().fromBufferAttribute(a,i).toArray(),new V().fromBufferAttribute(a,i+1).toArray(),.042,.042,6)
 for(let i=0;i<24;i++){
  const b=at(obs,0,0,0,i*P/12)
  bevel(b,coal,0,1,3.14,.714,.622,.834)
  box(b,amber,0,1.294,3.111,.554,.113,.633)
 }
 tube(obs,silver,0,1.648,0,.536,2.61,.769)
 orb(obs,amber,0,2.998,0,1.481,1.481,1.481)
 for(let x of [-50,-25,-17,11]){
  const o=at(g,x,x===-50?9.651:10.777,0)
  tube(o,coal,0,.41,0,3.88,1.467,3.382)
  if(x===-17){orb(o,silver,0,1,0,3.21,3.65,3.21);continue}
  const arm=at(o,0,1.798,0,P)
  arm.rotation.z=x===-25?.451:.125
  lathe(arm,tile,.649,0,0,.864,4.89,1.025)
  for(let i=0;i<6;i++)lathe(arm,[silver,coal,gold,blackglass,rubber,cold][i],3.111+.176*i,0,0,1.046-i*.118,.199)
  for(let s of [-1,1])link(o,silver,[0,.48,s*1.57],[0,1.797,s*.711],.209)
 }
 for(let i=0;i<11;i++){
  const x=9+i*.519,y=11.85+1.52*Math.sin(3.4*i),z=Math.cos(7*i)*2.45
  link(g,coal,[x,10.13,z],[x,y+1,z],.148,.042);orb(g,amber,x,y+1,z,.16,.16,.16)
 }
}
// Stations in hull metres, mirrored about the longitudinal axis.
export const steeringPorts=[[-48,2.51,14.42],[46.82,1.16,12.32]]
function steering(g){
 for(const [x,y,z] of steeringPorts)for(const side of [-1,1]){
  const base=at(g,x,y,z*side,-side*P/2)
  bevel(base,coal,0,0,0,1.07,3.01,7.83,.224)
  bevel(base,silver,.427,0,0,.412,2.756,7.069,.123)
  for(let k=-1;k<=1;k++){
   const a=at(base,0,0,k*2.207)
   lathe(a,rubber,.678,0,0,.982,.45,.882,24)
   lathe(a,copper,.941,0,0,.851,.258,.779,24)
   lathe(a,coal,1.216,0,0,.771,.372,.869,24)
   ring(a,silver,1.409,0,0,.799,.064)
   lathe(a,rubber,1.42,0,0,.719,.045,.719,24)
   ring(a,cold,1.46,0,0,.418,.025)
  }
 }
}
export function cruiser(g){
 const staticHull=at(g,0,0,0);detail53(staticHull)
 fore(staticHull);engines(staticHull);spine(staticHull);steering(staticHull);flatten(staticHull)
 const turret=at(g,-80,-8.92,0,P/2)
 const cannon=emitter55(turret)
 return {staticHull,cannon,...locks55(g)}
}
export function locks55(g){
 const arms=[]
 for(const x of [-11,2.76])for(const s of [-1,1]){
  const socket=at(g,x,4.831*s,13.915)
  bevel(socket,coal,0,0,0,3.334,1.11,2.626)
  bevel(socket,silver,0,0,1.307,3.143,.923,.078)
  bevel(socket,dark,0,0,1.369,2.89,.747,.063)
  print(socket,(x<0?'A1':'B2')+'   /   DOCK   09',0,.03,1.41,1.91,.246,'#dde6ed','#17202c')
  for(let d of [-1,1])for(let j=0;j<6;j++)box(socket,silver,d*(1.079+.063*j),0,1.401,.041,.57,.037)
  flatten(socket)
  for(let j of [-1,1])link(socket,silver,[j*1.25,s*.74,-.873],[j*1.258,s*1.44,-.724],.294)
  const a=at(socket,0,0,0)
  for(let j of [-1,1]){
   lathe(socket,silver,j*1.782,0,0,.446,.248)
   lathe(socket,copper,j*1.949,0,0,.291,.104)
   link(a,silver,[.867*j,0,0],[.867*j,-1.293*s,-.716],.201)
   link(a,gold,[.861*j,-.112*s,.363],[.861*j,-1.263*s,-.056],.109)
   bevel(a,coal,j*.92,-1.523*s,-.863,.416,.443,1.22)
  }
  bevel(a,copper,0,-.791*s,-.372,1.459,1.742,.89,.15).rotation.x=s*.472
  for(let k=-2;k<=2;k++)box(a,k%2?white:coal,.226*k,-1.077*s,.061,.14,.268,.095).rotation.z=-.33
  bevel(a,coal,0,-1.468*s,-1.157,1.822,.316,1.491)
  bevel(a,copper,0,-1.493*s,-.291,2.227,.408,.56)
  bevel(a,silver,0,-1.57*s,-1.24,1.416,.146,.882)
  const color=new T.MeshBasicMaterial({color:0xff3611})
  box(a,color,0,-1.498*s,.001,.964,.098,.042)
  latch54(socket,a,s);flatten(a);arms.push({a,s,x,color})
 }
 const umbilical=at(g,6.06,3.95,11.976)
 const stuck=at(g,2.76,4.831,13.915)
 for(let k=0;k<3;k++)pipe(stuck,k===1?copper:rubber,[[2.97,.52,-2.06],[2.113,-.57,-.86],[1.45,-.641,.07],[1.308,-1.318,.546],[.79,-1.714,.626],[.516,-1.306,.127],[.991,-.723,-.951],[1.371,-.74,-2]].map(([x,y,z])=>[x+.097*k,y,z]),.048)
 const flare=glow(g,0xff922b,4.021,3.487,14.578,3.62,3.62,0)
 for(let k=0;k<5;k++)pipe(umbilical,k===2?copper:rubber,[[1.51,.61,-2.318],[.676,-.068,-.12],[-.221,-.471,.643],[-.879,-1.16,.968]].map(([x,y,z])=>[x+.139*k,y,z]),.067)
 bevel(umbilical,coal,-.632,-1.161,.97,1.007,.426,.454)
 return {draw(t){
  stuck.position.y=4.831+2.27*smooth(t,2.18,3.52);stuck.position.z=13.915-3.58*smooth(t,2.18,3.52)
  flare.material.opacity=Math.exp(-((t-2.273)**2)*89)*1.5
  umbilical.position.y=3.95+2*smooth(t,2.16,3.572)
  umbilical.position.z=11.976-2.3*smooth(t,2.16,3.572)
  for(let {a,s,x,color} of arms){
   const k=x<0?0:.81
   const f=smooth(t,3.69+k,5.38+k)
   a.position.y=s*.91*smooth(f,0,.51);a.rotation.x=-s*1.826*f
   color.color.setHex(t<2.19&&k?0xff3e11:f>.98?0x56efff:0xffbd37)
  }
 }}
}
function fore(g){
 const body=[[-86,0,0,.08,.08],[-85.18,0,0,2.316,6.22],[-82,0,0,4.9,10.777],[-76,0,0,6.94,13.4],[-69,0,0,8.38,14.17],[-60,0,0,9.461,14.49],[-46,0,0,10.13,14.58],[-29,0,0,10.55,14.65],[-21,0,0,10.66,14.71],[-18,0,0,10.51,14.64]]
 skin(g,tile,body,.69,.083,P-.083,8)
 skin(g,belly,body,.69,P+.083,D-.083,8)
 const glass=body.map(([x,y,z,r,w],i)=>[x-(i<2?.19:0),y,z,Math.min(2.22,r),w*.994])
 skin(g,blackglass,glass,.424,0,D,8)
 lathe(g,coal,-18.183,0,0,9.414,.451)
 for(let s of [-1,1]){
  const line=body.slice(1).map(([x,y,z,h,w])=>[x,.178*h,w*s*.995])
  for(let j of [-1,1])pipe(g,rim,line.map(([x,y,z])=>[x,j*y,z]),.087)
  for(let i=0;i<68;i++){
   const x=-84.73+i*.934
   const p=glass.findIndex(a=>a[0]>=x)
   if(p<1)continue
   const a=glass[p-1],b=glass[p],k=(x-a[0])/(b[0]-a[0]),w=T.MathUtils.lerp(a[4],b[4],k)
   const o=at(g,x,0,(w+.05)*s,-s*Math.atan2(b[4]-a[4],b[0]-a[0]))
   const h=.167*Math.min(10.316,2.85+Math.sqrt(i)*1.27)
   rib(o,blackglass,0,0,0,1.062,2*h,.243)
   bevel(o,coal,.461,0,.121*s,.052,h*1.94,.097)
   for(let j of [-1,1]){
    if(i%11!==0&&i%7!==0)box(o,i%3?amber:hot,0,h*j*.55,.175*s,(i%4?.583:.223),.117,.092)
    if(i%6===0)box(o,gold,-.117,h*j*.39,.136*s,.211,.12,.044)
   }
  }
  const strip=(m,a)=>skin(g,m,a.map(([x,y,z,r,w])=>[x,y,z*s,r,w]),.59,0,D,5,16)
  strip(railPaint,[[-63,.64,13.79,.01,.04],[-57,1.68,13.94,1.29,.75],[-47,2.694,13.89,2.72,1.08],[-32,3.13,13.94,2.992,1.081],[-26,3.41,13.86,2.949,1.14],[-20,6.298,13.64,1.541,.911],[-11,6.523,13.11,1.244,.624],[7,6.41,12.26,.25,.25]])
  strip(belly,[[-77,-3.99,10.903,.01,.04],[-64,-3.57,13.37,1,.86],[-53,-3.5,13.93,1.821,1.06],[-30,-3.4,13.96,1.673,.981],[-23,-4.818,13.511,1.24,.871],[-12,-6.36,12.888,.612,.61],[-1,-6.07,12,.01,.01]])
  tag(g,s,-39.3,3.23,s*15.133,17.7,2.243,'NEW EARTH')
  const decal=at(g,-26.994,3.537,s*15.088)
  box(decal,copper,0,0,0,2.691,6.32,.085).rotation.z=-.732
  for(let i=0;i<48;i++){
   const x=-67+i*.89,y=7.336+.687*Math.sin(i*.08)
   box(g,coal,x,y,s*(10.86+Math.min(1,i/16)*1.584),.915,.626,.27)
   box(g,i%5?amber:gold,x,y-.064,s*(11.014+Math.min(1,i/16)*1.584),.607,.179,.061)
  }
  strip(dark,[[-79,4.41,6.94,.04,.05],[-70,6.76,8.56,.72,1.34],[-61,8.206,8.53,.822,1.811],[-47,8.67,8.22,1.074,2.011],[-33,9.17,8.34,1.21,2.1],[-21,8.71,9.55,.78,2.157],[-9,8.58,9.36,.18,.274]])
  strip(tile,[[-80,4.41,5.94,.047,.051],[-69,7.391,8.12,.84,1.891],[-53,9.23,8.117,1.272,2.125],[-39,10.457,6.53,1.174,2.477],[-29,12.063,5.31,.597,1.55],[-21,11.13,4.517,.51,.88],[-14,10.256,4.26,.11,.12]])
  strip(tile,[[-77,4.717,3.33,.11,.07],[-64,8.81,4.62,.7,1.808],[-55,10.11,4.666,.966,1.865],[-45,11.38,4.56,.58,1.311],[-30,10.18,3.451,.12,.16]])
  for(let j=0;j<32;j++){
   const x=-61+j*1.28
   rib(g,coal,x,-6.827,s*12.286,1.279,.967,1.655)
   box(g,j%7===0?gold:amber,x,-6.82,s*13.136,.963,.207,.087)
  }
 }
}
function engines(g){
 for(const [x,r,w,c,q] of [[21,10.57,27,dark,10.49],[20,11.88,1.73,dark,11.88],[22,11.89,1.37,silver,11.89],[25.36,12.063,5.226,tile,11.98],[26,12.122,1.051,copper,12.122],[28.69,11.67,1.217,silver,11.67],[36,9.82,13.68,dark,9.82],[41.739,10.78,1.3,coal,11.87],[45.23,12.17,5.94,tile,12.28],[46.82,12.361,1.436,copper,12.361],[49.23,11.917,2.14,dark,11.67],[52.318,11.57,4.184,tile,9.86]])lathe(g,c,x,0,0,r,w,q,88)
 for(let x of [20.32,22.639,27.91,29.33,41.05,42.242,48.1,50.125]){
  const r=x<21?12:x>21&&x<28?12.012:x>42?12.17:10.87
  ring(g,rubber,x,0,0,r,.121)
  for(let j=0;j<60;j++){
   const o=at(g,x,0,0);o.rotation.x=j*D/60
   box(o,j%6?coal:amber,0,r+.081,0,.373,.103,.255)
  }
 }
 for(let i=0;i<16;i++){
  const o=at(g,35.285,0,0);o.rotation.x=i*P/8
  bevel(o,dark,0,9.22,0,12.02,1.194,3.507)
  if(i%2===0)bevel(o,tile,0,10.048,0,11.55,.759,3.26,.226)
  else for(let j=-6;j<=6;j++)box(o,j%3?gold:amber,.842*j,9.892,0,.55,.24,1.616)
  link(o,silver,[-6.45,10.276,1.91],[6.334,10.276,1.91],.172)
 }
 lathe(g,dark,64,0,0,4.67,27,2.66)
 for(let s of [-1,1])for(let d of [-1,1]){
  const v=at(g,0,6.61*d,8.22*s)
  skin(v,motorPaint,[[41,-d*2.7,-s*2.49,.05,.05],[47,-d*.62,-s*1.55,4.61,4.28],[55,-d*.75,-s*.73,4.61,4.77],[62,-d*.32,0,3.958,4.02],[68,0,0,4.811,4.89],[75,0,0,5.085,5.147],[82,0,0,4.51,4.44]],.84,0,D,5)
  for(let j=0;j<6;j++)link(v,j%2?gold:silver,[51,-d*2.824,-s*(2.56+.365*j)],[69,-d*3,-s*(1.01+j*.412)],.171)
  for(let i=0;i<13;i++){
   const x=51.47+i*1.493
   bevel(v,coal,x,-d*4.711,0,1.11,2.95,4.78,.213)
   box(v,i%4?silver:amber,x,-d*4.77,s*2.408,.315,.89,.105)
  }
  for(let [x,r,w,m,r2] of [[66.55,4.92,.385,coal,4.935],[76.12,5.357,1.86,copper,5.32],[78.7,5.147,.28,coal,5.111],[81.1,4.912,.699,silver,4.894],[82.847,4.61,2.921,dark,4.57],[84.61,4.282,.76,rubber,4.28]])lathe(v,m,x,0,0,r,w,r2,64)
  for(let i=0;i<32;i++){
   const o=at(v,0,0,0);o.rotation.x=i*P/16
   bevel(o,i%4?silver:coal,83.239,4.512,0,2.217,.345,.629)
   bevel(o,silver,85.118,3.91,0,.426,.745,.517)
   box(o,i%2?cold:hot,85.181,2.61,0,.261,.858,.174)
  }
  for(let i=0;i<9;i++)ring(v,[coal,cold,cold,silver,coal,gold,cold,rubber,cold][i],85.307,0,0,1.29+.386*i,.127)
  lathe(v,cold,85.115,0,0,1.131,.688);glow(v,0x4acdff,85.681,0,0,15,15,.857)
  for(let j=0;j<11;j++){
   const x=53+j*1.66
   const fin=at(g,x,d*8.38,s*2.741)
   fin.rotation.z=d*-.55
   bevel(fin,dark,0,d*2.46,0,.36,5.724,4.588)
   box(fin,silver,0,d*5.357,0,.4,.184,4.672)
   box(fin,gold,0,d*2.793,s*2.319,.261,4.68,.128)
  }
 }
}

function detail53(g){
 // End-on views need a pressure seal on the axial service port.
 for(let i=0;i<7;i++)lathe(g,[silver,dark,rim,coal,silver,rubber,dark][i],77.66+.268*i,0,0,2.91-.337*i,.285)
 for(let j=0;j<24;j++){
  const p=at(g,0,0,0);p.rotation.x=j*P/12
  box(p,j%2?gold:amber,78.134,2.396,0,.318,.246,.186)
  bevel(p,silver,75.11,2.957,0,3.86,.221,.264)
 }
 for(let i=-6;i<=6;i++){
  const z=i*.907,x=-86.54+.021*z*z
  const o=at(g,x,.035,z,-.044*z)
  bevel(o,blackglass,0,0,0,.459,1.513,.976,.104)
  box(o,silver,-.241,0,.424,.049,1.286,.034)
  for(let j of [-1,1])box(o,i%3?amber:hot,-.254,j*.45,0,.056,.112,.611)
 }
 for(let s of [-1,1]){
  for(let i=0;i<15;i++){
   const x=-84.54+i*.89
   const f=at(g,x,0,s*(7.337+6.773*(1-(1-i/15)**2)),-s*Math.atan(.989*(1-i/15)))
   bevel(f,blackglass,0,0,0,1.282,1.54,.473)
   box(f,amber,.024,-.429,.258*s,.572,.139,.053)
  }
  for(let y of [-1,1]){
   const z=7.78*s,x=-82.038
   const f=at(g,x,2.894*y,z,-s*.429)
   bevel(f,rubber,0,0,0,1.77,.373,3.114,.173)
   box(f,hot,-.896,0,0,.115,.073,2.373)
  }
 }

 // Pressure bulkheads terminate the hull at the two recess walls.
 for(let x of [-18.22,12.376])bevel(g,coal,x,0,0,.557,12.55,27.02,.233)
 for(let s of [-1,1]){
  for(let y of [-1,1]){
   const a=at(g,0,6.61*y,8.22*s)
   for(let i=0;i<14;i++){
    const ax=at(a,0,0,0);ax.rotation.x=i*D/14
    for(const [x,r] of [[67.178,4.814],[74.524,5.139],[80.193,4.938]]){
     bevel(ax,coal,x,r,0,.407,.219,.239)
     box(ax,silver,x,r+.117,0,.181,.049,.144)
    }
   }
   const cowl=at(a,0,0,s*4.146)
   bevel(cowl,rubber,57.16,-.619*y,0,16.231,2.03,1.574,.716)
   for(let j of [-1,0,1])link(cowl,j===0?gold:silver,[49.806,-.619*y+.35*j,s*.691],[64.67,-.619*y+.35*j,s*.691],.105)
   for(let j=0;j<16;j++){
    const x=50.22+j*.91
    bevel(cowl,j%5?coal:copper,x,-.619*y,.869*s,.148,1.612,.253).rotation.z=y*.241
    if(j%3===1)box(cowl,amber,x,-.619*y,.998*s,.136,.413,.049)
   }
   for(let k=0;k<3;k++)pipe(a,k?coal:silver,[[52,-y*3.554,s*(2.52+k*.35)],[56,-y*3.873,s*(2.52+k*.35)],[64,-y*3.996,s*(2.52+k*.35)],[68,-y*2.888,s*(2.092+k*.3)]],.163)
   for(let j=0;j<5;j++)ring(a,j%2?silver:coal,72.419+.376*j,0,0,5.158,.079)
   for(let j=0;j<10;j++){
    const o=at(a,0,0,0);o.rotation.x=j*P/5
    bevel(o,dark,70.711,4.995,0,2.122,.267,.734)
    for(let k=0;k<4;k++)box(o,rubber,70.023+k*.466,5.142,0,.206,.041,.622)
   }
  }
  const fin=at(g,0,0,0)
  for(let i=0;i<9;i++){
   const x=54.159+2.34*i
   bevel(fin,silver,x,0,s*6.72,.54,1.184,7.198)
   box(fin,amber,x,0,s*10.33,.234,.323,.103)
  }
  for(let j=0;j<5;j++)link(g,j%2?silver:coal,[50,.12+j*.286,s*4.49],[75,.12+j*.286,s*4.49],.28)
  // Warm habitat strips in the bridge and cool navigation strobes.
  for(let i=0;i<32;i++){
   const x=-67.3+1.41*i, z=14.816-.347*(1-smooth(i,0,12))
   bevel(g,rubber,x,-.26,s*z,1.373,.797,.164)
   for(let j=0;j<3;j++)box(g,(i+j)%4?amber:rim,x-.406+.392*j,-.29,s*(z+.094),.312,.231,.054)
  }
  for(let i=0;i<12;i++){
   const x=-84.344+i*.802, u=1-i/14
   const z=14.123-6.173*u*u
   const m=at(g,x,0,s*z,-s*Math.atan(1.099*u))
   bevel(m,blackglass,0,0,0,1.277,1.02+.107*i,.312,.086)
   box(m,i%4?amber:rim,0,-.218,.162*s,.598,.138,.049)
   box(m,gold,.481,0,.156*s,.052,.894+.064*i,.064)
  }
  for(let x of [-65,-48,-31]){
   const m=at(g,x,-8.614,s*8.759)
   bevel(m,dark,0,0,0,4.829,1.041,2.791)
   for(let i=0;i<9;i++)bevel(m,silver,-1.867+i*.465,-.542,0,.217,.158,2.581)
  }
  const trench=at(g,0,0,0)
  for(let i=0;i<19;i++){
   const x=-58.34+1.662*i
   const o=at(trench,x,9.221+.761*smooth(i,0,16),s*5.158)
   bevel(o,dark,0,0,0,1.676,.382,1.6)
   bevel(o,gold,0,.221,0,1.12,.147,.551)
  }
 }
 for(let i=0;i<31;i++){
  const z=(i-15)*.61,x=-86.11+3.36*(z/10)**2
  const m=at(g,x,0,z,-.069*z)
  bevel(m,blackglass,0,0,0,.544,1.335,.717)
  box(m,i%4===0?amber:gold,-.296,-.28,0,.079,.128,.469)
  box(m,coal,-.28,0,.268,.071,1.132,.059)
 }
 for(let x of [-8,14,31,40]){
  const m=at(g,x,-10.41,0)
  tube(m,coal,0,0,0,5.162,1.761,6.241)
  tube(m,silver,0,-.99,0,4.02,.381,4.62)
  orb(m,blackglass,0,-1.154,0,3.96,2.117,3.96)
  for(let j=0;j<12;j++)box(m,amber,2.141*Math.cos(j*P/6),-1.232,2.141*Math.sin(j*P/6),.252,.121,.252)
 }
}
