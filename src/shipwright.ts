import {form} from './morphology'
import * as T from 'three'
import {V,box,tube,group,batch,glow,texture,label} from './art'
import {strut,pipe} from './industry'
import {finish} from './materials'
let seed=12149
const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
function plating(){
 const map=texture(1024,512,c=>{
  c.fillStyle='#323b42';c.fillRect(0,0,1024,512)
  for(let y=0;y<512;y+=64){
   for(let x=0;x<1024;){
    const w=(1+Math.floor(rnd()*4))*48
    let v=174+rnd()*66
    c.fillStyle='rgb('+v+','+v+','+v+')';c.fillRect(x+1,y+1,w-2,62)
    c.fillStyle='#ffffff88';c.fillRect(x+2,y+2,w-3,2)
    c.fillStyle='#151e25b5'
    if(rnd()<.21)for(let j=0;j<5;j++)c.fillRect(x+6,y+8+6*j,w*.46,3)
    if(rnd()<.34)c.fillRect(x+6,y+51,w*.3,4)
    if(rnd()<.14){c.fillStyle='#923a15';c.fillRect(x+3,y+3,10,58)}
    x+=w
   }
  }
  for(let j=0;j<6000;j++){
   c.fillStyle=j%2?'#0d253129':'#ffffff28'
   c.fillRect(rnd()*1024,rnd()*512,rnd()*28,rnd()*2.5)
  }
 })
 return (color)=>new T.MeshStandardMaterial({color,map,bumpMap:map,bumpScale:.003,metalness:.36,roughness:.63})
}
export const plate=plating()
export function refit(g){
 const dark=finish(0x14222c),steel=finish(0x77818a),white=plate(0xcaceca),copper=finish(0xbd6435),window='#ffebc7'
 const rig=group(g)
 // Recessed annular engines, conduit jackets and individual exhaust vanes.
 for(let s of [-1,1]){
  for(let [x,y,z,r] of [[-3.61,0,.46,.436],[-3.28,-.07,1.83,.34]]){
   z*=s
   const cowl=form([[.33,.89,.89,0],[.47,1.18,1.18,0],[.62,1.21,1.18,0],[1.08,1.14,1.09,.04],[1.49,.91,.93,.075],[1.85,.58,.63,0],[2,.22,.29,0]],16,.032,96,35,.88)
   box(rig,white,x,y,z,r,r,1,cowl).rotation.y=Math.PI/2
   for(let [dx,radius] of [[.51,1.21],[.56,1.22],[.94,1.18],[1.04,1.16],[1.36,1.03]]){
    box(rig,dx===.94?copper:dark,x+dx,y+.016,z,1,1,1,new T.TorusGeometry(radius*r,.014,8,72)).rotation.y=Math.PI/2
   }
   for(let j=0;j<28;j++){
    let a=j*Math.PI/14,u=Math.sin(a),v=Math.cos(a)
    for(let k=0;k<2;k++){
     let radius=r*(k?.79:1.07)
     box(rig,k?dark:j%7?steel:copper,x+(k?-.024:.28),y+u*radius,z+v*radius,k?.11:.64,r*.12,r*(k?.25:.14)).rotation.x=-a
    }
    if(j%4===0)box(rig,'#9edeff',x-.082,y+u*r*.78,z+v*r*.78,.012,.022,.025)
   }
   for(let rr of [.36,.68,.95])box(rig,rr===.36?'#eeffff':dark,x-.081,y,z,1,1,1,new T.TorusGeometry(rr*r,.019,7,56)).rotation.y=1.571
   for(let j=0;j<5;j++){
    const t=j*.058
    pipe(rig,j===2?copper:dark,[[x+.16,y+r+.015,z+t],[x+.63,y+r+.14,z+t],[x+1.48,y+r+.21,z+t*.8],[x+2.3,y+r+.06,z+t*.21]],.017)
   }
  }
  // Ribbed cooling panels, support trusses and low antenna booms.
  for(let side of [-1,1]){
   if(s===1&&side===1)continue
   let w=group(rig)
   w.scale.set(1,1,.54);w.position.set(-1.56,.01,s*2.03);w.rotation.x=-s*side*.88
   for(let j=0;j<3;j++){
    const x=-.93+.78*j
    for(let side of [-1,1])box(w,'#658fa2',x,side*.045,s*1.672,.69,.01,.012)
    box(w,dark,x,0,s*.86,.74,.048,1.69)
    for(let i=0;i<19;i++){
     box(w,i%6?0x34465b:steel,x,.031*side,s*(.14+i*.081),.69,.017,.062)
    }
    for(let f of [-1,1])box(w,steel,x+f*.349,0,s*.89,.027,.083,1.74)
    box(w,white,x,0,s*1.743,.756,.089,.071)
    strut(w,steel,[x-.266,.04*side,0],[x,.05*side,s*1.54],.024)
   }
   if(side===-1){
    // The inboard radiator skin faces the menu camera. Compensate for its Z scale.
    const seal=label(w,'E9',-.15,.032,s*.89,.56,.56/.54)
    seal.rotation.set(-Math.PI/2,0,s<0?Math.PI:0)
    seal.material.opacity=.84
   }
   batch(w)
  }
  for(let j=0;j<4;j++){
   const x=.67+j*.67,z=s*(.681-.03*j)
   box(rig,dark,x,.03,z,.63,.32,.085)
   for(let n=0;n<11;n++){
    let h=.03+rnd()*.063
    box(rig,n%4?steel:white,x-.29+n*.057,.025,z+s*.046,.039,h*2.63,h)
    box(rig,n%3===0?window:'#a7d8f0',x-.29+n*.057,.151,z+s*.055,.024,.014,.022)
   }
   for(let h of [-.175,.2])box(rig,steel,x,h,z,.67,.039,.077)
  }
  for(let k=0;k<7;k++){
   let x=-2.7+k*.37
   box(rig,dark,x,.43,1.59*s,.291,.119,.27)
   box(rig,white,x,.51,1.59*s,.239,.052,.222)
   strut(rig,steel,[x-.16,.35,1.65*s],[x+.14,.63,.62*s],.041)
   box(rig,k%3?window:'#fc7347',x,.464,1.742*s,.155,.014,.046)
  }
  for(let j=0;j<6;j++){
   const x=.6+j*.45,h=.62-j*.033
   box(rig,dark,x,h,.24*s,.412,.071,.191)
   box(rig,j===3?copper:white,x,h+.041,.24*s,.366,.053,.171)
  }
  const p=[4.32,.11,.27*s]
  strut(rig,steel,p,[5.68,.08,.25*s],.037)
  strut(rig,dark,[4.22,.1,.35*s],[5.09,.08,.25*s],.027)
  box(rig,s>0?'#ff5229':'#76ffb2',5.69,.08,.25*s,.052,.033,.033)
  for(let n=0;n<3;n++)pipe(rig,n===1?copper:dark,[[-3.05,.36,s*(.99+n*.068)],[-2.3,.69,s*(.87+n*.066)],[-1.3,.68,s*(.83+n*.039)],[.53,.46,s*.62]],.021)
 }
 // Trailing service spine and heat shielding
 for(let j=0;j<11;j++){
  const t=j/10,x=-3.16+t*1.35,y=.58+.211*t
  box(rig,dark,x,y,0,.112,.094,.94)
  for(let s of [-1,1]){
   box(rig,j===4?copper:steel,x,y+.056,.284*s,.078,.042,.34)
   box(rig,j%3?dark:window,x,y+.085,s*.27,.028,.011,.12)
  }
 }
 // Offset deep-space communications array.
 const mast=group(g);mast.position.set(-1.74,.77,.26)
 for(let a of [-1,1]){
  tube(mast,steel,.13*a,.35,0,.028,.78,.028)
  for(let j=0;j<4;j++)strut(mast,dark,[a*.13,j*.18,0],[-a*.13,(j+1)*.18,0],.022)
 }
 const dish=group(mast);dish.position.y=.76;dish.rotation.set(-.62,-.58,0)
 const skin=new T.MeshStandardMaterial({color:0x9ba3a9,side:T.DoubleSide,roughness:.47})
 const bell=new T.SphereGeometry(.66,36,8,0,Math.PI*2,0,.71)
 box(dish,skin,0,.66,0,1,1,1,bell).rotation.x=Math.PI
 for(let j=0;j<12;j++){
  const a=j*Math.PI/6
  strut(dish,dark,[0,-.018,0],[.43*Math.cos(a),.15,.43*Math.sin(a)],.012)
  if(j%4===0)strut(dish,steel,[0,.42,0],[.4*Math.cos(a),.14,.4*Math.sin(a)],.014)
 }
 tube(dish,copper,0,.42,0,.074,.118,.074)
 batch(dish);batch(mast);batch(rig)
}
