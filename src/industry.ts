import * as T from 'three'
import {V,box,tube,orb,group,batch,glow,texture,label} from './art'
import {finish,random} from './materials'
import {crates} from './layout'

// Indexed, rounded fillets keep specular edges on heavy castings.
const castings=new Map()
function casting(g,m,x,y,z,w,h,d,b=.033){
 b=Math.min(b,w*.26,h*.26,d*.26)
 let key=[w,h,d,b].join('/')
 if(!castings.has(key)){
  let geometry=new T.BoxGeometry(w,h,d,5,5,5)
  let pos=geometry.attributes.position,n=geometry.attributes.normal
  for(let i=0;i<pos.count;i++){
   let p=new V().fromBufferAttribute(pos,i),rough=new V()
   for(let [k,L] of [['x',w],['y',h],['z',d]]){
    const side=Math.sign(p[k]),step=Math.round(2.5-5*Math.abs(p[k])/L)
    rough[k]=side*Math.max(0,1-step*.5)
    p[k]=side*(L/2-b)
   }
   rough.normalize();p.addScaledVector(rough,b)
   pos.setXYZ(i,p.x,p.y,p.z);n.setXYZ(i,rough.x,rough.y,rough.z)
  }
  castings.set(key,geometry)
 }
 return box(g,m,x,y,z,1,1,1,castings.get(key))
}
function strut(g,m,a,b,w,d=w){
 const from=new V(...a),to=new V(...b),o=box(g,m,0,0,0,w,d,from.distanceTo(to))
 o.position.lerpVectors(from,to,.5)
 // Both endpoints are in parent space, including nested rotated hull sections.
 o.quaternion.setFromRotationMatrix(new T.Matrix4().lookAt(to,from,o.up))
 return o
}
function pipe(g,m,points,r){
 return box(g,m,0,0,0,1,1,1,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new V(...p))),24,r,7))
}
function decal(g,map,x,y,z,w,h,angle=0){
 const m=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,side:T.DoubleSide})
 let o=box(g,m,x,y,z,w,h,1,new T.PlaneGeometry)
 o.rotation.y=angle;return o
}
const caution=texture(512,64,c=>{
 c.fillStyle='#f1b43a';c.fillRect(0,0,512,64)
 c.fillStyle='#14171b';c.transform(1,0,-.58,1,0,0)
 for(let x=0;x<600;x+=64)c.fillRect(x,0,32,64)
 for(let j=0;j<3500;j++)c.clearRect(random()*605,random()*64,random()*3,random()*1.8)
})
function manifest(id){
 return texture(512,256,c=>{
  c.fillStyle='#121b23';c.fillRect(0,0,512,256)
  c.fillStyle='#eee8d5';c.font='bold 90px Arial';c.fillText('FR '+(317+id*13),14,91)
  c.fillStyle='#f7b23c';c.fillRect(375,20,117,75)
  c.fillStyle='#121b23';c.font='bold 47px Arial';c.fillText('↑ ↑',402,72)
  c.fillStyle='#cfdbde';c.font='bold 23px monospace'
  c.fillText('ORBITAL FREIGHT     22G1 / A',17,132)
  c.fillText('GROSS  24 000 KG    VOL  33.2',17,164)
  for(let x=17;x<491;x+=3+random()*6)c.fillRect(x,187,2+random()*3,49)
 })
}
const alloy=finish(0xb4b8b8),gun=finish(0x46515c),rubber=0x111921,amber=finish(0xe89026,'paint'),safety='#ffac42',cyan='#60eaff'
const painted=[0xae492c,0x53777e,0xdfcaa5,0x526275,0xcb802c,0x7d4134].map(c=>finish(c,'paint'))
export function container(g,x,y,z,w,h,d,i){
 const m=painted[i%6],top=y+h
 casting(g,m,x,y+h/2,z,w-.16,h-.13,d-.16,.088)
 const ribs=Math.floor(w/.37)
 for(let j=1;j<ribs;j++){
  let a=x-w/2+j*w/ribs
  box(g,m,a,top-.03,z,.126,.092,d-.26)
  for(let s of [-1,1])casting(g,m,a,y+h*.5,z+s*(d/2-.065),.148,h-.49,.125,.033)
 }
 const id=manifest(i)
 for(let s of [-1,1]){
  const face=z+s*d*.5,end=x+s*w*.5
  for(let v of [y+.12,top-.12]){
   casting(g,m,x,v,face,w-.08,.195,.174)
   box(g,gun,end,v,z,.17,.19,d)
   for(let f of [-1,1]){
    casting(g,gun,x+f*(w/2-.066),v,face,.249,.232,.202)
    box(g,rubber,x+f*(w/2-.07),v,face+s*.103,.114,.08,.02)
   }
  }
  for(let f of [-1,1]){
   let a=z+f*d*.235
   casting(g,gun,end,y+h*.5,face,.19,h-.24,.183)
   casting(g,m,end,y+h*.5,a,.102,h-.47,d*.45)
   for(let j=1;j<6;j++)box(g,m,end+s*.063,y+.2+j*(h-.4)/6,a,.067,.102,d*.412)
   for(let j of [-1,1]){
    const b=a+j*d*.145
    tube(g,alloy,end+s*.129,y+h*.5,b,.05,h-.28,.05)
    for(let yy of [.22,.51,.78])box(g,gun,end+s*.13,y+h*yy,b,.11,.09,.1)
    box(g,alloy,end+s*.18,y+h*.39,b-j*.125,.057,.043,.28)
   }
  }
  decal(g,id,x+s*(w/2-.84),top-.67,face+s*.083,1.19,.595,s===1?0:Math.PI)
  decal(g,caution,x-s*(w/2-.97),y+.132,face+s*.092,1.25,.125,s===1?0:Math.PI)
 }
}
function pad(g,x,z,w,d){
 const map=texture(128,128,c=>{
  c.filter='blur(5px)';c.fillStyle='#000d';c.fillRect(9,9,110,110)
 })
 decal(g,map,x,.026,z,w+.81,d+.81).rotation.x=-Math.PI/2
}
function volume(g,x,z,h,r,c){
 const m=new T.ShaderMaterial({
  transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,
  uniforms:{tint:{value:new T.Color(c)}},
  vertexShader:`varying vec2 v;varying float edge;void main(){
   v=uv;vec4 q=modelViewMatrix*vec4(position,1.);
   edge=abs(dot(normalize(normalMatrix*normal),normalize(q.xyz)));
   gl_Position=projectionMatrix*q;}`,
  fragmentShader:`varying vec2 v;varying float edge;uniform vec3 tint;void main(){
   float a=pow(v.y,1.8)*smoothstep(.0,.52,edge);
   gl_FragColor=vec4(tint,a*.091);}`
 })
 box(g,m,x,h/2,z,1,1,1,new T.CylinderGeometry(.42,r,h,28,1,true))
 glow(g,c,x,h-.1,z,4.1,2.5,.53)
}
export function freight(deck,lamp){
 const track=45.3
 const g=group(deck),trolley=group(deck),lift=group(deck)
 const cosmetics=group(g),levels=[]
 crates.forEach(([x,z,w,d,h],i)=>{
  const near=group(g),far=group(g),m=painted[i%6]
  container(near,x,0,z,w,h,d,i);batch(near)
  box(far,m,x,h/2,z,w,h,d)
  for(let s of [-1,1])for(let a of [-1,1]){
   box(far,gun,x+s*w/2,h/2,z+a*d/2,.18,h,.18)
   box(far,gun,x+s*w/2,h/2,z+a*d*.3,.11,h,.07)
  }
  batch(far);levels.push({near,far,x,z})
  pad(cosmetics,x,z,w,d)
  for(let s of [-1,1]){
   for(let f of [-1,1]){
    box(g,amber,x+s*(w*.5+.15),.02,z+f*(d*.5-.26),.08,.03,.87)
    box(g,amber,x+s*(w*.5-.26),.02,z+f*(d*.5+.15),.87,.03,.08)
   }
  }
 })
 // Parallel travelling rails with open lattice crossbeam, cable chain and sliding trolley.
 for(let s of [-1,1]){
  const z=track+s*1.39
  for(let y of [7.58,8.55]){
   casting(g,amber,19,y,z,29,.245,.27)
   box(g,rubber,19,y+.13,z,29,.052,.16)
  }
  for(let i=0;i<22;i++){
   let x=4.55+i*1.31
   strut(g,amber,[x,i%2?7.62:8.51,z],[x+1.31,i%2?8.51:7.62,z],.126,.131)
   if(i%2===0){
    box(g,gun,x,8.06,z,.14,1.2,.36)
    box(g,safety,x,7.48,z,.115,.075,.26)
    box(g,gun,x,8.71,track,.23,.14,3.36)
   }
  }
  for(let j=0;j<5;j++)decal(cosmetics,caution,7.6+j*5.7,7.58,z+.14*s,4.9,.16,s>0?0:Math.PI)
  for(let x of [4.7,33.3]){
   box(g,gun,x,8.72,z,.55,2.48,.68)
   box(g,amber,x,7.6,z,.96,.6,.82)
  }
  for(let i=0;i<4;i++){
   const x=(i-1.5)*.94
   tube(trolley,rubber,x,7.78,s*1.4,.5,.39,.5).rotation.x=Math.PI/2
   tube(trolley,alloy,x,7.78,s*1.6,.29,.06,.29).rotation.x=Math.PI/2
  }
  casting(trolley,amber,0,7.39,s*1.09,4.84,.71,.47)
  box(trolley,safety,0,7.29,s*1.34,3.8,.047,.025)
  tube(trolley,gun,0,7.95,s*.55,.84,3.7,.84).rotation.z=Math.PI/2
  for(let j=-8;j<=8;j++)tube(trolley,alloy,j*.18,7.95,s*.55,.865,.063,.865).rotation.z=Math.PI/2
  for(let f of [-1,1]){
   box(lift,gun,f*2.08,2.13,s*1.19,.43,.41,.46)
   box(lift,safety,f*2.08,2.18,s*1.43,.24,.08,.03)
  }
 }
 container(lift,0,0,0,5,1.94,2.61,4)
 casting(lift,amber,0,2.12,0,4.56,.2,2.49)
 const wires=[]
 for(let x of [-2.08,2.08])for(let z of [-1.19,1.19])for(let k of [-1,1])
  wires.push(tube(deck,gun,x+k*.076,6,track+z,.062,.8,.062))
 const zone=texture(1024,512,c=>{
  c.fillStyle='#edc47a';c.font='900 243px Arial';c.fillText('03',8,252)
  c.font='bold 108px Arial';c.fillText('FREIGHT',331,180)
  c.font='bold 57px monospace';c.fillText('LIFT  /  24T',344,253)
  c.fillRect(19,294,981,7);c.font='bold 68px Microsoft YaHei';c.fillText('货运舱　　危险作业区',23,413)
  for(let i=0;i<32000;i++)c.clearRect(random()*1024,random()*512,random()*5,1.7)
 })
 decal(cosmetics,zone,4.55,5.95,40,9,4.5,Math.PI/2)
 for(let x of [8,19,30]){
  for(let z of [32,49]){
   casting(g,gun,x,9.26,z,2.17,.65,1.1)
   box(g,'#ffebbb',x,8.89,z,1.84,.13,.76)
   volume(cosmetics,x,z,8.89,3.1,0xffcc80)
   lamp(x,6,z,0xffbe71,95)
  }
  for(let s of [-1,1]){
   const z=40+s*12.53
   box(g,gun,x,4.86,z,.74,9.76,.81)
   for(let i=0;i<8;i++)box(g,amber,x,1.05*i+.91,z-s*.38,.88,.18,.28)
   strut(g,steelGrey,[x,6.4,z],[x,9.57,z-s*3],.35,.43)
  }
 }
 for(let z of [28.3,51.64])for(let i=0;i<4;i++)
  tube(g,i===1?amber:gun,19,6.38+i*.44,z,.31,29,.31).rotation.z=Math.PI/2
 for(let j=0;j<6;j++)pipe(g,j===3?amber:rubber,[[4.6,8.9,30+j*.13],[12,7.12+j*.24,30.4+j*.15],[23,8.72,30+j*.15],[33.6,8,30+j*.2]],.049)
 // Door-side control cabinets, position beacons and recessed loading bays.
 for(let z of [33,47]){
  box(g,rubber,4.34,2.5,z,.26,5,5)
  for(let i=0;i<17;i++)box(g,gun,4.52,.26+i*.26,z,.12,.22,4.62)
  box(g,'#ffd494',4.6,4.93,z,.16,.1,3.8)
  for(let s of [-1,1])casting(g,amber,4.56,2.5,z+s*2.5,.39,5,.3)
 }
 batch(g);batch(trolley);batch(lift)
 return (t,k,active,v,quality)=>{
  if(active)for(const l of levels){
   const d=Math.hypot(l.x-v.x,l.z-v.z)
   l.near.visible=d<[13,20,27][quality]+(l.near.visible?2:0)
   l.far.visible=!l.near.visible
  }
  cosmetics.visible=Math.hypot(v.x-19,v.z-40)<[17,23,30][quality]
  let u=Math.max(0,(k-.41)/.59),ease=u*u*(3-2*u),y=3.18+1.39*T.MathUtils.smoothstep(k,0,.48),x=19-4*ease
  lift.position.set(x,y,track);trolley.position.set(x,0,track)
  for(let o of wires){
   o.userData.offset??=o.position.x
   o.position.x=x+o.userData.offset
   o.position.y=(y+2.2+7.39)/2;o.scale.y=7.39-y-2.2
  }
  for(let obj of [g,lift,trolley,...wires])obj.visible=active
 }
}
const steelGrey=finish(0x617584)
export {casting,pipe,strut,volume,decal,caution}
