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
 const shards=group(scene),sky=scene.children.find(o=>o.material?.uniforms?.earth)
 const drift=fragmentField(shards,true),still=matchMedia('(prefers-reduced-motion: reduce)')
 const rotation=new T.Euler(0,0,0,'ZYX')
 return (time:number|null)=>{
  shards.visible=time!==null
  if(time===null){sky.rotation.set(0,0,0);return}
  const t=still.matches?0:time
  drift(t*.26);ship.userData.distress(t)
  sky.material.uniforms.orbitTime.value=t*.31
  const a=camera.aspect,phase=t*Math.PI/48
  const approach=.5-.5*Math.cos(phase+.29)
  // A single slow tracking arc, in camera coordinates. Direction, focal length
  // and scale stay continuous even when the orbit wraps.
  shards.position.set(.44*Math.sin(phase),.33*Math.cos(phase),.16)
  shards.rotation.z=.04*Math.sin(phase)
  sky.rotation.set(.005+.024*Math.sin(phase),.166+.095*Math.cos(phase),.177+.051*Math.sin(phase))
  const lateral=Math.max(0,1.7-a)*1.19
  ship.position.set(-.81+.82*approach+.216*Math.sin(phase)+lateral,.36+.024*approach,-10.87+3.08*approach)
  rotation.set(.245+.093*Math.sin(phase+.7),-.81+.19*approach,-.433+.044*Math.cos(phase+.9),'ZYX')
  ship.quaternion.setFromEuler(rotation)
  ship.scale.setScalar(Math.min(1.08,a*.574))
 }
}
