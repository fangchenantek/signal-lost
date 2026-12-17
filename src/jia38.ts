import * as T from 'three'
import {fang} from './fang26'
import {silver} from './silver40'
import {human} from './face24'
import {at,bevel,black,steel,brass,ice,flatten,pipe} from './atelier'
import {box,tube,orb,V} from './art'
import {enamel} from './facets26'
const P=Math.PI,pearl=enamel(0xe6e0cf),copper=enamel(0xcf5423),edge=enamel(0x69737f)
export function dome(head,crew,hinged=false){
 const g=at(head,0,5,12);g.scale.setScalar(1000)
 const inside=at(g,0,-.019,-.089);inside.scale.setScalar(.486)
 const gaze=crew?()=>{}:human(inside)
 const parts=at(g,0,0,0)
 // The visor and gasket use the same equator. Circular rear shell, flared brow.
 const arc=(m,z,r,w,s=1)=>{
  const a=box(parts,m,0,0,z,1,s,1,new T.TorusGeometry(r,w,8,64));return a
 }
 const shell=(m,z,x,y,d,from,length)=>{
  const a=box(parts,m,0,0,z,x,y,d,new T.SphereGeometry(1,48,30,from,length))
  return a
 }
 shell(pearl,.026,.141,.155,.188,P,P)
 const lining=new T.MeshStandardMaterial({color:0x131a22,roughness:.89,side:T.DoubleSide})
 shell(lining,.032,.134,.149,.181,P,P)
 orb(parts,lining,0,-.111,-.014,.187,.143,.155)
 orb(parts,lining,0,.006,-.058,.237,.289,.181)
 for(let j=0;j<3;j++)arc(j===1?black:edge,.041+j*.007,.128,.005,1.095)
 arc(edge,.013,.132,.011,1.105);arc(black,.027,.131,.012,1.1);arc(pearl,.039,.134,.009,1.093)
 arc('#7bc4d2',.046,.129,.002,1.095)
 const pane=shell(silver,.04,.129,.142,.124,0,P)
 const chin=hinged?at(g,0,0,0):parts
 const pivot=hinged?at(g,0,.006,.012):null
 if(hinged){
  // A visor hinged on the headset. Keep a visible glass edge above the brow.
  pivot.add(pane)
  pane.position.set(0,0,.028)
  const rail=at(pivot,0,0,0)
  for(const side of [-1,1]){
   pipe(rail,black,[[side*.137,0,0],[side*.137,-.031,.036],[side*.119,-.065,.065]],.007)
   tube(rail,brass,side*.143,0,0,.033,.013,.033).rotation.z=P/2
  }
  for(const [dy,material] of [[0,edge],[.007,black],[.012,copper]] as any){
   const points=[]
   for(let j=0;j<=30;j++){
    const a=(j/30-.5)*2.77
    points.push([.118*Math.sin(a),-.065+dy,.04+.111*Math.cos(a)])
   }
   pipe(rail,material,points,dy?.003:.005)
  }
  flatten(rail)
  head.userData.unseal=(open)=>{
   rail.visible=open
   pivot.rotation.x=open?-1.6:0
   pivot.position.set(0,open?.023:0,open?.002:.012)
   pivot.scale.setScalar(open?1.105:1)
   chin.position.set(0,open?-.044:0,open?-.016:0)
  }
  head.userData.unseal(false)
 }
 for(let s of [-1,1]){
  for(let i=0;i<6;i++){
   tube(parts,[black,edge,pearl,brass,black,steel][i],s*(.128+.006*i),0,-.018,.134-i*.016,.011,.134-i*.016).rotation.z=P/2
  }
  bevel(parts,edge,s*.121,.037,.062,.04,.074,.043,.009)
  bevel(parts,'#fff5d7',s*.126,.037,.086,.017,.043,.009,.004)
  for(let j=0;j<6;j++){
   const a=j*P/3
   tube(parts,steel,.154*s,.053*Math.sin(a),-.018+.053*Math.cos(a),.006,.009,.006).rotation.z=P/2
  }
  pipe(parts,edge,[[s*.076,.117,.03],[s*.075,.101,-.073],[s*.067,.062,-.12],[s*.058,-.011,-.143]],.005)
  pipe(parts,black,[[s*.119,-.043,.049],[s*.106,-.078,.082],[s*.066,-.118,.084],[0,-.13,.097]],.009)
 }
 bevel(parts,pearl,0,.142,.017,.111,.035,.076,.011)
 bevel(parts,copper,0,.159,.019,.048,.01,.046,.004)
 // Breathing seal wraps the lower third of the glass, with two serviceable filters.
 for(let s of [-1,1]){
  for(let i=0;i<3;i++)pipe(chin,i===1?edge:black,[[s*.119,-.046-i*.009,.072],[s*.096,-.072-i*.009,.111],[s*.059,-.071-i*.009,.14],[0,-.065-i*.01,.147]],.008)
  const valve=at(chin,s*.066,-.08,.14,s*.367)
  for(let [i,m] of [black,copper,edge,black].entries())tube(valve,m,0,0,i*.005,.047-.005*i,.007,.047-.005*i).rotation.x=P/2
  for(let j=-2;j<=2;j++)box(valve,steel,0,.0047*j,.019,.022,.002,.003)
 }
 bevel(chin,black,0,-.089,.131,.119,.068,.045,.013)
 bevel(chin,edge,0,-.086,.156,.084,.036,.009,.005)
 bevel(chin,black,0,-.086,.162,.074,.026,.008,.004)
 for(let i=-3;i<=3;i++)box(chin,i===0?ice:steel,.009*i,-.086,.166,.005,.019,.004)
 bevel(parts,steel,0,.007,-.158,.108,.082,.018,.007)
 for(let j=0;j<6;j++)box(parts,j===0?ice:black,0,.03-j*.01,-.168,.077,.005,.005)
 if(hinged)flatten(chin)
 flatten(parts)
 return gaze
}
export function jiajia(parent,crew=false,hinged=false){
 const root=at(parent,0,0,0),rig=fang(root,false,null,null,true),{limbs,head,torso,pelvis}=rig
 root.name='佳佳 / E9 救援外骨骼'
 head.position.y=675
 const eyes=dome(head,crew,hinged)
 for(const [j,m] of [black,steel,copper,black,pearl].entries())tube(torso,m,0,508+j*13,0,351-j*4,16,333-j*4)
 const reshape=(bone,w,d)=>{for(const o of bone.children)if(o.isMesh&&!o.isSprite){o.geometry=o.geometry.clone();o.geometry.scale(w,1,d);o.geometry.computeBoundingSphere()}}
 reshape(torso,.764,.849);reshape(pelvis,.79,.846)
 for(const {upper,s,fore,boot,thigh,shin,glove} of limbs){
  upper.position.x=s*214;thigh.position.x=s*106
  reshape(upper,.704,.746);reshape(fore,.709,.762)
  reshape(thigh,.775,.776);reshape(shin,.718,.778);reshape(boot,.789,.845)
  glove.scale.set(.84,.93,.88)
  const strap=at(torso,s*109,401,136,.136*s)
  strap.rotation.z=-s*.286
  bevel(strap,black,0,0,0,29,224,13,5)
  for(let k of [-1,1])box(strap,copper,10*k,0,7,3,217,3)
  bevel(strap,edge,0,-31,6,41,46,18,4)
  bevel(strap,black,0,-31,15,28,27,7,3)
  box(strap,brass,0,-31,20,23,7,5)
  for(let i=0;i<3;i++)box(strap,ice,0,58+i*8,10,19,3,3)
  flatten(strap)
  bevel(torso,pearl,s*118,359,-220,23,294,44,6)
  bevel(torso,black,s*118,359,-245,9,179,9,3)
  for(let k of [0,1])bevel(torso,copper,s*118,251+201*k,-244,26,21,9,3)
 }
 // Keep the crew's weathered equipment untouched. Only replace worn finishes on this rig.
 const clean=new Map()
 root.traverse(o=>{
  const m=o.material
  if(!m?.bumpMap||!m.isMeshStandardMaterial)return
  if(!clean.has(m)){
   const enamel=m.color.r>.49,white=enamel&&m.color.g>.4
   const coat=new T.MeshStandardMaterial({color:white?0xf3f3ed:enamel?0xeb5924:m.color,
    metalness:enamel?.21:m.metalness,roughness:enamel?.294:.39,side:m.side})
   clean.set(m,coat)
  }
  o.material=clean.get(m)
 })
 function pose(t,mode:any='idle',voice=0){
  if(typeof mode==='number')mode=mode>.05?'run':'idle'
  rig.pose(t,mode);eyes(t,voice)
  if(mode==='idle'||mode==='walk'||mode==='run'){
   for(const {s,upper,fore,glove,thigh,shin,boot} of limbs){
    const run=mode==='run',step=mode==='idle'?0:Math.sin(t*(run?9.6:5.6))*s
    rig.reach(upper,fore,glove,new V(s*(343+3*Math.sin(t*2)), -151+Math.abs(step)*88,64-step*(run?375:247)),new V(s*.63,-1,-.8),-.09,0,s*.09)
    if(mode==='idle')rig.reach(thigh,shin,boot,new V(s*150-pelvis.position.x,-874,s*13),new V(s*.1,0,1),0,s*.104,0)
   }
  }
 }
 pose(0)
 return {root,pose,limbs,chest:torso,head,reach:rig.reach,pelvis}
}
