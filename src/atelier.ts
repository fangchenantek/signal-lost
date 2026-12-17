import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {box,tube,orb,group,texture,sky,glow,V,mat} from './art'
import {finish,reflections} from './materials'
import {machine} from './terminal'
import {aurelia} from './aurelia'
import {envelope,fittings} from './tubes'
import data from './rain.json'
const pi=Math.PI
export function at(p,x,y,z,r=0){let g=group(p);g.position.set(x,y,z);g.rotation.y=r;return g}
const geo=new Map
export function bevel(p,m,x,y,z,w,h,d,r=.018){
 const k=[w,h,d,r].join()
 if(!geo.has(k))geo.set(k,new RoundedBoxGeometry(w,h,d,1,r))
 return box(p,m,x,y,z,1,1,1,geo.get(k))
}
export function flatten(p){
 let bins=new Map()
 p.updateWorldMatrix(true,true)
 const inv=p.matrixWorld.clone().invert()
 p.traverse(o=>{
  if(!o.isMesh||o.isSprite||o.isInstancedMesh||o.userData.keep)return
  let key=o.material.uuid+'-'+Object.keys(o.geometry.attributes).sort().join()+Boolean(o.geometry.index)
  if(!bins.has(key))bins.set(key,[])
  bins.get(key).push(o)
 })
 for(let a of bins.values())if(a.length>1){
  let mesh=new T.Mesh(mergeGeometries(a.map(o=>o.geometry.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld)))),a[0].material)
  p.add(mesh);a.forEach(o=>o.removeFromParent())
 }
}
export const face=(p,m,x,y,z,w,h,r=0)=>{
 let o=box(p,m,x,y,z,w,h,1,new T.PlaneGeometry);o.rotation.y=r;return o
}
export function print(p,msg,x,y,z,w,h,c='#ffe3b1',bg='',r=0){
 const a=texture(768,Math.max(48,Math.round(768*h/w)),(g,W,H)=>{
 if(bg){g.fillStyle=bg;g.fillRect(0,0,W,H)}
 g.textAlign='center';g.textBaseline='middle';g.fillStyle=c
 g.font='600 '+Math.floor(H*.68)+'px "Microsoft YaHei",sans-serif'
 g.fillText(msg,W*.5,H*.51,W*.94)
 })
 return face(p,new T.MeshBasicMaterial({map:a,transparent:true,depthWrite:false}),x,y,z,w,h,r)
}
export function pipe(p,m,points,r=.01){
 let path=new T.CatmullRomCurve3(points.map(a=>new V(...a)))
 return box(p,m,0,0,0,1,1,1,new T.TubeGeometry(path,Math.max(8,points.length*4),r,9))
}
export function lamp(p,c,x,y,z,intensity,d){
 let l=new T.PointLight(c,intensity,d,1.68);l.position.set(x,y,z);p.add(l);return l
}
let seed=137
export const rand=()=>((seed=Math.imul(1664525,seed)+1013904223)>>>0)/4294967296
export const steel=finish(0x697681),brass=finish(0xc39962),black=finish(0x242932),cream=finish(0xded9c7,'paint'),dark=0x10151f,amber='#ffcf8e',ice='#9deaff'
const shade=texture(128,128,c=>{
 let g=c.createRadialGradient(64,64,2,64,64,64)
 g.addColorStop(0,'#000000ee');g.addColorStop(.5,'#00000084');g.addColorStop(1,'#00000000');c.fillStyle=g;c.fillRect(0,0,128,128)
})
const shadow=new T.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false})
export function ao(p,x,y,z,w,d){face(p,shadow,x,y+.003,z,w,d).rotation.x=-pi/2}
function surface(c,grain=0){
 let map=texture(768,512,(g,w,h)=>{
 g.fillStyle=c;g.fillRect(0,0,w,h)
 for(let i=0;i<(grain?3400:52000);i++){
  let x=rand()*w,y=rand()*h
  g.fillStyle=g.strokeStyle=i%3?'#150b081c':'#ffefda26'
  if(!grain){g.fillRect(x,y,1+rand()*2,1+rand());continue}
  g.lineWidth=rand()*2;g.beginPath()
  for(let j=0;j<36;j++)g.lineTo(x-140+j*9,y+1.6*Math.sin(.152*j+x*.05)+.47*Math.cos(.91*j+y))
  g.stroke()
 }
 })
 return new T.MeshStandardMaterial({map,roughness:grain?.37:.62,bumpMap:map,bumpScale:grain?.004:.002})
}
export const oak=surface('#774329',1),leather=surface('#683823'),fabric=surface('#263139')
export function lighting(s){
 reflections(s);s.environmentIntensity=.45
 let sk=sky(s)
 s.add(new T.HemisphereLight(0xffe9dc,0x8794a9,.65))
 let sun=new T.DirectionalLight(0xb5dcff,1.32);sun.position.set(3,4,-9);s.add(sun)
 const dust=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(Array.from({length:900},(_,i)=>rand()*(i%3===1?3:7)-(i%3===1?0:3.5)),3)),new T.PointsMaterial({size:.006,color:0xffdfbd,opacity:.34,transparent:true,depthWrite:false}))
 s.add(dust)
 const key=new T.SpotLight(0xffd7a0,25,10,1.11,.67,1.96)
 key.position.set(-.42,3.04,.11);key.target.position.set(.6,.46,-1.62)
 key.castShadow=true;key.shadow.mapSize.set(1536,1536)
 key.shadow.camera.near=.35;key.shadow.normalBias=.004;key.shadow.bias=-.00018
 key.shadow.autoUpdate=false;key.shadow.needsUpdate=true
 s.add(key,key.target)
 return (t,cam)=>{sk.position.copy(cam.position);sk.material.uniforms.orbitTime.value=t*.11;dust.rotation.y=t*.023}
}
export function lampstand(p,x,y,z){
 let g=at(p,x,y,z)
 tube(g,black,0,.017,0,.235,.034,.235)
 tube(g,brass,0,.031,0,.18,.016,.18)
 pipe(g,brass,[[0,.03,0],[0,.41,0],[0,.52,.05],[0,.54,.16],[0,.51,.2]],.012)
 box(g,0x21473e,0,.47,.2,1,1,1,new T.CylinderGeometry(.07,.147,.108,30))
 tube(g,amber,0,.414,.2,.284,.003,.284)
 tube(g,brass,0,.417,.2,.296,.005,.296)
 glow(g,0xffaa55,0,.4,.2,.72,.37,.38)
}
export function led(p,x,y,z,w,col=amber){
 box(p,black,x,y,z,w+.048,.054,.035);box(p,col,x,y,z+.021,w,.019,.006)
 glow(p,col,x,y,z+.025,w*1.32,.29,.25)
}
export function cola(g,x,y,z){
 let a=at(g,x,y,z)
 tube(a,steel,0,.069,0,.067,.138,.067)
 tube(a,0xb51d1c,0,.069,0,.071,.125,.071)
 for(let h of [.003,.135])tube(a,cream,0,h,0,.069,.004,.069)
 tube(a,steel,0,.138,0,.06,.002,.06)
 bevel(a,cream,0,.14,0,.013,.002,.024)
 print(a,'Cola',0,.074,.036,.052,.026,'#fff').rotation.z=.29
 for(let i=0;i<55;i++){let r=rand()*pi*2;orb(a,steel,.035*Math.cos(r),.01+rand()*.11,.035*Math.sin(r),.002,.003,.002)}
 flatten(a);return a
}
export function packet(g,x,y,z){
 let p=at(g,x,y,z)
 bevel(p,cream,0,.013,0,.065,.026,.096,.003)
 box(p,0x9e2920,0,.013,.029,.0653,.0265,.036)
 print(p,'ORBIT',0,.0267,-.01,.054,.019,'#262233').rotation.x=-pi/2
 return p
}
export function bookcase(g,x,y,z,w,count=14){
 box(g,oak,x,y,z,w,.043,.35)
 let l=x-w/2+.039
 for(let i=0;i<count;i++){
  let t=.022+rand()*.048,h=.185+rand()*.123
  if(l+t>x+w/2-.015)break
  let p=at(g,l+t/2,y+.024,z+rand()*.024)
  bevel(p,[0x7b3822,0x194145,0x253544,0xb79873,0x48332a][Math.floor(rand()*5)],0,h/2,0,t,h,.21,.003)
  for(let dy of [.03,h-.04,h-.052])box(p,brass,0,dy,.106,t*.93,.006,.003)
  l+=t+.003
 }
}
export async function rain(p){
 const [mats,geos,items,b64]=data as any
 const raw=atob(b64),u=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)u[i]=raw.charCodeAt(i)
 const buf=await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 function attr([start,n,type]){let A=type===5126?Float32Array:type===5123?Uint16Array:Uint32Array;return new T.BufferAttribute(new A(buf,start,n),type===5126?3:1)}
 let mats2={},room={value:.82},by={},meshes=[]
 let stock=geos.map(ps=>ps.map(([name,v,n,i])=>{
  let g=new T.BufferGeometry().setAttribute('position',attr(v)).setIndex(attr(i))
  if(n)g.setAttribute('normal',attr(n));else g.computeVertexNormals()
  let [c,m,r]=mats[name]
  let material=mats2[name]??=name==='wood'?oak:name==='glass'?envelope(room):new T.MeshStandardMaterial({color:'#'+c,metalness:m,roughness:r})
  return [g,material]
 }))
 let deck=at(p,0,0,0)
 for(let [i,t,q,s,id] of items)for(let [g,m] of stock[i]){
  let o=new T.Mesh(g,m)
  if(t)o.position.fromArray(t);if(s)o.scale.fromArray(s);if(q)o.quaternion.fromArray(q)
  o.name=id;o.userData.base=m;(by[id]??=[]).push(o);meshes.push(o);deck.add(o)
 }
 deck.position.y=.136

 if(mats2.getter){mats2.getter.metalness=1;mats2.getter.roughness=.095}
 return fittings(deck,room,meshes,by,{0:mats2.brass,1:mats2.ceramic,4:mats2.copper,27:mats2.glass},flatten)
}
// Share the moving subassemblies across frames. Only rebuild instance transforms while typing.
function linkage(p){
 const drawers=new Map()
 p.traverse(o=>{
  if(!o.isMesh||!o.visible)return
  const k=o.geometry.uuid+o.material.uuid
  if(!drawers.has(k))drawers.set(k,[])
  drawers.get(k).push(o)
 })
 let bundles=[]
 for(let a of drawers.values())if(a.length>2){
  let m=new T.InstancedMesh(a[0].geometry,a[0].material,a.length)
  m.frustumCulled=false
  a.forEach(o=>o.visible=false)
  p.add(m);bundles.push([m,a])
 }
 return ()=>{
  p.updateWorldMatrix(true,true)
  let inv=p.matrixWorld.clone().invert(),tmp=new T.Matrix4()
  for(let [m,a] of bundles){
   a.forEach((o,i)=>m.setMatrixAt(i,tmp.multiplyMatrices(inv,o.matrixWorld)))
   m.instanceMatrix.needsUpdate=true
  }
 }
}
export function antiques(p){
 const xt=machine(p),tw=aurelia()
 p.add(tw.root);tw.root.position.set(-.132,.81,-3.057);tw.root.scale.setScalar(.064)
 let links=linkage(tw.root),prev=-1
 let gram=at(p,-4.06,.815,-.91,pi/2);gram.scale.setScalar(1.38)
 let optics=null
 const loaded=rain(gram).then(f=>optics=f)
 let glowLight=lamp(p,0xff772a,-3.94,1.13,-.94,0,1.6)
 function type(t,time,done,poem,power){
  xt.update(t,time,done)
  if(prev!==poem){tw.write(poem);links();prev=poem}
  optics?.tick(power);glowLight.intensity=power*.175
 }
 function show(r,s,c,inspect){
  if(optics)optics.show(r,s,c,inspect)
  else r.render(s,c)
 }
 return {type,show,status:xt.status,loaded}
}
