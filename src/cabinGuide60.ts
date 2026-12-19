import * as T from 'three'
import {walk41} from './route41'

// Standing positions belong to the authored walk. They describe where an
// instrument can actually be reached, distinct from the geometry behind it.
const stops=new Map(walk41.filter(a=>a[2]).map(a=>[a[2],a]))
export function stop60(s,h:number){
 if(h<4)return s.logged?'lift':'log'
 if(h>11)return s.trail?'hoist':s.aligned?'beam':'jog'
 if(!s.logged)return 'lift'
 if(!s.found)return 'locker'
 if(!s.seen)return 'ice'
 if(!s.seal)return 'seal'
 if(!s.trail)return 'hoist'
 if(!s.rebuilt)return 'holo'
 if(!s.analyzed)return 'plots33'
 if(!s.observed)return 'micro'
 if(!s.traced)return 'trace'
 if(!s.archive)return 'tape'
 if(!s.gate33)return 'pass'
 if(!s.clear33)return 'defend'
 if(!s.proof)return 'label'
 if(!s.bridge34)return 'gate34'
 if(!s.drained52&&!s.clean35)return 'pump'
 if(!s.bulk35)return 'bulk35'
 if(!s.ident34)return 'radio34'
 if(!s.power34)return 'bus34'
 if(!s.turned34)return 'turn34'
 if(!s.caught34)return 'fly34'
 return s.sealed34?'pod':'seal34'
}
type Coord=[number,number]
// A bounded flood over the real walkability function. Doors that open on
// approach may be anticipated. Pressure seals and deck boundaries may not.
export function course60(x:number,z:number,tx:number,tz:number,allowed:(x:number,z:number)=>boolean){
 function clear(x:number,z:number,X:number,Z:number){
  const n=Math.ceil(Math.hypot(X-x,Z-z)*10)
  for(let i=1;i<=n;i++)if(!allowed(x+(X-x)*i/n,z+(Z-z)*i/n))return false
  return true
 }
 const target:Coord=[tx,tz]
 if(clear(x,z,tx,tz))return [target]
 const W=428,H=180
 const prev=new Int32Array(W*H),queue=new Int32Array(W*H)
 const at=(a,b)=>Math.round(4*(b+32))*W+Math.round(4*(a+7))
 const point=(k):Coord=>[(k%W)*.25-7,(k/W|0)*.25-32]
 const start=at(x,z),finish=at(tx,tz)
 let best=start,cost=(x-tx)**2+(z-tz)**2
 queue[0]=start;prev[start]=-1
 const dirs=[-1,1,W,-W]
 route:for(let i=0,n=1;i<n;i++){
  const a=queue[i]
  for(const d of dirs){
   const b=a+d
   if(b<=0||b>=W*H||prev[b])continue
   const [X,Z]=point(b)
   if(!allowed(X,Z)){prev[b]=-2;continue}
   prev[b]=a;queue[n++]=b
   const r=(X-tx)**2+(Z-tz)**2
   if(r<cost){best=b;cost=r}
   if(b===finish)break route
  }
 }
 const raw:Coord[]=[]
 if(cost<.28&&clear(...point(best),tx,tz))raw.push(target)
 for(let k=best;k!==start&&k>0;k=prev[k])raw.push(point(k))
 const answer:Coord[]=[]
 for(let i=raw.length-1;i>=0;){
  let j=i
  while(j>0&&clear(x,z,...raw[j-1]))j--
  const q=raw[j]
  if(Math.hypot(q[0]-x,q[1]-z)>.025)answer.push(q)
  ;[x,z]=q;i=j-1
 }
 return answer
}

