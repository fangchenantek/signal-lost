import * as T from 'three'
import {at,bevel,pipe,print,flatten,black,steel,ice} from './atelier'
import {box,orb,tube,V} from './art'
const pi=Math.PI,tau=pi*2
export const ceramic=new T.MeshStandardMaterial({color:0xc4d6dd,metalness:.29,roughness:.27})
export const alloy=new T.MeshStandardMaterial({color:0x789db9,metalness:.68,roughness:.29})
export const enamel=new T.MeshStandardMaterial({color:0x213b53,metalness:.43,roughness:.33})
const boot=0x0c151e,cyan='#39ebff',warm='#ffa74a',signal=0xd56324
const chrome=new T.MeshStandardMaterial({color:0xb6c9d2,metalness:.81,roughness:.19})
const prism=new T.MeshStandardMaterial({color:0x163362,roughness:.11,metalness:.71,emissive:0x042542})
const fastener=new T.CylinderGeometry(.5,.5,1,6)
function bolt(g,x,y,z,d=.029){
 box(g,boot,x,y,z,d,.008,d,fastener)
 box(g,chrome,x,y+.002,z,d*.67,.009,d*.67,fastener)
}
// Turned sections use a clockwise meridian from the outside skirt to the bore.
function turn(g,m,path,arc=tau,n=120){
 return box(g,m,0,0,0,1,1,1,new T.LatheGeometry(path.map(([x,y])=>new T.Vector2(x,y)),n,-arc/2,arc))
}
function spoke(g,num,make){
 const template=at(g,0,0,0)
 make(template)
 flatten(template)
 for(let i=1;i<num;i++){
  let s=template.clone();s.rotation.y=tau*i/num;g.add(s)
 }
}
export function cryostat(g){
 // Three coaxial vacuum seals, optical encoder and segmented service race.
 tube(g,boot,0,.155,0,5.29,.297,5.29)
 tube(g,enamel,0,.358,0,3.95,.178,3.95)
 turn(g,alloy,[[2.75,.012],[2.737,.07],[2.682,.099],[2.682,.119],[2.624,.131],[2.624,.28],[2.59,.32],[2.56,.32],[2.54,.282],[2.48,.28]])
 turn(g,ceramic,[[2.666,.13],[2.666,.184],[2.632,.211],[2.62,.211]])
 turn(g,cyan,[[2.682,.103],[2.682,.116],[2.635,.134]])
 turn(g,chrome,[[2.496,.287],[2.49,.34],[2.468,.351],[2.442,.34],[2.438,.29]])
 turn(g,alloy,[[2.079,.27],[2.079,.344],[2.038,.401],[1.979,.401],[1.945,.49],[1.885,.49],[1.846,.462],[1.72,.449]])
 turn(g,ice,[[2.065,.364],[2.052,.385],[2.04,.401]])
 turn(g,cyan,[[1.868,.457],[1.811,.468],[1.715,.468],[1.256,.45]])
 tube(g,prism,0,.452,0,3.39,.013,3.39)
 for(const r of [1.19,1.35,1.47,1.595])turn(g,ice,[[r,.458],[r-.008,.461]])
 spoke(g,16,a=>{
  const b=at(a,0,0,0)
  turn(b,ceramic,[[2.56,.279],[2.559,.318],[2.54,.338],[2.504,.338],[2.5,.279]],.374,12)
  turn(b,enamel,[[2.438,.296],[2.431,.347],[2.409,.365],[2.17,.365],[2.121,.341],[2.119,.296]],.383,12)
  turn(b,alloy,[[2.406,.364],[2.384,.383],[2.303,.383],[2.297,.364]],.353,12)
  turn(b,cyan,[[2.374,.383],[2.357,.384]],.26,9)
  for(let s of [-1,1]){
   let tab=at(b,0,0,0,s*.161)
   bolt(tab,0,.383,2.344,.041);bolt(tab,0,.339,2.519)
   for(let j=1;j<=4;j++)box(tab,black,-s*.043*j,.366,2.202,.021,.004,.11).rotation.y=s*.33
  }
  for(let i=-5;i<=5;i++){
   const f=at(a,0,0,0,i*pi/96)
   box(f,i===0?warm:steel,0,.006,2.852,.018,.009,i===0?.206:i%2?.065:.118)
   box(f,i%3===0?cyan:boot,0,.309,2.604,.017,.051,.012).rotation.x=-.61
  }
 })
 // A pair of inclined hydraulic struts carries each thermocouple clamp.
 spoke(g,8,a=>{
  const k=at(a,0,.394,1.935)
  turn(a,black,[[2.25,.344],[2.23,.418],[2.202,.431],[2.082,.431],[2.008,.392]],.163,7)
  const yoke=at(k,0,.208,-.047);yoke.rotation.x=-.54
  bevel(yoke,enamel,0,0,0,.256,.52,.149,.032)
  bevel(yoke,alloy,0,.122,.053,.201,.313,.085,.026)
  bevel(yoke,black,0,.109,.1,.133,.216,.018,.009)
  for(let j=-3;j<=3;j++)box(yoke,j===2?cyan:steel,0,.12+.024*j,.113,.099,.01,.009)
  for(const s of [-1,1]){
   const jack=at(k,.113*s,.179,.078);jack.rotation.x=-.844
   tube(jack,chrome,0,.03,0,.058,.448,.058)
   tube(jack,black,0,-.059,0,.086,.281,.086)
   for(const y of [-.163,.051])tube(jack,alloy,0,y,0,.096,.042,.096)
   pipe(k,s<0?signal:boot,[[s*.207,.009,.206],[s*.223,.119,.171],[s*.185,.257,.023],[s*.159,.376,-.158]],.018)
   tube(k,alloy,s*.207,.02,.206,.065,.076,.065)
  }
  const clamp=at(k,0,.414,-.189);clamp.rotation.x=-.21
  bevel(clamp,ceramic,0,0,0,.36,.166,.232,.041)
  bevel(clamp,enamel,0,.005,.105,.307,.103,.041,.018)
  for(const s of [-1,1])tube(clamp,chrome,.123*s,0,.124,.047,.034,.047).rotation.x=pi/2
  box(clamp,cyan,0,.008,.128,.149,.017,.009)
  for(let j=-2;j<=2;j++)box(clamp,black,j*.038,.084,0,.023,.004,.112)
 })
}
// Coated coaxial optics. Positive local Z points into the specimen.
function objective(p,x,y,z,r,lit,main=false){
 const b=at(p,x,y,z)
 b.scale.setScalar(r);b.rotation.x=pi/2
 for(let [m,l,h,d] of [[black,.14,.32,2.08],[alloy,.317,.156,2.16],[boot,.526,.27,1.94],[lit,.644,.045,1.959],[black,.76,.187,1.909],[chrome,.866,.076,1.86],[boot,.927,.051,1.74]] as any)tube(b,m,0,l,0,d,h,d)
 turn(b,lit,[[.783,.951],[.747,.958],[.704,.957]],tau,40)
 orb(b,prism,0,.954,0,1.376,.271,1.376)
 orb(b,boot,0,1.073,0,.697,.049,.697)
 orb(b,lit,0,1.1,0,.355,.039,.355)
 orb(b,'#ecffff',-.291,1.077,.205,.213,.056,.102)
 if(main)for(let j=0;j<40;j++){
  const t=at(b,0,0,0,j*tau/40)
  box(t,j%5?steel:ceramic,0,.501,.971,.036,j%5?.081:.159,.029)
  if(j%5===0)bolt(t,0,.953,.814,.072)
 }
}


