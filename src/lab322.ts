import {whiteCore} from './sample54'
import {spectra} from './spectra322'
import * as T from 'three'
import {box,tube,orb,V,glow} from './art'
import {at,bevel,pipe,print,face,black,steel,ice,amber,flatten,lamp,ao} from './atelier'
import {ceramic,alloy,enamel} from './optics322'
import {bottle,vials} from './sample07'
import {microPrep,microscope} from './instruments33'
const P=Math.PI,tau=2*P,edge='#48eaff',white='#edffff',alert='#ff9144'
const glass=new T.MeshPhysicalMaterial({color:0x9ae1ff,metalness:.34,roughness:.12,opacity:.14,transparent:true,depthWrite:false,side:T.DoubleSide})
export function geologyDoor(g,num){
 const live=num===7
 const a=at(g,.46,0,0)
 bevel(a,ceramic,0,1.259,0,.918,2.224,.078,.021)
 for(let k of [-1,1]){
  const p=at(a,0,0,k*.038,k===1?0:P)
  bevel(p,enamel,0,1.231,0,.806,2.034,.042,.019)
  bevel(p,alloy,0,1.236,.019,.749,1.863,.027)
  bevel(p,ceramic,0,1.231,.035,.695,1.804,.022)
  for(let j of [-1,1]){
   box(p,edge,j*.384,1.244,.022,.009,1.507,.006)
   for(let y of [.345,2.129])tube(p,steel,j*.346,y,.034,.027,.012,.027).rotation.x=P/2
  }
  for(let j=-4;j<=4;j++)box(p,enamel,j*.051,.483,.049,.024,.128,.006).rotation.z=-.31
  if(k===1){
   bevel(p,black,0,1.764,.052,.671,.321,.034,.018)
   print(p,'0'+num+'    '+['卢晓茜','夏天明','谭泽友'][num-6],0,1.798,.071,.579,.145,white,'#071929')
   print(p,'E9   /   GEOLOGY   +   04',0,1.676,.072,.56,.057,ice,'#071929')
   box(p,live?alert:edge,0,1.566,.049,.308,.012,.008)
   bevel(p,enamel,.365,1.427,.034,.111,.461,.067,.021)
   bevel(p,black,.365,1.427,.064,.079,.355,.038)
   for(let j of [-1,1])bevel(p,alloy,.366,1.427+.133*j,.086,.069,.039,.068)
   bevel(p,steel,.366,1.427,.119,.047,.305,.048)
  }else{
   for(let j=0;j<4;j++)bevel(p,alloy,0,.853+j*.36,.058,.61,.041,.043)
   print(p,'GEOLOGY   /   07',0,1.736,.049,.533,.099,ice,'#102837')
  }
 }
}
function archive(parent,x,z,s,t){
 const p=at(parent,x,0,z,s*P/2)
 bevel(p,enamel,0,1.5,0,1.184,2.944,.777,.061)
 for(const i of [-1,1]){
  bevel(p,ceramic,.514*i,1.526,.42,.146,2.678,.192,.033)
  box(p,edge,.514*i,1.618,.519,.017,1.913,.008)
 }
 bevel(p,black,0,1.412,.324,.967,1.931,.249)
 for(let j=0;j<3;j++){
  const c=at(p,0,.645+j*.581,.563)
  bevel(c,steel,0,0,-.011,.916,.052,.348)
  for(let i=-2;i<=2;i++){
   let v=at(c,.169*i,0,.01)
   tube(v,glass,0,.252,0,.129,.423,.129)
   for(const k of [.062,.454]){
    tube(v,alloy,0,k,0,.142,.072,.142)
    tube(v,i===1&&t===1?alert:edge,0,k+.022,0,.145,.009,.145)
   }
   const seed=t*23+j*17+i*3,k=Math.abs(seed%4)
   const shard=new T.IcosahedronGeometry(1,k%2)
   const attr=shard.attributes.position
   for(let a=0;a<attr.count;a++){
    const q=new V().fromBufferAttribute(attr,a)
    q.multiplyScalar(.84+.16*Math.sin(8*q.x+5*q.y+3*q.z+seed))
    attr.setXYZ(a,q.x,q.y,q.z)
   }
   shard.computeVertexNormals()
   const sample=box(v,[0x3f7385,0xb3613b,0x9caeca,0x41726a][k],0,.243,0,.042,.093+.04*Math.sin(seed),.049,shard)
   sample.rotation.set(.196*Math.sin(seed),seed,.089*Math.cos(seed))
   if(k===2)for(let n=0;n<4;n++)orb(v,0x9bf9ff,.027*Math.sin(n*3),.164+n*.044,.029*Math.cos(n*3),.024,.018,.029)
   for(let n=0;n<4;n++)box(v,ice,.04,.298+n*.02,.049,n===2?.018:.009,.003,.003)
   tube(v,white,0,.036,0,.136,.014,.136)
  }
  box(c,edge,0,.507,-.025,.777,.013,.053)
 }
 face(p,glass,0,1.503,.727,.91,1.816)
 for(let j=0;j<5;j++)box(p,black,0,.211+.054*j,.408,.675,.034,.041)
 bevel(p,ceramic,0,2.571,.415,.903,.279,.127)
 print(p,'COLD  /  B–0'+t,0,2.567,.483,.74,.13,ice,'#092133')
}
function prep(parent){
 const p=at(parent,22.25,0,5.68,-P/2)
 bevel(p,enamel,0,.486,0,5.692,.956,1.018,.054)
 bevel(p,ceramic,0,.992,0,5.793,.081,1.109,.028)
 for(let j=-3;j<=3;j++){
  const x=j*.8
  bevel(p,alloy,x,.545,.517,.755,.761,.063,.022)
  for(let y of [.319,.546,.773]){
   bevel(p,ceramic,x,y,.55,.711,.211,.041)
   box(p,steel,x,y+.057,.578,.316,.016,.022)
  }
 }
 microscope(p,-1.975,.133);vials(p,1.94);vials(p,-2.52)
 for(let i=0;i<8;i++)bottle(p,1.7+i%4*.206,-.301+.211*Math.floor(i/4),i)
 const g=at(p,0,1.027,-.064)
 for(const j of [-1,1]){
  bevel(g,enamel,j*1.379,.735,0,.129,1.469,.986)
  bevel(g,alloy,j*1.374,.762,.476,.162,1.499,.115)
  box(g,edge,j*1.374,.719,.543,.028,1.086,.008)
  for(let r of [.228,.284])tube(g,steel,j*.965,.083,0,r,.127,r)
  tube(g,glass,j*.965,.352,0,.264,.475,.264)
  for(let i=0;i<5;i++)orb(g,alloy,j*.965+.052*Math.cos(i*2),.177+.07*i,.042*Math.sin(i*2),.103,.103,.103)
  pipe(g,black,[[j*.969,.57,0],[j*1.128,.771,-.129],[j*1.117,1.122,-.159],[j*.666,1.354,-.198]],.029)
  tube(g,steel,j*.965,.59,0,.289,.069,.289)
  tube(g,edge,j*.965,.564,0,.291,.009,.291)
 }
 bevel(g,ceramic,0,1.455,0,2.984,.284,1.085,.039)
 box(g,white,0,1.31,.123,2.532,.02,.372)
 bevel(g,enamel,0,1.458,.537,2.366,.187,.026)
 print(g,'02    /    无菌制样    +    MICRO CORES',0,1.457,.554,2.194,.136,ice,'#081e32')
 face(g,glass,0,.682,.466,2.543,1.29)
 for(let j=0;j<8;j++){
  const a=at(g,.37*Math.sin(j*P/4),0,.318*Math.cos(j*P/4))
  tube(a,steel,0,.138,0,.156,.275,.156)
  tube(a,edge,0,.246,0,.16,.023,.16)
  tube(a,glass,0,.35,0,.116,.18,.116)
 }
 for(let x of [-.425,.425])tube(g,alloy,x,.815,-.297,.061,1.081,.061)
 microPrep(g)
 const arm=at(g,0,1.18,-.011)
 bevel(arm,alloy,0,0,-.012,.997,.135,.739)
 for(const s of [-1,1])tube(arm,black,s*.178,-.156,0,.067,.277,.067)
 for(let j=0;j<6;j++)tube(arm,j===3?edge:j%2?enamel:ceramic,0,-.113-.053*j,0,.267-.024*j,.056,.267-.024*j)
 tube(arm,steel,0,-.507,0,.024,.228,.024)
 pipe(arm,black,[[.034,-.315,0],[.275,-.309,0],[.321,-.146,0],[.306,0,0]],.02)
 lamp(p,0x6ee8fe,0,2.179,.16,2.34,2.56)
}
function emitter(p){
 const g=at(p,17.55,0,6.95)
 ao(g,0,.004,0,3.67,3.67)
 for(let [y,w,h,m] of [[.056,2.291,.112,enamel],[.125,2.15,.034,edge],[.23,2.078,.182,alloy],[.371,1.893,.221,black],[.49,1.972,.016,white],[.548,2.091,.091,ceramic],[.669,2.306,.177,enamel],[.756,2.312,.024,edge],[.796,2.32,.056,ceramic],[.831,2.174,.031,black],[.855,1.325,.019,edge],[.869,1.249,.021,enamel]] as any)tube(g,m,0,y,0,w,h,w)
 for(let j=0;j<48;j++){
  const a=at(g,0,0,0,tau*j/48)
  box(a,j%6?alloy:edge,0,.849,.945,.018,.011,j%6?.133:.241)
  box(a,j%4?alloy:ice,0,.674,1.146,.089,.049,.015)
  if(j%4===0)tube(a,white,0,.887,.533,.063,.015,.063)
 }
 for(let j=0;j<3;j++)box(g,edge,0,.886,0,1,1,1,new T.TorusGeometry(.19+j*.125,.006,5,48)).rotation.x=P/2
 glow(g,0x4fdcff,0,.932,0,2.312,.533,.677)
 lamp(g,0x44bfff,0,1.477,0,4.32,3.8)
}

