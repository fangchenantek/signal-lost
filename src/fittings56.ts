import * as T from 'three'
import {box} from './art'
import {at,bevel,ice,amber,black,steel} from './atelier'
import {slate54,porcelain54} from './service54'
import {module56} from './service'
import {rack} from './incident'
import {lockerBank,panel} from './transit'

// These are the main deck's actual rack / locker assemblies. Place them behind
// the walkable boundary of each bay and include them in its static batch.
const P=Math.PI,displays=new Map()
export function led56(p,x,y,z,w,name,id,caption){
 const o=at(p,x,y,z),h=.375*w
 bevel(o,slate54,0,0,-.06,w+.23,h+.21,.237,.054)
 bevel(o,black,0,0,.056,w+.071,h+.08,.046)
 if(!displays.has(name))displays.set(name,new T.MeshBasicMaterial({map:panel(name,id,caption),toneMapped:false}))
 box(o,displays.get(name),0,0,.081,w,h,1,new T.PlaneGeometry)
 for(let s of [-1,1]){
  bevel(o,steel,(w/2+.07)*s,0,.044,.047,h,.071)
  for(let j=0;j<4;j++)box(o,j===3?amber:ice,s*(w/2-.086*j-.061),-h/2-.061,.067,.051,.013,.023)
 }
}
function stores(p,x,z,angle,n=3){
 const bank=at(p,x,0,z,angle)
 const m=at(bank,.442*(n+1),0,0)
 m.scale.z=.58;lockerBank(m,-n,-1)
}
export function systems56(p,final){
 if(final){
  // Keep sightlines through the observation room and to all three ducts.
  for(let s of [-1,1]){
   const bay=at(p,5.58*s,0,-9,-s*P/2)
   led56(bay,0,4.94,.052,4.78,s<0?'X–07   /   CORE':'FILTER   03','04',s<0?'C07   ·   CONTAINMENT':'ΔP  +18 Pa     /    MED    CORE    AQUA')
   const row=at(p,s*6.39,0,s<0?-11.96:-7.76,-s*P/2)
   if(s<0)stores(row,0,0,0)
   else for(let i of [-1,1])rack(row,i*.614,0,0,4+i,false)
  }
  return
 }
 for(let i=0;i<5;i++){
  const s=i%2?-1:1,bay=at(p,6.42*s,0,2.48-i*5.96,-s*P/2)
  if(i===1||i===4)stores(bay,0,0,0)
  else if(i===2)for(let k of [-1,1])rack(bay,.62*k,0,0,5+k,false)
  else for(let k of [-1,1])module56(at(bay,.93*k,0,0),k===1?3:1)
  if(i===1||i===2||i===4)led56(bay,0,4.17,.257,4.33,['','P–02   /   FLOW','D–02   /   AUX','','BYPASS   04'][i],'06',['','01   91.4 %      02   OFFLINE','AUTO   /   INTERLOCK','','ΔP   38 kPa    •    14.2 L/s'][i])
 }
 led56(p,0,3.949,-25.43,4.6,'D–02   /   LIFT','06','RETURN    ↑    D–04')
}
export function support56(p){
 for(const s of [-1,1]){
  const wall=at(p,58.8+8.73*s,0,-30.52)
  led56(wall,0,2.633,.046,3.84,s>0?'RETURN   02':'H₂O   /   01','05',s>0?'P–02    /    OFFLINE':'RATED FLOW    /    91.4 %')
  for(let k of [-1,1])module56(at(wall,k*.931,0,0),s>0?2:0).scale.y=.53
  const row=at(p,58.8+s*11.94,0,-24.28,-s*P/2)
  for(let k=-1;k<=1;k++)rack(row,k*1.239,0,0,5+k+s,false)
 }
 stores(p,73.67,-10.84,0)
 led56(p,73.67,3.328,-10.708,2.37,'AIR   /   01','05','B–09    PRESSURE')
 for(const j of [0,1])module56(at(p,77.11+j*1.84,0,-10.81),j)
}
export function med56(p,id){
 const m=at(p,0,.197,.211)
 m.scale.set(.573,.69,.696)
 if(id===4)rack(m,0,0,0,8,false)
 else if(id===0)module56(m,1)
 else{
  const l=at(m,1.326,0,0);l.scale.z=.58
  lockerBank(l,-2,-1)
  for(let k of [-1,1]){
   const x=k*.441
   box(l,porcelain54,x-1.326,1.74,.857,.341,.09,.042)
   box(l,porcelain54,x-1.326,1.74,.857,.09,.341,.042)
  }
 }
}
