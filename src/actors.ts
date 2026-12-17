import {scales} from './abyss'
import {form,tendril,carapace,skull,plate as scute,feelers} from './morphology'
import {morph} from './castes'
import {tissue} from './tissue'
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
 let g=group(scene),shell=group(g),legs=[],chitin=tissue(kind==='dart'?0x205766:kind==='bile'?0x46541e:0x50414b),bone=tissue(giant?0xce623b:0xbead98,'bone'),hot='#ff4613'
 box(g,stain,0,.041,0,2.85,2.64,1,new T.PlaneGeometry()).rotation.x=-Math.PI/2
 box(shell,chitin,0,0,0,1,1,1,carapace);feelers(shell,bone,chitin)
 for(let j=0;j<6;j++){
 let w=.96-j*.072
 box(shell,bone,0,1.016-.024*j,.21-j*.2,w*1.14,1.04-j*.065,1.1,scute).rotation.x=.21
 box(shell,chitin,0,.958-.023*j,.14-j*.2,w*1.1,.94-j*.067,.92,scute)
 box(shell,bone,0,1.12,.15-j*.2,.16,.59,.16,new T.ConeGeometry(.5,1,5)).rotation.x=-.84
 }
 scales(shell,kind==='bile'?bone:chitin)
 const crest=form([[-.64,.028,.06,.38],[-.32,.231,.27,.31],[.09,.334,.296,.19],[.47,.218,.213,.025],[.63,.094,.162,-.09],[.71,.008,.016,-.22]],7,.062,35,21,.76)
 box(shell,chitin,0,.88,.59,1,1,1,crest)
 for(let s of [-1,1]){
  tendril(shell,bone,[[.18*s,.94,.93],[.35*s,1.29,.69],[.46*s,1.41,.26],[.335*s,1.54,-.34]],.105,.025)
  for(let j=0;j<5;j++)box(shell,j===0?bone:chitin,s*(.203+j*.059),1.106-.066*j,.79,.57,.61,1.54,scute).rotation.set(.34,s*.53,s*-.55)
  orb(shell,hot,.228*s,1.046,1.047,.062,.159,.057).rotation.z=-s*.49
 }
 box(shell,chitin,0,.75,.62,1,1,1,skull)
 for(let n=0;n<6;n++){
 let plate=box(shell,n%2?chitin:bone,0,.946+n*.029,.823-n*.086,.83-n*.056,.53,.52,scute)
 plate.rotation.x=.3
 }
 for(let i=0;i<8;i++)orb(shell,chitin,(i-3.5)*.046,.7,1.009,.025,.168,.044)
 for(let s of [-1,1]){
 for(let i=0;i<1;i++)orb(shell,hot,s*(.095+i*.083),.83+i*.034,1.023-i*.044,.084,.034,.069)
 let fang=new T.ConeGeometry(.5,1,8)
 // Curved lateral pincers and fluted crest on the larger caste
 for(let k=0;k<(giant?4:1);k++){
  const curve=new T.CatmullRomCurve3([[.27,.71,.8],[.49,.76,.96],[.52,.57,1.17],[.31,.43,1.41]].map(([x,y,z],i)=>new T.Vector3(s*(x+k*.054),y+k*.066,z-k*.19)))
  const shape=new T.TubeGeometry(curve,14,.082,7)
  const v=shape.attributes.position
  for(let i=0;i<v.count;i++){
   let t=Math.floor(i/8)/14
   let q=new T.Vector3().fromBufferAttribute(v,i).lerp(curve.getPointAt(t),Math.pow(t,1.6))
   v.setXYZ(i,q.x,q.y,q.z)
  }
  shape.computeVertexNormals()
  box(shell,k%2?chitin:bone,0,0,0,1,1,1,shape)
 }
 if(giant)for(let k=0;k<6;k++){
  let spine=box(shell,k%2?bone:chitin,s*(.27+.043*k),1.2,.43-k*.15,.17,1.11-.045*k,.19,fang)
  spine.rotation.set(-.74,0,-s*(.38+.12*k))
  orb(shell,hot,s*(.29+k*.014),1.12,.68-k*.16,.059,.11,.062)
 }
 for(let j=0;j<4;j++)box(shell,0xf3c79f,s*(.1+.065*j),.53,.97-j*.037,.09,.26,.085,fang).rotation.z=3.14+s*.24
 for(let i=0;i<4;i++){let spine=box(shell,bone,s*(.42+i*.012),.84,.48-i*.2,.13,.78,.17,fang);spine.rotation.z=-s*.73;spine.rotation.x=-.54}
 orb(shell,bone,s*.36,.72,.815,.156,.53,.28).rotation.z=s*.25
 let mandible=box(shell,bone,s*.335,.535,1.05,.17,.59,.174,fang)
 mandible.rotation.set(-.55,0,Math.PI-s*.38)
 for(let j=0;j<3;j++){
 let leg=group(g);leg.position.set(s*.26,.68,.43-j*.45)
 leg.rotation.y=s*(j-1)*.68
 orb(leg,chitin,.36*s,.22,0,.92,.18,.2).rotation.z=s*.59
 for(let k=0;k<4;k++)orb(leg,bone,s*(.18+k*.136),.12+k*.09,0,.125,.216,.234).rotation.z=s*.49
 orb(leg,bone,.73*s,.47,0,.196,.19,.197)
 box(leg,bone,s*.777,.548,0,.168,.59,.14,fang).rotation.z=-s*.38
 const shin=group(leg);shin.position.set(s*.73,.47,0)
 box(shin,chitin,.18*s,-.56,0,.185,1.3,.18,fang).rotation.z=Math.PI+s*.34
 orb(shin,bone,.09*s,-.24,0,.143,.69,.166).rotation.z=s*.34
 orb(leg,hot,s*.734,.48,.105,.062,.042,.032)
 batch(leg);batch(shin);legs.push({leg,shin,s,j})
 }
 }
 const sack=morph(shell,kind)
 let eyes=glow(shell,0xff3105,0,.86,1.064,1.36,.62,.86);batch(shell)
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
