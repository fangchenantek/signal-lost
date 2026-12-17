import {tissue} from './tissue'
import * as T from 'three'
import {box,orb,label,glow,batch,texture,group,V} from './art'
import {pipe,casting,strut,decal,caution} from './industry'
import {finish,random} from './materials'
import {beds} from './layout'
const ceramic=finish(0xd3dfdc,'paint'),steel=finish(0x566374),base=finish(0x23303e)
const mint='#5efcd5',ice='#cff6ff',alarm='#ff633f'
function drum(g,m,x,y,z,d,h){
 return box(g,m,x,y,z,1,1,1,new T.CylinderGeometry(d/2,d/2,h,40))
}
function monitor(i){
 return texture(512,256,c=>{
  c.fillStyle='#061a25';c.fillRect(0,0,512,256)
  c.fillStyle='#206365'
  for(let j=0;j<512;j+=15)for(let k=0;k<256;k+=15)c.fillRect(j,k,2,2)
  c.fillStyle=i===3?alarm:mint;c.font='bold 39px monospace';c.fillText('S / 0'+(i+1),19,54)
  c.fillText(i===3?'LEAK':'-86°C',334,54)
  c.beginPath();c.strokeStyle=c.fillStyle;c.lineWidth=5
  for(let j=0;j<512;j++){
   let v=(j%140)-58
   c.lineTo(j,142+Math.sin(j*.072)*6+Math.exp(-v*v/34)*(i===3?-67:-27)+Math.exp(-((v-10)**2)/21)*42)
  }
  c.stroke();c.font='22px monospace';c.fillText('BIOBANK    //    CRYOPRESERVATION',18,232)
 })
}
import {specimen} from './abyss'
export function lab(deck,lamp){
 const root=group(deck),g=group(root),specimens=[],points=[]
 const film=texture(512,512,c=>{
  for(let j=0;j<24000;j++){
   const x=random()*512,y=random()*512
   c.fillStyle='rgba(195,255,239,'+(.12+Math.pow(Math.abs(y-256)/256,4)*.68)+')'
   c.fillRect(x,y,.3+random()*2,1+random()**6*21)
  }
  c.fillStyle='#d7fff5';for(let j=0;j<512;j+=32)c.fillRect(j,249,19,2)
 })
 const glass=new T.MeshPhysicalMaterial({color:0x44cda9,roughness:.25,metalness:.24,transparent:true,opacity:.24,depthWrite:false})
 const frost=new T.MeshBasicMaterial({map:film,transparent:true,opacity:.29,depthWrite:false})
 for(let [i,[x,z]] of beds.entries()){
  const warning=i===3?alarm:mint
  for(let y of [.36,3.62]){
   drum(g,base,x,y,z,1.97,.67)
   drum(g,ceramic,x,y,z,2.03,.37)
   for(let k of [-1,1])drum(g,warning,x,y+k*.247,z,2,.052)
   for(let j=0;j<12;j++){
    const a=j*Math.PI/6
    box(g,base,x+Math.sin(a)*1.015,y,z+Math.cos(a)*1.015,.11,.34,.047).rotation.y=a
   }
  }
  for(let dx of [-1,1]){
   casting(g,steel,x+dx*.93,2,z,.2,3.15,.26)
   box(g,warning,x+dx*.927,2,z+.14,.038,2.52,.017)
   pipe(g,base,[[x+.44*dx,3.94,z],[x+.54*dx,4.81,z-.2],[x+dx,5.15,z-.92],[x+dx,9.7,z-1.3]],.075)
  }
  drum(g,glass,x,2,z,1.83,2.74);drum(g,frost,x,2,z,1.86,2.73)
  const larva=group(root);larva.position.set(x,2,z)
  larva.userData.swim=specimen(larva,i);specimens.push(larva)
  for(let j=0;j<64;j++)points.push(new V(x+random()-.5,random()*2.37+.77,z+random()-.5))
  glow(g,i===3?0xff3e0f:0x36ffc4,x,1.9,z,2.83,4,.31)
  for(let s of [-1,1]){
   casting(g,base,x,1.1,z+s*.965,.93,.53,.132)
   decal(g,monitor(i),x,1.1,z+s*1.04,.85,.43,s<0?Math.PI:0)
  }
  lamp(x,2.9,z+.68,i===3?0xff4e19:0x3dffd8,22)
 }
 const foam=new T.Points(new T.BufferGeometry().setFromPoints(points),new T.PointsMaterial({color:0xdffffd,size:.026,transparent:true,opacity:.64}))
 root.add(foam)
 for(let x of [82,91,100]){
  for(let z of [31,48]){
   for(let s of [-1,1])strut(g,steel,[x+s*1.1,9.8,z],[x+s*.86,7.36,z],.067)
   casting(g,ceramic,x,7.33,z,2.51,.25,.64)
   box(g,ice,x,7.19,z,2.14,.045,.36)
  }
 }
 label(g,'隔 离 区    /    04',107.53,5.61,41,6.7,.94,mint,-Math.PI/2)
 label(g,'QUARANTINE   •   RESTRICTED',107.53,4.74,41,6.67,.32,ice,-Math.PI/2)
 batch(g)
 return (p,t)=>{
  root.visible=p.x>48&&p.z>8
  if(!root.visible)return
  for(let [i,o] of specimens.entries()){
   o.userData.swim(t);o.position.y=2+.12*Math.sin(t*1.44+i);o.rotation.y=.43*t+i*1.9
  }
  foam.position.y=.16*Math.sin(t*1.73)
 }
}
export function containment(deck,lamp){
 const g=group(deck)
 const vascular=tissue(0x592432,'muscle'),root=tissue(0x4b3141)
 for(let y of [0,8.08]){
  drum(g,base,56,y+.88,12,7.7,1.75)
  for(let j=0;j<5;j++)drum(g,j===3?alarm:steel,56,y+.28+j*.34,12,7.87,.09)
  for(let j=0;j<32;j++){
   let a=j*Math.PI/16,x=56+3.77*Math.sin(a),z=12+3.77*Math.cos(a)
   casting(g,j%4?steel:ceramic,x,y+.91,z,.58,1.71,.38).rotation.y=a
   box(g,j%4?alarm:ice,56+4*Math.sin(a),y+1.24,12+4*Math.cos(a),.093,.42,.045).rotation.y=a
  }
 }
 for(let i=0;i<16;i++){
  let a=i*Math.PI/8,u=Math.sin(a),v=Math.cos(a)
  for(let s of [-1,1]){
   let y=s<0?1.75:8.09
   pipe(g,i%3?root:vascular,[[56+3.55*u,y,12+3.55*v],[56+3*u,y-s*.46,12+3*v],[56+1.85*v,y-s*.82,12+1.85*u],[56+u,4.55,12+v]],.115+i%3*.04)
  }
 }
 for(let s of [-1,1]){
  const x=56+s*13
  for(let j=0;j<4;j++){
   pipe(g,j===2?0xad4316:steel,[[x+j*.35,0,3],[x+j*.35,6,3],[x-s*3,8.2+j*.27,3],[56,8.3+j*.24,3],[56,9,10]],.138)
  }
  lamp(56+s*4,3.42,12,0xff4213,54)
 }
 batch(g)
 return p=>g.visible=p.z<48
}
export function dock(deck,lamp){
 const g=group(deck)
 for(let s of [-1,1]){
  let z=11+s*5.25
  casting(g,ceramic,89.5,1.32,z,5,2.62,3.02,.16)
  for(let j=0;j<9;j++){
   let x=87.4+j*.52
   casting(g,base,x,1.27,z-s*1.49,.42,2.2,.14)
   box(g,mint,x,2.17,z-s*1.58,.24,.05,.03)
   box(g,steel,x,1.24,z-s*1.58,.17,1.33,.03)
  }
  decal(g,caution,89.5,2.51,z-s*1.56,4.74,.149,s===1?Math.PI:0)
  for(let x of [83,87,91,95,99,103,106]){
   strut(g,steel,[x,9.8,z],[x,6.64,z-s*2.1],.3,.51)
   box(g,ice,x,6.53,z-s*2.1,.16,.08,1.54)
   box(g,base,x,6.79,11,.38,.44,6.39)
   box(g,mint,x,6.55,11,.13,.026,1.38)
  }
  lamp(102,4,z,0x77eeff,83)
 }
 label(g,'09   /   救生舱',99,4,3.63,6,.86)
 label(g,'LIFEPOD     •     UMBILICAL LOCK',99,3.19,3.63,6,.34,mint)
 batch(g);return p=>g.visible=p.x>51&&p.z<44
}
