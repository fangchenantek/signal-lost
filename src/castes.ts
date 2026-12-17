import * as T from 'three'
import {V,box,orb,batch,glow,group} from './art'
import {tissue} from './tissue'
import {pipe} from './industry'

// New clutches occupy separate locations. Only use navigable cells.
const sites={
 hub:[[56,53],[47,45],[62,46],[46,41],[59,50],[52,44]],
 cargo:[[18,44],[8,39],[24,41],[26,50],[20,34],[16,33],[26,46],[13,37]],
 med:[[97,45],[84,37],[94,49],[102,40],[88,31],[98,33],[101,39],[92,35]],
 pass:[[47,60],[64,60],[27,61],[81,59]],
 breach:[[55,32,4],[57,37,4],[55,28,4],[56,40,4]],
 core:[[48,14],[63,12],[54,19],[59,17],[48,5],[60,5],[51,17],[64,8]],
 bay:[[93,9],[100,16],[103,7],[88,11],[85,15],[95,14]]
}
export function reinforce(key,level,nav,spawn){
 if(!level)return
 const points=sites[key]||[]
 points.slice(0,level===1?points.length/2:points.length).forEach(([x,z,y=0],i)=>{
  let kind=['dart','bile',key==='cargo'||key==='core'?'ram':'dart','ram','bile','dart','ram','dart'][i]
  for(let [dx,dz] of [[0,0],[1,0],[-1,0],[0,1],[0,-1],[2,1],[-2,-1]]){
   if(nav.locate(x+dx,z+dz,y)>=0){spawn(x+dx,z+dz,kind==='ram',y,0,-1,false,kind);break}
  }
 })
}
const pearl=tissue(0xbebcc1,'bone'),black=tissue(0x2d2135),lime=new T.MeshStandardMaterial({color:0x729312,emissive:0x395905,roughness:.27})
export function morph(shell,kind){
 const dart=kind==='dart',bile=kind==='bile',ram=kind==='ram'
 const sack=group(shell)
 if(bile){
  for(let i=0;i<6;i++){
   const t=i*Math.PI/3
   orb(sack,lime,.44*Math.sin(t),1.21+.22*Math.cos(t),-.55,.67,.68,.87)
   orb(sack,'#d8ff57',.62*Math.sin(t),1.29+.31*Math.cos(t),-.32,.088,.09,.108)
  }
  for(let s of [-1,1])for(let i=0;i<4;i++)pipe(sack,black,[[0,.79,-1.11],[s*.65,1.1,-.94+i*.18],[s*.48,1.65,-.63+i*.075],[0,1.82,-.68+i*.08]],.041)
  batch(sack)
 }
 for(let s of [-1,1]){
  for(let i=0;i<(dart?5:2);i++){
   let spike=box(shell,dart?'#70f9ff':pearl,.38*s,1.03,.21-i*.18,.105,dart?1.61:.71,.17,new T.ConeGeometry(.5,1,8))
   spike.rotation.set(dart?-1.19:-.94,0,s*(-.4-i*.1))
  }
  if(ram)for(let i=0;i<5;i++){
   orb(shell,i%2?black:pearl,s*(.54+i*.05),.85+i*.055,.71-i*.212,.67,.84,.59).rotation.z=-s*.6
   box(shell,'#ff7626',s*(.72+i*.06),1.04,.87-i*.215,.054,.24,.086).rotation.z=-s*.7
  }
  pipe(shell,black,[[s*.18,.78,.94],[s*.26,1.06,1.21],[s*.48,1.19,1.47],[s*.65,1.14,1.68]],.014)
 }
 return sack
}
export function toxins(scene){
 const pool=Array.from({length:16},()=>{
  const g=group(scene);orb(g,'#dcff63',0,0,0,.25,.25,.25);glow(g,0x9fff18,0,0,0,1.42,1.42,.83)
  g.visible=false;return {g,v:new V(),life:0}
 })
 function reset(){pool.forEach(o=>o.g.visible=false)}
 function spit(b,p){
  let o=pool.find(o=>!o.g.visible)
  if(!o)return
  o.g.position.copy(b.g.position);o.g.position.y+=1.15
  o.v.copy(p).sub(o.g.position).normalize().multiplyScalar(6.2)
  o.g.visible=true;o.life=2.4
 }
 function tick(dt,feet,nav,hit,burst){
  for(let o of pool)if(o.g.visible){
   let p=o.g.position;p.addScaledVector(o.v,dt);o.life-=dt
   let contact=Math.hypot(p.x-feet.x,p.z-feet.z)<.54&&p.y>feet.y&&p.y<feet.y+2
   if(contact||o.life<=0||nav.locate(p.x,p.z,feet.y)<0){
    if(contact)hit()
    burst(p,9,true);o.g.visible=false
   }
  }
 }
 return {tick,spit,reset,pool}
}