export function cabinGuide(scene:T.Scene,ui:HTMLElement,tone:Function,walk:(x:number,z:number)=>boolean){
 let on=false,stage='',route:Coord[]=[],xp=0,zp=0,dist=0,next:Coord=[0,0]
 const tag=document.createElement('div');tag.id='lead60';tag.hidden=true
 tag.innerHTML='<i>↑</i><span></span>'
 const arrow=tag.querySelector('i'),word=tag.querySelector('span')
 ui.append(tag)
 const symbol=new T.BufferGeometry()
 symbol.setAttribute('position',new T.Float32BufferAttribute([
  -.139,0,.069,0,0,-.081,.139,0,.069,.116,0,.11,0,0,-.006,-.116,0,.11
 ],3))
 symbol.setIndex([0,1,4,4,5,0,1,2,3,3,4,1])
 const paint=new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:T.DoubleSide})
 const marks=new T.InstancedMesh(symbol,paint,24),dummy=new T.Object3D(),color=new T.Color()
 marks.frustumCulled=false
 const ring=new T.Mesh(new T.RingGeometry(.289,.317,48),new T.MeshBasicMaterial({color:0xffc47d,side:T.DoubleSide,transparent:true,depthWrite:false}))
 ring.rotation.x=-Math.PI/2
 // Show a faint echo on obstructing debris, only as far as the first
 // unobstructed stretch of walkable floor. Never reveal a route around a corner.
 const ghost=new T.InstancedMesh(symbol,paint.clone(),10)
 ghost.frustumCulled=false;ghost.renderOrder=4
 ghost.material.depthFunc=T.GreaterDepth;ghost.material.opacity=.41
 ghost.instanceMatrix=marks.instanceMatrix
 scene.add(marks,ring,ghost)
 function hide(){ghost.visible=marks.visible=ring.visible=false;tag.hidden=true}
 function reset(){on=false;stage='';route=[];hide()}
 reset()
 function toggle(){
  on=!on;stage='';tone(on?413:680,.131,on?927:364,.044,'triangle')
  if(!on)reset()
 }
 function update(x:number,z:number,h:number,yaw:number,t:number,s,near:string,visible:boolean){
  if(!visible||!on){hide();return}
  const id=stop60(s,h)
  const [X,Z,,tx,tz]=id==='pump'?[48.8,-11.1,'',48.8,-13]:id==='defend'?[25.14,-8.71,'',33,-8.7]:stops.get(id)
  if(id!==stage||Math.hypot(x-xp,z-zp)>.55){
   xp=x;zp=z;stage=id
   route=course60(x,z,X,Z,walk)
  }
  const d=Math.hypot(x-X,z-Z)
  const action=near===id||id==='beam'&&near==='jog'||id==='pod'||id==='plots33'&&z>4.774&&Math.abs(x-17.55)<3.8
  const look=d<.53||action
  const k=id==='plots33'?'R':id==='label'||id==='beam'?'Q':'E'
  next=look?[tx,tz]:route.find(a=>Math.hypot(x-a[0],z-a[1])>.38)??[X,Z]
  const theta=Math.atan2(next[0]-x,z-next[1])+yaw
  let a=x,b=z,n=0,step=.38
  dist=0
  for(const [gx,gz] of route){
   const dx=gx-a,dz=gz-b,len=Math.hypot(dx,dz)
   if(len<.001)continue
   const heading=Math.atan2(-dx,-dz)
   while(n<24&&step<len){
    const f=step/len
    dummy.position.set(a+dx*f,h+.061,b+dz*f)
    dummy.rotation.set(0,heading,0)
    const light=Math.pow(.5+.5*Math.cos((dist+step)*1.7-5.81*t),4)
    dummy.scale.setScalar(.898+.24*light)
    dummy.updateMatrix();marks.setMatrixAt(n,dummy.matrix)
    marks.setColorAt(n++,color.setRGB(.076+.62*light,.66+.34*light,.51+.39*light))
    step+=.62
   }
   dist+=len;step-=len;a=gx;b=gz
  }
  marks.count=n;marks.visible=n>0&&!look
  const leg=route[0]?Math.hypot(route[0][0]-x,route[0][1]-z):0
  ghost.count=Math.min(n,10,Math.max(0,Math.ceil((leg-.38)/.62)))
  ghost.instanceColor=marks.instanceColor
  ghost.visible=marks.visible&&ghost.count>0&&h===8&&s.clear33&&x>21&&x<80
  marks.instanceMatrix.needsUpdate=true
  if(marks.instanceColor)marks.instanceColor.needsUpdate=true
  ring.visible=d<11&&!s.sealed34
  ring.position.set(X,h+.052,Z);ring.scale.setScalar(1+.094*Math.sin(t*3.28))
  ring.material.opacity=.68+.29*Math.cos(t*3.28)
  tag.hidden=false;tag.classList.toggle('at60',!!action)
  arrow.style.transform='rotate('+theta+'rad)'
  arrow.textContent=action?'✓':'↑'
  if(action)arrow.style.transform=''
  word.textContent=action?k+'   /   '+(id==='plots33'?'分析分层光谱':'操作'):look?'面向设备':(Math.cos(theta)<-.69?'转身　':'')+Math.max(1,Math.round(dist||d))+' m'
 }
 return {update,toggle,reset,hide,get active(){return on},text:()=>on?{stage,waypoint:next,distance:dist,corners:route,visible:!tag.hidden}:undefined}
}
