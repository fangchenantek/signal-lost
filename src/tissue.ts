import * as T from 'three'
import {texture} from './art'
let seed=828
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const maps=new Map()
export function tissue(color,type='shell'){
 if(!maps.has(type)){
  const n=512,hard=type==='bone',skin=type==='shell'
  const map=texture(n,n,c=>{
   c.fillStyle=hard?'#eee1cd':skin?'#afa99e':'#e1ada5';c.fillRect(0,0,n,n)
   for(let i=0;i<1150;i++){
    const x=rand()*n,y=rand()*n,r=rand()**3*35+1
    c.fillStyle=i%3?'#1c080f25':'#fff5bf42'
    c.beginPath();c.ellipse(x,y,r*(skin?.7:.28),r,0,0,7);c.fill()
   }
   if(skin){
    for(let j=-1;j<18;j++)for(let i=-1;i<12;i++){
     let x=i*48+(j%2)*24,y=j*31
     c.save();c.translate(x,y);c.beginPath()
     c.moveTo(-24,0);c.quadraticCurveTo(-17,27,0,33+rand()*11);c.quadraticCurveTo(19,23,24,0)
     const gr=c.createLinearGradient(0,0,0,38)
     gr.addColorStop(0,'#27141d00');gr.addColorStop(.75,'#f6eacc9b');gr.addColorStop(1,'#160911e1')
     c.fillStyle=gr;c.fill();c.strokeStyle='#140811a8';c.lineWidth=1.6;c.stroke();c.restore()
    }
   }
   for(let i=0;i<(hard?830:178);i++){
    const x=rand()*512,y=rand()*512,r=rand()*136+15
    c.strokeStyle=i%4?'#29131a6b':'#fff3d99d';c.lineWidth=rand()*(hard?1.8:3)
    c.beginPath();c.moveTo(x,y)
    for(let j=1;j<=11;j++)c.lineTo(x+Math.sin(y*.06+j*.53)*(hard?3:13)+rand()*3,y+r*j/11)
    c.stroke()
   }
   for(let j=0;j<23000;j++){
    c.fillStyle=j%3?'#13091255':'#fff5cb68';c.fillRect(rand()*512,rand()*512,rand()*3,rand()*4)
   }
  })
  const height=map.clone();height.colorSpace=T.NoColorSpace;height.needsUpdate=true
  maps.set(type,{map,height})
 }
 const {map,height}=maps.get(type)
 return new T.MeshPhysicalMaterial({color,map,iridescence:type==='bone'?.16:.52,iridescenceIOR:1.37,clearcoat:.17,clearcoatRoughness:.38,bumpMap:height,bumpScale:type==='bone'?.022:.063,roughnessMap:height,roughness:1,metalness:.015})
}
