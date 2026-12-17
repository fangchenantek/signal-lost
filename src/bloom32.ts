import * as T from 'three'
import {at,bevel,black,steel,brass,pipe,print,flatten,lamp} from './atelier'
import {orb,tube,glow,box} from './art'
import {reef,valve,tendril,polyp} from './morphology'
import {tissue} from './tissue'
import {garden,drift} from './abyss'
import {secretion} from './roots'

// Juvenile colonies follow the same return duct as the pale filaments.
// Origin is the axis of the optical turntable, floor y=0.
export function bloom(g,f){
 const {cos,sin,PI}=Math
 const fixed=at(g,0,0,0),gel=secretion(),crowns=[]
 let seed=3127
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const husk=tissue(0x301a26),vein=tissue(0x943242,'bone'),pale=tissue(0xccc5a6,'bone')
 const bud=new T.MeshPhysicalMaterial({color:0xf58e42,emissive:0xe4370a,roughness:.19,clearcoat:.9})
 const sap=new T.MeshPhysicalMaterial({color:0x92b842,emissive:0x3d6918,clearcoat:1,roughness:.11,transparent:true,opacity:.83})
 // A bent coupling and its service riser, going down the aft bulkhead.
 const x=-.967,z=-4.684
 pipe(f,steel,[[-.19,7.74,-3.46],[-.19,7.74,-3.98],[x,7.74,z],[x,7.18,z],[x,6.69,z]],.262)
 tube(f,steel,x,3.414,z,.544,6.743,.544)
 for(const y of [.31,.47,1.74,1.88,3.238,4.414,5.901,6.756]){
  tube(f,black,x,y,z,.656,.114,.656)
  tube(f,brass,x,y+.032,z,.675,.025,.675)
  bevel(f,black,x,y,-5.054,.632,.105,.52)
 }
 const panel=at(f,x,1.356,-4.42)
 bevel(panel,steel,0,0,0,.962,1.191,.232,.062)
 bevel(panel,black,0,0,.097,.846,1.082,.132)
 for(let j=-5;j<=5;j++)box(panel,steel,0,j*.083,.166,.704,.035,.094).rotation.x=-.47
 print(panel,'R-07   /   RETURN',0,.483,.17,.692,.092,'#ffc579','#182030')
 for(let j=0;j<10;j++){
  let a=2.4*j,path=[]
  for(let i=0;i<32;i++){
   let t=i/31,w=a+t*14,r=.27+.023*sin(t*38+j)
   path.push([x+r*sin(w),7.36-5.53*t,z+r*cos(w)])
  }
  tendril(fixed,j%3?vein:pale,path,.017+rand()*.033,.157,59,6,.08)
 }
 // Reuse the ship's fan shells, soft tentacles and calcified feeding polyps.
 function cluster(px,py,pz,r,adult){
  const mat=at(fixed,px,py,pz)
  mat.scale.setScalar(r)
  const base=at(mat,0,0,-.139)
  reef(base,.823)
  for(let j=0;j<21;j++){
   let a=j*2.4,d=.11+.51*rand(),k=.07+.126*rand(),u=d*cos(a),v=.76*d*sin(a)
   box(mat,j%3?husk:vein,u,v,.143,k*1.26,k*1.91,k*1.7,valve).rotation.z=a
   if(j%3===0)orb(mat,bud,u,v,.161+.41*k,k*.69,k*.87,k*.74)
  }
  for(let j=0;j<24;j++){
   const a=j*2.4,m=.78+.53*rand(),path=[]
   for(let k=0;k<7;k++){
    const t=k/6,b=a+.132*sin(k*1.71+j)
    const dx=m*cos(b)*t,dy=.75*m*sin(b)*t
    path.push([dx,dy,.169*(1-t)+.014+.029*sin(j*5+k)])
   }
   tendril(mat,j%3?vein:husk,path,.037+.044*rand(),.041,17,6,.074)
   const b=path[3]
   tendril(mat,j%4?husk:pale,[b,[b[0]*1.48-.08,b[1]*1.6,.081],[b[0]*1.85-.21,b[1]*1.83,.01]],.024,.024)
  }
  for(let i=0;i<(adult?6:3);i++){
   const a=i*2.4,d=i===0?.08:.46+.12*rand(),s=r*(i===0?.572:.167+.152*rand())
   const o=garden(g,px+r*d*cos(a),py+.74*r*d*sin(a),pz+.148*r,s,adult?i!==3:i===1)
   o.rotation.set(-d*sin(a),d*cos(a)-.36,i)
   crowns.push({o,s,adult})
  }
  const o=polyp(g,.246*r);o.position.set(px-.362*r,py-.204*r,pz+.157*r)
  o.rotation.y=-.594
  glow(g,adult?0xff4c22:0x54ddff,px,py,pz+.32*r,1.24*r,.953*r,.18)
 }
 cluster(.258,7.382,-2.565,.314,false)
 cluster(-.667,7.229,-2.574,.129,false)
 cluster(-.808,1.093,-4.226,.754,true)
 cluster(-1.6,.406,-4.765,.482,true)
 cluster(-.069,.233,-4.679,.227,true)
 for(let j=0;j<18;j++){
  const d=(rand()-.52)*1.24,dx=-.78+d
  tendril(fixed,j%3?vein:husk,[[-.8,1.16,-4.124],[dx,.858,-4.17],[dx+.069,.634,-4.389],[dx,.072,-4.464],[dx+.05+rand()*.19,-.002,-4.12+rand()*.78]],.027+rand()*.047,.082,23,7,.11)
 }
 // Pool and droplet impact. Ripples propagate from the actual fall point.
 const foot=at(fixed,-.955,.011,-4.34)
 foot.rotation.x=-PI/2
 foot.scale.set(.62,.509,.358)
 reef(foot,1.13)
 for(let j=0;j<27;j++){
  const x=-.82+.52*sin(4*j),z=-4.26+.176*cos(j*3)
  tendril(fixed,j%5?vein:pale,[[-.955+(x+.955)*.47,.026,-4.43],[x+.042,.088,z],[x+.083*sin(j),.044,z+.219],[x+.234*sin(j*3.232),.008,z+.447+rand()*.337]],.012+rand()*.016,.07,13,6,.11)
 }
 const wet=at(fixed,-.79,0,-3.93)
 for(let j=0;j<67;j++){
  const a=j*2.4,d=rand(),w=j<12?.241+rand()*.243:.009+.066*rand()
  let u=d*cos(a)*(j<12?.68:1.29),v=d*sin(a)*(j<12?.32:.715)
  orb(wet,gel,u,.005,v,w,.005+.057*w,w*.73).rotation.y=a
 }
 orb(wet,gel,-.037,.004,-.023,1.145,.041,.747)
 for(let j=0;j<27;j++){
  const b=rand()**2*.032+.006
  orb(wet,sap,rand()*.72-.36,.023,rand()*.39-.21,b,.64*b,b*.98)
 }
 const drips=[]
 for(let j=0;j<3;j++){
  let xx=-.903+.166*j,yy=.753+.071*sin(j*4),zz=-3.938+.071*sin(j)
  tendril(fixed,sap,[[xx,1.107,-4.16],[xx,.919,-4.029],[xx,yy,zz]],.031,.36)
  const drop=orb(g,sap,xx,yy,zz,.015,.03,.015)
  const wave=new T.Mesh(new T.RingGeometry(.78,1,48),new T.MeshBasicMaterial({color:0xb9fd86,transparent:true,depthWrite:false}))
  wave.position.set(xx,.035,zz);wave.rotation.x=-PI/2;g.add(wave)
  drips.push({drop,wave,yy})
 }
 flatten(fixed)
 lamp(g,0xabff5f,-.761,.243,-3.856,.29,1.023)
 const warm=lamp(g,0xff6b37,-1.21,1.408,-3.42,1.2,2.49)
 glow(g,0x99fd45,-.785,.09,-3.88,1.78,.29,.24)
 return (time,locked,scan)=>{
  drift(time)
  let pulse=sin(time*2.3)
  gel.emissiveIntensity=.68+.12*sin(time*1.44)
  bud.emissiveIntensity=.67+.29*pulse
  warm.intensity=.85+.178*pulse
  crowns.forEach(({o,s,adult},i)=>{
   const fold=scan?Math.exp(-5*(scan-(adult?12.67:9.9))**2):0
   o.scale.z=s*(.96+.069*sin(time*2.3+i)-.62*fold)
   o.rotation.z=i+.093*sin(time+i)
  })
  drips.forEach(({drop,wave,yy},i)=>{
   const phase=((scan>11.21?scan-11.21:time)/(1.29+i*.354)+i*.327)%1
   const t=T.MathUtils.smoothstep(phase,0,.28),v=Math.max(0,(phase-.28)/.276)
   drop.visible=v<1;drop.position.y=yy-(yy-.029)*v*v;drop.scale.set(.032*t,.041*t+.069*v,.032*t)
   wave.visible=v>=1;wave.scale.setScalar(.015+.12*(v-1));wave.material.opacity=.58*Math.max(0,1-(phase-.556)/.444)
  })
 }
}


