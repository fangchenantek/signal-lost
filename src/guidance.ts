import {rooms,blocks,targets,bridges,ramps,gates,permitted,tasks,sector} from './layout'
import * as T from 'three'
import {V} from './art'
const $=id=>document.getElementById(id)
const paint=(r,c)=>'<rect x="'+r[0]+'" y="'+r[1]+'" width="'+(r[2]-r[0])+'" height="'+(r[3]-r[1])+'" fill="'+c+'"/>'
const dot=(x,z,c,r)=>'<circle cx="'+x+'" cy="'+z+'" r="'+r+'" fill="'+c+'"/>'
export function guidance(nav,scene){
 const trail=new T.InstancedMesh(new T.ConeGeometry(.105,.28,4),new T.MeshBasicMaterial({color:0x7effea,transparent:true,opacity:.82,depthWrite:false}),30)
 trail.frustumCulled=false;scene.add(trail)
 const dummy=new T.Object3D()
 const labels=rooms.slice(0,6).map(([l,n,r,b,name],i)=>'<text class="roomName" fill="#e7f8ff" text-anchor="middle" x="'+(((l+r)/2+(i===3?6:0)))+'" y="'+(i===0?b-1.1:i===3?b-1.3:n+3.4)+'">'+['休眠舱','中庭','货运舱','医疗舱','聚变核心','救援坞'][i]+'</text>').join('')
 let cache={},list=[]
 const expanded=`<text class="roomName" fill="#d0efff" x="85" y="77">生活区</text><text class="roomName" fill="#d0efff" x="19" y="19">导航舱</text>`
 const base=rooms.map(r=>paint(r,'#284356')).join('')+blocks.map(r=>paint(r,'#0e2332')).join('')+bridges.map(r=>paint(r,'#466b80')).join('')+ramps.map(r=>paint(r,'#ae8554')).join('')
 function refresh(q){
  nav.refresh(q);cache={}
  list=tasks(q)
  for(let key of list)cache[key]=nav.flow(nav.nearest(...targets[key]))
  $('deckBase').innerHTML=base+labels+expanded+gates.filter(g=>!permitted(g[5],q)).map(g=>paint(g,'#ff6243')).join('')
 }
 function path(p,key){return nav.path(nav.locate(p.x,p.z,p.y),cache[key])}
 function update(p,cam,yaw,q,bugs,scan,selected){
  let key=list.includes(selected)?selected:list[0]
  let route=path(p,key)
  let dist=0,x=p.x,z=p.z
  let last=[p.x,p.z,p.y],stride=.78,num=0
  for(let dest of route){
   const dx=dest[0]-last[0],dz=dest[1]-last[1],length=Math.hypot(dx,dz)
   while(stride<length&&num<30){
    const f=stride/length
    dummy.position.set(last[0]+dx*f,last[2]+(dest[2]-last[2])*f+.135,last[1]+dz*f)
    dummy.rotation.set(Math.PI/2,Math.atan2(dx,dz),0,'YXZ');dummy.updateMatrix()
    trail.setMatrixAt(num++,dummy.matrix);stride+=1.33
   }
   stride-=length;last=dest
   if(num>=(scan?30:8))break
  }
  trail.count=scan?num:Math.min(8,num);trail.instanceMatrix.needsUpdate=true
  trail.visible=!q.rescue&&!(q.east&&q.west&&!q.slain&&sector(p)===4)
  for(let [a,b] of route){dist+=Math.hypot(a-x,b-z);x=a;z=b}
  const tx=targets[key]
  const pts=[[p.x,p.z],...route].map(r=>r[0]+','+r[1]).join(' ')
  let icons='<polyline points="'+pts+'" stroke="#80fcff" stroke-width=".91" fill="none"/>'
  for(let id of list){
   let [a,b,,,short]=targets[id]
   icons+=dot(a,b,id===key?'#ffb362':'#f5ffff',3.77)+'<text x="'+a+'" y="'+(b+1.49)+'" fill="#06141e" font-size="4.5" font-weight="bold" text-anchor="middle">'+short+'</text>'
  }
  for(let b of bugs)if(scan||p.distanceTo(b.g.position)<10)icons+=dot(b.g.position.x,b.g.position.z,'#ff4935',1.54)
  icons+='<path d="M0 -4L-2.4 2.7L0 1.6L2.4 2.7Z" transform="translate('+p.x+' '+p.z+') rotate('+(-yaw*57.2958)+')" fill="white" stroke="#020d17" stroke-width=".45"/>'
  $('deckRoute').innerHTML=icons
  $('zone').textContent=(rooms[sector(p)]?.[4]||'上层桥')+'  /  '+(p.y>=3.75?'02 层':'01 层')
  $('goal').textContent=tx[4]+'　'+tx[3]+'　'+Math.ceil(dist)+' m'
  $('switch').textContent=list.length>1?'T　切换目标　 · 　Tab　甲板图':'Tab　甲板图'
  const aim=new V()
  for(let [a,b,h] of route){
   let step=new V(a,h,b)
   if(aim.length()&&!nav.line(p,step))break
   aim.copy(step)
  }
  let rel=aim.sub(p),angle=Math.atan2(rel.x,-rel.z)+yaw
  let turn=Math.atan2(Math.sin(angle),Math.cos(angle))
  $('arrow').style.transform='rotate('+turn+'rad)'
  $('arrow').style.opacity=dist<2?'0':'1'
  $('pointer').textContent=dist<2?'':Math.abs(turn)>1.01?(turn>0?'向右转':'向左转'):rel.y>.6?'上行':rel.y<-.6?'下行':''
  return key
 }
 return {refresh,path,update}
}