function hologram(scene,rock){
 const g=at(scene,17.55,8,6.95)
 const core=at(g,0,1.813,0)
 const holo=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
  uniforms:{level:{value:0}},
  vertexShader:`varying vec3 N,V,p;void main(){p=position;N=normalize(normalMatrix*normal);vec4 v=modelViewMatrix*vec4(position,1.);V=-v.xyz;gl_Position=projectionMatrix*v;}`,
  fragmentShader:`varying vec3 N,V,p;uniform float level;void main(){
   float rim=pow(1.-abs(dot(normalize(N),normalize(V))),2.);
   float band=1.-smoothstep(.0,.136,abs(p.y-level));
   float scan=.5+.5*sin(94.*p.y);
   float alph=.026+.33*rim+.46*band+.062*scan;
   gl_FragColor=vec4(.06+.45*band,.59+rim*.25,1.,alph);
  }`})
 box(core,holo,0,0,0,.303,.249,.303,rock)
 const lines=new T.LineBasicMaterial({color:0x51e7ff,transparent:true,opacity:.245,blending:T.AdditiveBlending,depthWrite:false})
 const edges=new T.LineSegments(new T.EdgesGeometry(rock,12),lines)
 edges.scale.set(.303,.249,.303);core.add(edges)
 const worm=whiteCore(core)
 worm.scale.set(.303,.249,.303)
 const contours=new T.LineBasicMaterial({color:0xa4dcff,transparent:true,opacity:.24,blending:T.AdditiveBlending,depthWrite:false})
 const v=rock.attributes.position,pts=[]
 for(let k=-8;k<=8;k++){
  const y=k*.328
  for(let i=0;i<v.count;i+=3)for(let j=0;j<3;j++){
   const a=i+j,b=i+(j+1)%3
   if((v.getY(a)>y)===(v.getY(b)>y))continue
   const q=new V().fromBufferAttribute(v,a).lerp(new V().fromBufferAttribute(v,b),(y-v.getY(a))/(v.getY(b)-v.getY(a)))
   pts.push(q.multiply(new V(.303,.249,.303)))
  }
 }
 core.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(pts),contours))
 const raster=at(core,0,0,0)
 for(const s of [-1,1]){
  const frame=at(raster,s*.613,0,0)
  box(frame,ice,0,0,0,.006,1.633,.006)
  for(let j=-15;j<=15;j++)box(frame,j%5?ice:alert,s*.013,j*.052,0,j%5?.03:.083,.005,.006)
 }
 flatten(raster)
 const plane=new T.MeshBasicMaterial({color:0x4ce0ff,transparent:true,opacity:.14,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide})
 const scan=box(core,plane,0,0,0,1,1,1,new T.CircleGeometry(.545,64))
 scan.rotation.x=-P/2
 const fan=at(g,0,.871,0)
 const ray=new T.MeshBasicMaterial({color:0x46baff,transparent:true,opacity:.149,blending:T.AdditiveBlending,depthWrite:false})
 for(let i=0;i<32;i++){
  const a=at(fan,0,0,0,tau*i/32)
  pipe(a,ray,[[0,0,.523],[0,.341,.344],[0,.667,.232]],.002)
 }
 flatten(fan)
 const ring=at(g,0,1.542,0)
 for(let j=0;j<3;j++)box(ring,ice,0,0,0,1,1,1,new T.TorusGeometry(.691,.005,6,32,1.898)).rotation.set(P/2,0,tau*j/3)
 const ribbon=at(g,0,2.802,0,P)
 print(ribbon,'07  /  断层重建     +     6.3 mm',0,0,0,1.535,.142,ice,'#092634')
 return (t,zoom,screen=false)=>{
  g.visible=!screen
  ribbon.visible=zoom===0
  core.rotation.y=.41*t
  const y=2.891*Math.sin(t*1.23)
  holo.uniforms.level.value=y;ring.position.y=1.813+.249*y
  ring.rotation.y=-.46*t
  fan.rotation.y=.2*t
  scan.position.y=.249*y
  scan.scale.setScalar(Math.sqrt(Math.max(.01,1-y*y/9)))
  raster.rotation.y=-core.rotation.y
  contours.opacity=.12+.17*zoom
 }
}
export function annexe(scene,rock){
 const p=at(scene,0,8,0)
 const floor=new T.MeshStandardMaterial({color:0x425f73,roughness:.32,metalness:.46})
 box(p,black,17.55,-.069,5.45,11.1,.116,8.3)
 box(p,enamel,17.55,3.24,5.45,11.1,.144,8.3)
 for(let i=-5;i<=5;i++)for(let j=0;j<8;j++){
  let x=17.55+i*11.1/11,z=1.3+(j+.5)*8.3/8
  bevel(p,floor,x,-.036,z,.999,.071,1.026,.007)
  box(p,alloy,x,3.157,z,.985,.052,1.017)
  if(j%2===0)for(let k of [-1,1])box(p,black,x+.423*k,.001,z+.447,.036,.004,.021)
 }
 function wall(x,z,r,w,n){
  const a=at(p,x,0,z,r)
  box(a,enamel,0,1.478,0,w,3.53,.137)
  for(let j=0;j<n;j++){
   const q=at(a,(j+.5-n/2)*w/n,0,.075)
   bevel(q,ceramic,0,1.569,0,w/n-.029,2.799,.083)
   for(let y of [.327,2.744]){
    bevel(q,enamel,0,y,.05,w/n*.81,.213,.026)
    for(let i=-4;i<=4;i++)box(q,alloy,i*.065,y,.071,.026,.133,.014).rotation.z=.37
   }
   box(q,alloy,0,1.529,.045,w/n*.76,1.881,.021)
   box(q,enamel,0,1.528,.063,w/n*.633,1.732,.026)
   box(q,edge,0,1.571,.079,.029,1.444,.009)
  }
  for(let y of [.142,2.967]){
   bevel(a,alloy,0,y,.115,w,.179,.223)
   box(a,ice,0,y,.23,w,.022,.014)
  }
 }
 wall(17.55,9.6,P,11.1,10)
 for(const s of [-1,1]){
  wall(17.55+s*5.55,5.45,-P/2*s,8.3,8)
  wall(17.55+s*4.3,1.3,0,2.5,2)
  const tr=at(p,17.55+s*3.502,0,5.42)
  for(const k of [-1,1]){
   box(tr,black,k*.653,.002,0,.092,.006,7.484)
   box(tr,edge,k*.653,.006,0,.017,.005,7.441)
   tube(tr,steel,k*.418,3.011,0,.111,7.681,.111).rotation.x=P/2
  }
  for(let j=-2;j<=2;j++){
   const a=at(tr,0,3.015,j*1.538)
   bevel(a,enamel,0,0,0,.694,.186,1.464)
   for(const k of [-1,1])box(a,white,k*.179,-.097,0,.126,.016,1.283)
   box(a,edge,0,-.097,0,.021,.016,1.283)
   if(!(j%2))lamp(a,0xb9edff,0,-.338,0,3.181,4.42)
  }
  const gate=at(p,17.55+s*2.856,0,1.324)
  bevel(gate,enamel,0,1.516,0,.363,3.029,.424,.041)
  for(const k of [-1,1]){
   box(gate,ceramic,0,1.533,k*.207,.263,2.421,.054)
   box(gate,edge,0,1.474,k*.236,.047,1.97,.011)
  }
  bevel(gate,ceramic,-s*.202,2.747,0,.308,1.054,.431).rotation.z=s*.704
 }
 const arch=at(p,17.55,2.859,1.336,P)
 bevel(arch,enamel,0,0,0,5.58,.476,.426,.063)
 for(const s of [-1,1]){
  const q=at(arch,0,0,.217*s,s===1?0:P)
  print(q,s===1?'04   /   样本分析中心    +    RESEARCH':'04   /   观察廊    +    CRYO   07',0,0,0,3.327,.224,ice,'#081c2e')
  for(let k of [-1,1])box(q,edge,2*k,0,0,.525,.036,.012)
 }
 // Free-standing workstation with utilities on its rear spine.
 const rear=at(p,17.55,0,4.389)
 bevel(rear,enamel,0,1.716,-.102,5.478,1.956,.167,.061)
 for(const s of [-1,1]){
  bevel(rear,alloy,s*2.48,1.432,-.024,.222,2.845,.253)
  box(rear,white,s*2.48,1.62,.11,.019,1.911,.014)
  for(let j=0;j<6;j++)box(rear,black,s*1.978,1.377+.074*j,.002,.56,.037,.025)
  tube(rear,steel,s*1.13,2.893,-.129,.167,.632,.167)
 }
 bevel(rear,ceramic,0,.461,0,5.599,.913,.097)
 print(rear,'07     /     陨冰层析    +    TOMOGRAPHY',0,2.319,.011,3.668,.259,white,'#102639')
 for(let i=-14;i<=14;i++){
  let h=.153+Math.sin(i)*.092+Math.exp(-.038*i*i)*.46
  box(rear,Math.abs(i)<3?alert:edge,.093*i,1.251+h*.5,.014,.053,h,.021)
 }
 for(let i=0;i<5;i++)archive(p,12.605,2.875+i*1.299,1,i+1)
 prep(p);emitter(p);const panel=spectra(p)
 for(let j=0;j<3;j++){
  const a=at(p,17.55,3.044,6.95)
  box(a,j===1?edge:steel,0,0,0,1,1,1,new T.TorusGeometry(1.146+j*.102,j===1?.026:.057,7,80)).rotation.x=P/2
 }
 for(const i of [-1,1]){
  const arrow=at(p,17.55+i*2.371,.073,3.456,P)
  bevel(arrow,enamel,0,.557,0,.692,.242,.051)
  print(arrow,i===1?'‹   全息台':'全息台   ›',0,.558,.029,.611,.14,ice,'#10283c')
  const decal=at(p,17.55+i*3.53,.014,5.331,-P/2)
  print(decal,i===1?'02   /   无菌制样':'01   /   低温样本库',0,0,0,1.866,.226,ice).rotation.x=-P/2
 }
 ao(p,17.55,0,3.939,7.959,2.146)
 ao(p,22.07,0,5.711,2.664,8.357)
 ao(p,12.68,0,5.679,2.812,8.831)
 flatten(p)
 const holo=hologram(scene,rock)
 return (t,zoom,screen,ready)=>{panel(ready);holo(t,zoom,screen||!ready)}
}