// The festoon has a fixed pay-out and a sliding bend. Only position/normal
// buffers change. The array of ferrules stays with the moving connector.
function festoon(parent,x,z,r,m){
 const N=64,M=7,geo=new T.BufferGeometry()
 const pos=new T.BufferAttribute(new Float32Array((N+1)*M*3),3).setUsage(T.DynamicDrawUsage)
 const norm=pos.clone(),idx=[]
 for(let k=0;k<N*M;k++){
  const n=k%M===M-1?k-M+1:k+1
  idx.push(k,n,n+M,k,n+M,k+M)
 }
 geo.setIndex(idx);geo.setAttribute('position',pos);geo.setAttribute('normal',norm)
 const mesh=box(parent,m,0,0,0,1,1,1,geo)
 geo.boundingSphere=new T.Sphere(new V(x,3.5,z),3.5)
 const R=.135,L=4.98+R*pi
 const cs=Array.from({length:M},(_,i)=>[Math.cos(i*tau/M),Math.sin(i*tau/M)])
 return h=>{
  const drop=(4.98+5.846-h)/2
  for(let i=0;i<=N;i++){
   const d=i*L/N-drop,a=T.MathUtils.clamp(d/R,0,pi),sa=Math.sin(a),ca=Math.cos(a)
   const y=5.846-drop-R*sa-Math.min(0,d)+Math.max(0,d-R*pi)
   for(let j=0;j<M;j++){
    const [c,s]=cs[j],ny=-sa*s,nz=ca*s
    pos.setXYZ(i*M+j,x+c*r,y+r*ny,z+R*ca+r*nz)
    norm.setXYZ(i*M+j,c,ny,nz)
   }
  }
  pos.needsUpdate=norm.needsUpdate=true
 }
}
export function head(cradle,sled){
 const frame=at(cradle,0,0,0)
 bevel(frame,enamel,0,1.019,0,.536,.167,.238,.042)
 bevel(frame,ceramic,0,1.025,.107,.412,.103,.048)
 for(let i=-4;i<=4;i++)box(frame,i===0?cyan:boot,.038*i,1.025,.134,.021,.051,.007)
 const hoses=[]
 for(let j=0;j<3;j++){
  const x=.195+j*.051
  hoses.push(festoon(cradle,x,.449,j===1?.013:.021,[boot,signal,black][j]))
  for(let k of [0,1]){
   let f=at(k?frame:sled,x,k?5.868:.145,k?.584:.314)
   for(let y of [-.03,.016,.039])tube(f,y<0?alloy:boot,0,y,0,.049,.026,.049)
  }
 }
 bevel(frame,alloy,.219,5.976,.391,.275,.221,.55)
 for(const s of [-1,1]){
  tube(frame,steel,s*.237,3.49,.071,.049,5.06,.049)
  for(let j=0;j<5;j++){
   const l=1.245+j*1.093
   tube(frame,alloy,s*.237,l,.071,.069,.186,.069)
   tube(frame,ice,s*.237,l+.043,.071,.071,.019,.071)
  }
 }
 flatten(frame)
 const b=at(sled,0,0,0,pi)
 // Chamfered pressure core, optical bench, two encoder shoes and a finned heat exchanger.
 const outline=new T.Shape()
 ;[[-.216,-.433],[-.338,-.292],[-.338,.28],[-.223,.403],[.213,.403],[.327,.289],[.327,-.302],[.209,-.433]].forEach(([x,y],i)=>i?outline.lineTo(x,y):outline.moveTo(x,y))
 outline.closePath()
 box(b,enamel,0,0,-.173,1,1,1,new T.ExtrudeGeometry(outline,{depth:.33,bevelSize:.021,bevelThickness:.019,bevelSegments:2}))
 bevel(b,black,0,0,.169,.551,.774,.047,.021)
 bevel(b,steel,0,0,-.196,.508,.723,.081,.029)
 bevel(b,boot,0,.013,-.241,.424,.548,.04)
 for(let j=-6;j<=6;j++)bevel(b,j%3?alloy:chrome,0,.036*j,-.274,.401,.012,.065,.004)
 bevel(b,enamel,-.193,.218,-.279,.282,.137,.16)
 const readout=at(sled,0,-.216,.307)
 bevel(readout,enamel,0,0,0,.422,.124,.051)
 print(readout,'O S A   /   07',-.04,0,.028,.239,.069,ice,'#081620')
 for(let j=0;j<3;j++)box(readout,j?cyan:warm,.103+j*.027,0,.031,.012,.051,.005)
 for(const s of [-1,1]){
  const k=at(b,.33*s,0,0,s*pi/2)
  bevel(k,ceramic,0,0,.023,.338,.567,.073,.031)
  bevel(k,enamel,0,0,.057,.273,.465,.032)
  for(let i=-4;i<=4;i++)box(k,i===3?cyan:boot,0,.04*i,.073,.162,.019,.006).rotation.z=-.29*s
  print(k,'A '+(s<0?'2':'1')+'  /  07',0,-.197,.076,.195,.04,ice,'#071828')
  for(let j of [-1,1]){
   tube(b,alloy,s*.164,j*.428,0,.159,.186,.159)
   for(let l of [-1,1])tube(b,l===1?chrome:boot,s*.164,j*.428+l*.059,0,.177,.032,.177)
   bevel(b,ceramic,s*.238,j*.297,.093,.16,.204,.224,.04).rotation.z=s*j*.446
   objective(b,s*.234,j*.291,.207,.056,j===1?cyan:warm)
   for(let a of [-1,1])tube(k,chrome,.12*a,j*.247,.06,.023,.013,.023).rotation.x=pi/2
  }
  pipe(b,boot,[[.28*s,.229,-.092],[.389*s,.399,-.124],[.338*s,.52,-.021],[.183*s,.552,.132],[.114*s,.384,.151]],.026)
  pipe(b,s===1?signal:alloy,[[.241*s,-.183,-.198],[.38*s,-.337,-.203],[.344*s,-.448,.07],[.151*s,-.476,.104],[.091*s,-.32,.148]],.016)
  for(let j of [-1,1])tube(b,chrome,.11*s,j*.413,.14,.064,.065,.064)
  for(let j=-1;j<=1;j++)objective(b,.238*s,j*.096,.192,.032,j===0?warm:ice)
 }
 objective(b,0,0,.187,.184,cyan,true)
 for(let s of [-1,1]){
  bevel(b,alloy,0,s*.301,.202,.313,.127,.049,.02)
  bevel(b,boot,0,s*.301,.228,.279,.094,.014)
 }
 for(let i=-2;i<=2;i++)objective(b,i*.049,.303,.233,.019,i===0?warm:cyan)
 for(let j=-6;j<=6;j++)box(b,j%3?ice:cyan,j*.018,-.301,.237,.011,.043,.009)
 flatten(sled)
 return y=>{for(const drive of hoses)drive(y+.12)}
}
export function scanPose(a,scan){
 let y=3.22+1.624*Math.sin(a*2+.537)
 if(scan>0&&scan<4.8)y-=1.69*Math.sin(Math.PI*scan/4.8)**2
 return {y,theta:a-1.168}
}
