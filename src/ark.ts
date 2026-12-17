import {fragmentField} from './rupture'
import * as T from 'three'
import {group,box,tube,batch,glow,texture} from './art'
import {casting,strut} from './industry'
import {finish} from './materials'

export function ark(g){
 const p=group(g),ivory=finish(0xc4c8c3,'paint'),slate=finish(0x536679),ink=finish(0x0b1621),rust=finish(0xbc4822,'paint')
 const lamps=texture(1024,128,c=>{
  c.fillStyle='#07111a';c.fillRect(0,0,1024,128)
  for(let i=0;i<48;i++)for(let j=0;j<3;j++){
   let h=(i*19+j*7+i*j)%17
   c.fillStyle=h<5?'#172538':h<9?'#ffcf8c':'#beeaff'
   c.fillRect(i*21+6,j*40+13,h%4?13:7,14)
  }
 })
 const windows=new T.MeshBasicMaterial({map:lamps})
 // Two bands of segmented habitat modules around the forward spine
 for(let row=0;row<2;row++){
  const x=.55+row*1.12,R=row?1.04:1.17
  tube(p,ink,x,.04,0,R*1.86,1.11,R*1.86).rotation.z=1.571
  for(let i=0;i<24;i++){
   if(!row&&i>=2&&i<=4)continue
   let t=i*Math.PI/12,a=group(p);a.rotation.x=t;a.position.set(x,.04,0)
   const w=.247*R
   casting(a,i%6===1?rust:i%6===0?slate:ivory,0,R,0,.974,.144,w,.03)
   box(a,ink,-.12,R+.071,0,.46,.024,w*.85)
   box(a,windows,-.12,R+.086,0,.424,.010,w*.74)
   for(let k of [-1,1]){
    box(a,slate,k*.454,R+.068,0,.063,.052,w*.98)
    box(a,ink,k*.54,R-.036,0,.054,.12,w*.93)
    box(a,'#a6eaff',k*.543,R+.029,0,.013,.007,w*.58)
   }
   for(let k=0;k<5;k++)box(a,slate,.16+k*.047,R+.078,0,.023,.017,w*.7)
   if(i%3===0)for(let k of [-1,1])box(a,ink,0,R+.093,k*w*.41,.98,.034,.025)
   batch(a)
  }
  for(let k of [-1,1])box(p,slate,x+k*.505,.04,0,1,1,1,new T.TorusGeometry(R-.04,.061,8,72)).rotation.y=1.571
 }
 for(let s of [-1,1]){
  // layered prow, service channels and recessed decks
  for(let i=0;i<8;i++){
   const a=group(p);a.position.set(2.31+.267*i,.065,s*(.677-.039*i));a.rotation.y=s*.146
   for(let k of [-1,1]){
    const y=k*(.328-.025*i)
    casting(a,i===1?rust:ivory,0,y,0,.261,.256-.013*i,.21,.024)
    box(a,slate,0,y,s*.105,.141,.046,.019)
   }
   box(a,ink,0,0,0,.27,.4-.027*i,.136)
   box(a,windows,0,0,s*.072,.247,.112,.01)
   batch(a)
  }
  for(let j=0;j<3;j++){
   const a=group(p);a.position.set(-2.94+j*.8,-.065,s*(1.87-j*.133));a.rotation.y=.16*s
   for(let i=0;i<16;i++){
    const b=group(a);b.rotation.x=i*Math.PI/8
    casting(b,i%8===2?rust:i%3?slate:ivory,0,.478,0,.746,.126,.181,.027)
    box(b,ink,-.112,.54,0,.32,.021,.122)
    for(let h=0;h<4;h++)box(b,slate,-.22+h*.07,.554,0,.03,.016,.114)
    box(b,i%4?'#bff8ff':'#ff9341',.23,.543,0,.078,.009,.028)
    batch(b)
   }
  }
  for(let i=0;i<8;i++){
   let x=-2.76+i*.33,y=.75+.08*Math.sin(i*.66)
   casting(p,slate,x,y,.64*s,.302,.22,.29,.027)
   box(p,windows,x,y+.015,.79*s,.266,.084,.011)
   for(let j=0;j<4;j++)box(p,ivory,x-.1+j*.063,y+.12,.64*s,.045,.037,.218)
   strut(p,slate,[x,y,.73*s],[x-.23,.41,1.48*s],.036)
  }
 }
 // Flatten nested rigid modules once, retaining per-material batching.
 p.updateWorldMatrix(true,true)
 const inv=p.matrixWorld.clone().invert(),parts=[]
 p.traverse(o=>{if(o.isMesh)parts.push(o)})
 for(const o of parts){inv.clone().multiply(o.matrixWorld).decompose(o.position,o.quaternion,o.scale);p.add(o)}
 for(let o of [...p.children])if(o.isGroup)p.remove(o)
 batch(p)
}

export function orbit(scene,ship,camera){
 const shards=group(scene),mat=finish(0x8692a2),sky=scene.children.find(o=>o.material?.uniforms?.earth)
 const drift=fragmentField(shards,true)
 const fx=group(ship),beacons=[]
 for(let s of [-1,1]){
  for(let [x,y,z,r] of [[-3.72,0,.46,.36],[-3.39,-.07,1.83,.269]]){
   if(s===1&&z>1)continue
   const jet=new T.Mesh(new T.CylinderGeometry(.014,r,2.9,32,1,true),new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
    vertexShader:'varying vec2 v;varying float rim;void main(){rim=abs(dot(normalize(normalMatrix*normal),normalize((modelViewMatrix*vec4(position,1.)).xyz)));v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 v;varying float rim;void main(){float a=pow(1.-v.y,3.5)*smoothstep(0.,.8,rim);gl_FragColor=vec4(.09+a*.42,.61+a*.3,1.,a*(.46+.08*sin(v.y*54.)));}'
   }))
   jet.position.set(x-1.45,y,z*s);jet.rotation.z=Math.PI/2;fx.add(jet)
   glow(fx,0x53dfff,x-.16,y,z*s,2.35,1.62,.92)
  }
  beacons.push(glow(fx,0xff4816,-1.1,1.24,.42*s,1.44,1.44,1))
 }
 const distress=new T.PointLight(0xff4516,1,3);fx.add(distress);distress.position.set(-1.29,1.63,.64)
 return (t:number|null)=>{
  shards.visible=t!==null
  if(t===null){sky.rotation.set(0,0,0);return}
  drift(t);ship.userData.distress(t)
  sky.material.uniforms.orbitTime.value=t
  const wave=Math.sin(t*.18),arc=Math.sin(t*.18+.46),a=camera.aspect
  let pulse=.07+Math.pow(Math.max(0,Math.cos(t*3.1)),18)
  distress.intensity=pulse*2.2;beacons.forEach(b=>b.material.opacity=pulse)
  shards.position.set(-Math.sin(t*.21)*1.98,.32*wave,.48*arc);shards.rotation.z=t*.052
  sky.rotation.set(-.094+.046*wave,.26*arc,.14*Math.sin(t*.18-.62))
  const depth=8.15+1.28*arc
  ship.position.set(.197*a*depth,-.05,-depth)
  ship.rotation.set(.28+.11*Math.cos(t*.18),.49+.43*wave,.213+.063*arc)
  ship.scale.setScalar(Math.min(1,a*.584))
 }
}
