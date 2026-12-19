import * as T from 'three'

// Visibility changes of a flash, the corpse group or a sealed room must never
// change NUM_POINT_LIGHTS. Use the same count as the research deck.
export function deckLight56(scene,cam,parts,count=9){
 const lamps=[]
 scene.traverse(o=>{
  if(!o.isPointLight)return
  lamps.push({o,position:new T.Vector3(),score:0})
  o.layers.disableAll()
 })
 const pool=Array.from({length:count},()=>{
  const l=new T.PointLight(0xffffff,0,1)
  scene.add(l)
  return l
 })
 const target=new T.Vector3(),mix=new T.Vector3()
 function update(){
  target.set(0,0,-4.4).applyQuaternion(cam.quaternion).add(cam.position)
  for(const a of lamps){
   const o=a.o
   a.score=0
   if(o.intensity<=.001)continue
   let p=o
   while(p&&p.visible)p=p.parent
   if(p)continue
   o.getWorldPosition(a.position)
   mix.copy(a.position)
   a.score=o.intensity/(1.3+Math.min(mix.distanceToSquared(target),mix.distanceToSquared(cam.position)))
  }
  lamps.sort((a,b)=>b.score-a.score)
  pool.forEach((l,i)=>{
   const a=lamps[i]
   if(!a?.score){l.intensity=0;return}
   l.position.copy(a.position);l.color.copy(a.o.color);l.intensity=a.o.intensity
   l.distance=a.o.distance;l.decay=a.o.decay
  })
 }
 async function prepare(renderer,scope){
  update()
  // Compile the visible and hidden loadouts against the destination scene.
  // They still belong to the player's camera on the other deck.
  const all=new Set()
  const add=o=>{if(o.isMesh||o.isSprite||o.isPoints||o.isLine)all.add(o)}
  scene.traverse(add)
  for(const p of parts)p.traverse(add)
  const subset={traverse:cb=>all.forEach(cb),traverseVisible:()=>{}}
  await renderer.compileAsync(subset,cam,scene)
  // ANGLE may defer linking and vertex buffer uploads until the first real draw.
  // Rasterize the two opposing viewpoints behind the transfer screen.
  const vp=renderer.getViewport(new T.Vector4()),saved=cam.clone(false)
  const owners=parts.map(o=>o.parent),seen=parts.map(o=>o.visible)
  try{
   renderer.setViewport(0,0,96,54)
   cam.aspect=16/9;cam.updateProjectionMatrix()
   cam.position.set(0,9.62,4.11)
   cam.add(...parts)
   parts.forEach(o=>o.visible=true)
   for(const [z,a] of [[4.11,0],[-8.77,0],[-10.8,Math.PI]]){
    cam.position.z=z
    cam.rotation.set(-.068,a,0)
    update();renderer.render(scene,cam)
    if(z===4.11)scope(renderer,scene,cam,true)
    // Do not yield while the viewport and the weapons belong to this scene.
   }
  }finally{
   parts.forEach((o,i)=>{o.removeFromParent();owners[i]?.add(o);o.visible=seen[i]})
   renderer.setViewport(vp);cam.copy(saved,false)
  }
 }
 return {update,prepare}
}
