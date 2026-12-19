import * as T from 'three'
import {texture} from './art'

let seed=71
export function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const atlas=new Map(),painted=style=>style==='paint'?.74:.59
// Calibrated grayscale albedo, linear roughness and micro-height, all generated locally.
export function finish(color,style='anodized'){
 const saved=seed
 if(!atlas.has(style)){
  const floor=style==='deck',paint=style==='paint',w=768
  if(floor)seed=42047
  const map=texture(w,w,(c)=>{
   c.fillStyle=floor?'#7e7d79':paint?'#dfdcd6':'#d3d5d7';c.fillRect(0,0,w,w)
   for(let i=0;i<430;i++){
    let x=random()*w,y=random()*w,r=4+random()**2*135
    let g=c.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,i%4?'#34200e22':'#ffffff29');g.addColorStop(1,'#10080000')
    c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
   }
   for(let i=0;i<38000;i++){
    c.fillStyle=i%3?'#16151422':'#ffffff28'
    c.fillRect(random()*w,random()*w,1+random()**4*19,.4+random()*1.1)
   }
   // Fine milling, cross scratches and chipped paint in independent frequency bands.
   if(!paint)for(let j=0;j<2500;j++){
    c.fillStyle=j%3?'#f7fcff20':'#1218222b'
    c.fillRect(random()*w,random()*w,32+random()*201,.42)
   }
   for(let i=0;i<420;i++){
    let x=random()*w,y=random()*w
    c.save();c.translate(x,y);c.rotate(random()**3*Math.PI)
    let len=random()**4*188+6
    c.fillStyle='#1b131658';c.fillRect(0,0,len,.87)
    c.fillStyle='#fffffa80';c.fillRect(.4,.9,len,.52);c.restore()
   }
   for(let i=0;i<(floor?400:120);i++){
    let x=random()*w,y=random()*w
    c.strokeStyle=i%2?'#fff9dd40':'#18161850';c.lineWidth=random()*1.45
    c.beginPath();c.moveTo(x,y);c.lineTo(x+(random()-.5)*137,y+(random()-.5)*76);c.stroke()
   }
   if(floor){
    for(let x of [0,384])for(let y of [0,384]){
     c.fillStyle='#16181b';c.fillRect(x,y,384,3);c.fillRect(x,y,3,384)
     c.fillStyle='#bebdb7';c.fillRect(x+3,y+3,380,1);c.fillRect(x+3,y+3,1,380)
     c.strokeStyle='#6c6f71';c.lineWidth=2;c.beginPath();c.roundRect(x+12,y+12,363,363,19);c.stroke()
     for(let dx of [25,359])for(let dy of [25,359]){
      c.fillStyle='#4b4a4a';c.beginPath();c.arc(x+dx,y+dy,5,0,7);c.fill()
      c.fillStyle='#c1c8cb';c.fillRect(x+dx-3,y+dy,6,1)
     }
     const vent=y===0?19:331
     c.fillStyle='#373a3d';c.fillRect(x+48,y+vent,288,35)
     c.strokeStyle='#a19d91';c.strokeRect(x+48,y+vent,288,35)
     for(let j=0;j<32;j++){
      c.fillStyle='#11141a';c.fillRect(x+51+j*9,y+vent+2,6,30)
      c.fillStyle='#878583';c.fillRect(x+57+j*9,y+vent+2,1,30)
     }
     c.strokeStyle='#292a2c';c.lineWidth=2
     c.strokeRect(x+20,y+171,12,42);c.fillStyle='#22252b';c.fillRect(x+23,y+174,6,34)
     for(let j=0;j<5;j++){c.fillStyle=j%2?'#292c32':'#c5a46e';c.fillRect(x+352,y+162+j*12,9,12)}
     c.fillStyle='#f2e5cd85';c.font='bold 11px monospace';c.fillText('M-42    //    T6',x+41,y+(y?311:352))
    }
   }else{
    for(let i=0;i<3200;i++){
     let x=random()*w,y=random()**4*24
     if(i%2)y=w-y
     if(i%3)[x,y]=[y,x]
     c.fillStyle=i%3?'#3a251985':'#ffffffab'
     c.fillRect(x,y,random()*4+1,random()*3+1)
    }
   }
  })
  const rough=texture(w,w,c=>{
   c.fillStyle='#9e9e9e';c.fillRect(0,0,w,w)
   for(let i=0;i<1350;i++){
    let r=1+random()**3*85
    c.fillStyle=i%3?'#ffffff1b':'#16161633'
    c.beginPath();c.ellipse(random()*w,random()*w,1.45*r,r,.3,0,7);c.fill()
   }
   c.globalAlpha=.29;c.drawImage(map.image,0,0)
  })
  rough.colorSpace=T.NoColorSpace
  if(floor){seed=saved;map.anisotropy=8}
  atlas.set(style,{map,rough})
 }
 const {map,rough}=atlas.get(style)
 if(style==='deck')return new T.MeshStandardMaterial({map,color:0xc0d6e4,metalness:.41,roughness:.49,bumpMap:map,bumpScale:.034})
 return new T.MeshStandardMaterial({color,map,roughnessMap:rough,roughness:painted(style),
   metalness:style==='paint'?.3:.63,bumpMap:map,bumpScale:.014})
}
// A single unchanging studio map lets all scenes reuse the same filtered cube.
let sharedEnvironment:T.Texture | undefined
export function reflections(scene){
 const env=sharedEnvironment??=texture(512,256,c=>{
  const grad=c.createLinearGradient(0,0,0,256)
  ;['#202333','#8197b2','#101924','#3b5370','#070a14'].forEach((v,i)=>grad.addColorStop(i/4,v))
  c.fillStyle=grad;c.fillRect(0,0,512,256)
  for(let i=0;i<16;i++){
   c.fillStyle=i%3===0?'#ffd3a3':'#e5faff'
   c.fillRect(i*32,63,24,9);c.fillRect(i*32+3,116,3,40)
  }
 })
 env.mapping=T.EquirectangularReflectionMapping;scene.environment=env;scene.environmentIntensity=.55
}
