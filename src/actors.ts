import {reef} from './reef52'
import * as T from 'three'
import {box,orb,tube,group,batch,glow,label,metal,texture} from './art'
const thermal=new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,
 vertexShader:`varying float glow;void main(){
 vec4 p=modelViewMatrix*vec4(position,1.);
 glow=abs(dot(normalize(normalMatrix*normal),normalize(p.xyz)));
 gl_Position=projectionMatrix*p;}`,
 fragmentShader:`varying float glow;void main(){gl_FragColor=vec4(.96,.28+.38*glow,.005,1.);}`})
const stain=new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:texture(96,96,c=>{
 let v=c.createRadialGradient(48,48,1,48,48,48);v.addColorStop(0,"#000f");v.addColorStop(.6,"#000a");v.addColorStop(1,"#0000");c.fillStyle=v;c.fillRect(0,0,96,96)
})})
export function createBug(scene,x,z,giant,kind='base'){
 const g=group(scene),{legs,shell,sack,eyes}=reef(g,kind)
 box(g,stain,0,.041,0,2.85,2.64,1,new T.PlaneGeometry()).rotation.x=-Math.PI/2
 g.position.set(x,0,z);let size=kind==='dart'?.64:kind==='ram'?1.48:giant?1.38:.86;g.scale.setScalar(size)
 const heat=[]
 for(let joint of [shell,...legs.flatMap(l=>[l.leg,l.shin])]){
  for(let obj of [...joint.children])if(obj.isMesh){
   const pass=new T.Mesh(obj.geometry,thermal)
   pass.renderOrder=4;pass.visible=false;obj.add(pass);heat.push(pass)
  }
 }
 const outline=visible=>{for(let pass of heat)pass.visible=visible}
 const body=new T.Group
 body.add(...g.children);g.add(body)
 return {kind,sack,body,eyes,g,shell,size,hp:giant?13:5,legs,outline,cd:0,flash:0}
}
