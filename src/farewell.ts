import * as T from 'three'
import {box,group,batch,texture,sky,glow} from './art'
import {reflections} from './materials'
import {fang} from './fang26'
import {tile} from './shell25'

export function lightRig(scene){
 reflections(scene)
 scene.add(new T.HemisphereLight(0xd9eeff,0x9d8a7c,1.46))
 for(const [x,y,z,c,v] of [[-4,6,4,0xffe5c1,2.54],[2,3,-3,0x83d8ff,4.3],[2,1,3,0xa4d2ff,1.09],[-4,1,-3,0xff8940,1.74]]){
  const d=new T.DirectionalLight(c,v)
  d.position.set(x,y,z);scene.add(d)
 }
 const map=texture(128,128,c=>{
  const g=c.createRadialGradient(64,64,0,64,64,64)
  g.addColorStop(0,'#000f');g.addColorStop(.41,'#0009');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(0,0,128,128)
 })
 const shadow=box(scene,new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),0,.004,0,1.75,1.06,1,new T.PlaneGeometry)
 shadow.rotation.x=-Math.PI/2;return shadow
}

export function farewell(){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.02,230)
 const dome=sky(scene),g=group(scene)
 lightRig(scene)
 const hero=fang(scene)
 hero.root.rotation.y=-.46
 const dark=0x101b27,steel=0x435364
 box(g,dark,0,-.07,0,29,.13,6)
 for(let i=-12;i<=12;i++){
  box(g,0x243342,i*.46,-.025,0,.453,.05,5.62)
  for(let j of [-1,1])box(g,steel,i*.46+j*.158,.001,-.98,.084,.002,.018)
 }
 for(let s of [-1,1]){
  for(let x of [2.37,4.12,6.8]){
   tile(g,dark,s*x,1,-2.22,.27,5,.61).rotation.z=-.21*s
   tile(g,steel,s*x,1,-1.88,.17,5,.14).rotation.z=-.21*s
   box(g,'#d3fbff',s*x,1,-1.806,.029,3.3,.015).rotation.z=-.21*s
   glow(g,0x74dfff,s*x,1,-1.72,.73,4,.43)
  }
  box(g,s>0?'#ffaa59':'#bbfaff',0,.002,s*1.19,18,.003,.021)
 }
 for(let i=0;i<8;i++)box(g,i===6?'#adeaff':i%2?steel:dark,0,.041*i,-2.35,21,.038,.28-.021*i)
 batch(g)
 return (renderer,t)=>{
  const u=T.MathUtils.smoothstep(t,0,5.6)
  hero.pose(t,'wave')
  dome.material.uniforms.orbitTime.value=20+t;dome.rotation.set(-.11,-.21+.02*u,-.32)
  cam.aspect=innerWidth/innerHeight
  cam.position.set(-.16-.77*u,1.14+.36*u,Math.max(1,1.15/cam.aspect)*(5.06-2.98*u))
  cam.lookAt(-.31+.2*u,1.035+.51*u,0);cam.updateProjectionMatrix()
  renderer.render(scene,cam)
 }
}
