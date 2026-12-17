import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
export function computer(screen){
const scene=new T.Group()
const cream=0xd4c8ab,ink=0x242124,metal=0x474342
function put(parent,o,x,y,z){
 parent.add(o);o.position.set(x,y,z);return o
}
const group=(x,y,z,parent=scene)=>put(parent,new T.Group(),x,y,z)
function mesh(p,g,m,x,y,z){
 const o=put(p,new T.Mesh(g,m.isMaterial?m:new T.MeshStandardMaterial({color:m})),x,y,z)
 o.castShadow=o.receiveShadow=true;return o
}
function box(p,x,y,z,w,h,d,m,r=0){
 return mesh(p,r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),m,x,y,z)
}
function cyl(p,x,y,z,r,h,m,b=r){
 return mesh(p,new T.CylinderGeometry(r,b,h,48),m,x,y,z)
}
function tex(w,h,fn){
 const a=document.createElement('canvas');a.width=w;a.height=h;fn(a.getContext('2d'))
 const t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t
}
function label(p,x,y,z,w,h,text,bg='#ede0c1',fg='#222',flat=false){
 const map=tex(512,256,c=>{
  c.fillStyle=bg;c.fillRect(0,0,512,256)
  const rows=text.split('|')
  c.textAlign='center';c.textBaseline='middle';c.fillStyle=fg
  c.font=`bold ${Math.min(185/rows.length,850/h*w/Math.max(...rows.map(s=>s.length)))}px Georgia,serif`
  rows.forEach((s,i)=>c.fillText(s,256,128+(i-(rows.length-1)/2)*215/rows.length,470))
 })
 const o=mesh(p,new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map}),x,y,z)
 o.castShadow=false;if(flat)o.rotation.x=-Math.PI/2;return o
}
const pc=group(0,0,-19)
const enamel=new T.MeshStandardMaterial({color:cream,roughness:.66,metalness:.13})
const steel=new T.MeshStandardMaterial({color:0xbab5a9,metalness:.76,roughness:.38})
function screw(p,x,y,z){
 cyl(p,x,y,z,.19,.09,steel).rotation.x=Math.PI/2
 for(const angle of [0,Math.PI/2])box(p,x,y,z+.05,.27,.045,.02,ink).rotation.z=angle
}
for(const x of [-21,21])for(const z of [-17,17])cyl(pc,x,.35,z,1.25,.7,ink)
box(pc,0,7.9,0,49,14.6,41,enamel,.55)
box(pc,0,7.8,20.46,48.6,13.65,.25,metal,.12)
for(const side of [-1,1]){
 box(pc,24.5*side,2,0,.03,.09,39,metal)
 for(let i=0;i<26;i++)box(pc,24.5*side,10,-17+i*.55,.04,6,.25,metal)
}
box(pc,0,7.7,20.6,48,13,.9,0xb8ab90,.35)
for(const x of [-23,23])for(const y of [2,13.3])screw(pc,x,y,21.07)
box(pc,-11.1,7.5,21.06,22.5,10,.08,metal)
for(let i=0;i<44;i++)box(pc,-22+i*.51,7.5,21.2,.32,10,.31,enamel,.075)
function badge(p,x,y,z){
 box(p,x,y,z,5,3,.25,steel,.12)
 const map=tex(500,300,c=>{
  c.fillStyle='#252526';c.fillRect(0,0,500,300)
  c.textAlign='center';c.fillStyle='#eee9db';c.font='900 194px Georgia'
  c.fillText('IBM',250,185,430)
  c.fillStyle='#252526'
  for(let i=1;i<8;i++)c.fillRect(0,45+i*18,500,6)
  c.fillStyle='#eee9db';c.font='bold 34px Arial'
  c.fillText(y===10?'Personal Computer XT':'Monochrome Display',250,255,460)
 })
 mesh(p,new T.PlaneGeometry(4.76,2.76),new T.MeshStandardMaterial({map}),x,y,z+.14)
}
badge(pc,-18,10,21.35)
const drive=group(9,8,2.3);drive.name='drive'
box(drive,0,0,0,16,9.8,1.4,ink,.38)
box(drive,0,1,.73,14,.58,.3,0x060505)
for(const y of [.54,1.46])box(drive,0,y,.77,14.3,.24,.23,metal,.08)
for(const x of [-7.4,7.4])screw(drive,x,-4,.72)
cyl(drive,4,1,.93,.66,.42,steel).rotation.x=Math.PI/2
label(drive,-4.5,-2,.72,1.3,.85,'A:','#242124','#efeada')
const latch=box(drive,4,1,1.2,3.7,.77,.7,metal,.15)
const led=box(drive,-6,-2,.8,1,.45,.3,new T.MeshBasicMaterial({color:0x501811}))
box(pc,20,8,21.3,5,10,.7,ink,.15)
for(let i=0;i<14;i++)box(pc,20,4+i*.6,21.7,4,.2,.2,metal)
const power=box(scene,22,12,3,1.7,2.6,1.2,0xab2710,.2);power.name='power'
box(pc,0,16,1,32,1.7,27,metal,.6)
box(pc,0,30,1,36,27,33,enamel,1.2)
box(pc,0,30,16.55,35.94,26.86,.24,metal,.12)
for(const side of [-1,1]){
 for(let i=0;i<19;i++)box(pc,18*side,37,-12+i*.74,.04,8,.34,metal)
 for(const y of [18,42])screw(pc,side*16,y,19.03)
}
box(pc,0,30,17.5,35.8,26.6,3,0xc9bca2,.9)
box(pc,0,31,19,31,21.8,2,metal,1)
box(pc,0,31,20,29,20,.9,0x101513,.44).name='screen'
const glass=new T.PlaneGeometry(26.8,18,36,24)
const pos=glass.attributes.position
for(let i=0;i<pos.count;i++)pos.setZ(i,.65-.002*pos.getX(i)**2-.003*pos.getY(i)**2)
mesh(pc,glass,screen,0,31,20.48).name='screen'
badge(pc,-14,19,19.15)
box(pc,12.5,18.8,19.04,6.3,2.5,.26,ink,.13)
for(const x of [11,14]){
 cyl(pc,x,18.8,19.4,.86,1,metal).rotation.x=Math.PI/2
 cyl(pc,x,18.8,19.91,.68,.05,ink).rotation.x=Math.PI/2
 box(pc,x,19.25,19.95,.09,.37,.04,cream)
}
for(let i=0;i<42;i++)box(pc,-14+i*.68,43.52,0,.32,.05,13,metal)
const kb=group(0,2,21);kb.rotation.x=.09
box(kb,0,-.66,0,46.9,.8,16.95,metal,.35)
box(kb,0,.38,0,47,1.36,17,enamel,.5)
box(kb,0,1,0,45,.3,14,metal,.35)
const keys={}
function row(s,x,z,width,units=[],pad=false){
 const a=s.split(' '),step=width/a.reduce((n,k,i)=>n+(units[i]||1),0)
 a.forEach((k,i)=>{
  const span=step*(units[i]||1),tall=pad&&k==='+'
  const p=group(x+span/2,1.85,z+(tall?1.325:0),kb),dark=k.length>1&&k!=='Space'
  x+=span
  const w=span-.1,d=tall?5.14:2.51
  const g=new RoundedBoxGeometry(w,1.48,d,4,.23),v=g.attributes.position
  // Tapered skirts and cylindrical finger wells.
  for(let j=0;j<v.count;j++){
   const t=(v.getY(j)+.74)/1.48,u=2*v.getX(j)/w
   v.setXYZ(j,v.getX(j)*(1-.4*t/w),v.getY(j)+.14*u*u*t,v.getZ(j)*(1-.45*t/d))
  }
  g.computeVertexNormals()
  mesh(p,g,dark?0x998f81:cream,0,0,0)
  p.rotation.x=-z*.023
  const legends={'7':'7|Home','8':'8|↑','9':'9|PgUp','4':'4|←','6':'6|→','1':'1|End','2':'2|↓','3':'3|PgDn','0':'0  Ins','.':'Del'}
  if(k!=='Space'){
   const top=.74+.14*(1-.46/w)**2
   const l=label(p,0,top+.012,0,Math.min(1.6,w-.77),1.37,pad?legends[k]||k:k,'transparent','#231e1a',true)
   l.material.alphaTest=.35
  }
  p.name='key:'+k;keys[k]=p
 })
}
const rows=['Esc 1 2 3 4 5 6 7 8 9 0 - = Back','Tab Q W E R T Y U I O P [ ]','Ctrl A S D F G H J K L ; \' ` Enter','Shift \\ Z X C V B N M , . / Shift *','Alt Space Caps']
rows.forEach((s,i)=>{
 const z=i*2.65-5.3
 const sizes=[[...Array(13).fill(1),2],[2,...Array(11).fill(1),2],[1.5,...Array(12).fill(1),1.5],[1.5,...Array(11).fill(1),1.5,1],[2,11,2]]
 row(s,-16.7,z,29.6,sizes[i]);row(`F${2*i+1} F${2*i+2}`,-22,z,4.6)
 row(['Num Scr -','7 8 9','4 5 6 +','1 2 3','0 .'][i],13.5,z,[8.5,6.375,8.5,6.375,6.375][i],i===4?[2,1]:[],true)
})
const coil=[[-19,2.8,12.6],[-19,2.6,10],[-25,1.6,8],[-28,1.3,5]].map(a=>new T.Vector3(...a))
for(let i=0;i<=400;i++){
 const a=i*Math.PI/8
 coil.push(new T.Vector3(-28+.69*Math.sin(a),1+.69*Math.cos(a),4-i*.05))
}
for(const a of [[-28,1,-18],[-28,1,-38],[-27,2,-43],[-23,4,-45],[-20,5,-43],[-20,5,-40]])coil.push(new T.Vector3(...a))
cyl(scene,-20,5,-40.8,.58,2.7,ink).rotation.x=Math.PI/2
cyl(scene,-20,5,-39.7,.8,.4,steel).rotation.x=Math.PI/2
mesh(scene,new T.TubeGeometry(new T.CatmullRomCurve3(coil),1000,.2,8),ink,0,0,0)

return {scene,keys,led,power}
}
