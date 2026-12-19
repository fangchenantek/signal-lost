import * as T from 'three'
import {V,texture,group,box} from './art'
import {ramps,within} from './layout'

const P=Math.PI,S=T.MathUtils.smoothstep,L=T.MathUtils.lerp
const plane=new T.PlaneGeometry(),mats=[]
const cold=new T.MeshStandardMaterial({color:0x35251b,roughness:.33})
function stain(id){
 if(mats[id])return mats[id]
 let seed=2819+id*31
 const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const drag=id>=4
 const map=texture(512,512,c=>{
  c.translate(256,256)
  const inks=['#263710e6','#526c0cf7','#74961af7','#9ebb27d1','#cbeb55d4']
  // Long brush marks along the skid. Leave dry gaps between the claw tracks.
  if(drag){
   for(let j=0;j<96;j++){
    const x=(j%3-1)*63+(r()-.5)*56,y=-222+r()*102,end=220-r()**4*323,w=.48+10*r()**4
    c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+21,y+66,x-23,end-47,x,end)
    c.lineTo(x+3*w,end-15);c.bezierCurveTo(x-23+w,end-47,x+21+w,y+66,x,y)
    c.fillStyle=inks[j%4];c.globalAlpha=.23+r()*.58;c.fill()
   }
  }else{
   // Asymmetric lobes, stringy fingers and fine satellite spray.
   for(let j=0;j<59;j++){
    c.save();c.rotate(j*2.399+r()*.46)
    const d=68+r()**2*153,w=4+r()*23
    c.fillStyle=inks[j%3];c.beginPath();c.moveTo(-36,-w)
    c.quadraticCurveTo(d*.46,-12,d,13);c.quadraticCurveTo(d*.66,7,18,w);c.fill()
    for(let k=0;k<9;k++){
     const x=d*.48+r()*(238-d*.48),y=r()*58-27,a=.62+10*r()**3
     c.beginPath();c.ellipse(x,y,a,.37*a+.47,.13,0,7);c.fillStyle=inks[k%4];c.fill()
    }
    c.restore()
   }
   for(let k=0;k<9;k++){
    c.beginPath()
    for(let j=0;j<=180;j++){
     const a=j*P/90,d=(108-7*k)*(1+.18*Math.sin(3*a+id)+.12*Math.cos(5*a)+.086*Math.sin(13*a+id)+.1*r())
     c.lineTo(d*Math.cos(a),d*.79*Math.sin(a))
    }
    c.closePath();c.globalAlpha=k?.51:.96;c.fillStyle=inks[[0,2,1,2,1,2,2,3,2][k]];c.fill()
    c.strokeStyle=k%2?'#cee95c88':'#1b2e07';c.lineWidth=.8+r();c.stroke()
   }
   c.globalAlpha=.6
   for(let i=0;i<130;i++){
    let a=r()*2*P,d=99*r(),b=1+5*r()**3
    c.beginPath();c.ellipse(d*Math.cos(a),.72*d*Math.sin(a),b,b*.69,a,0,7)
    c.strokeStyle='#344b09';c.stroke();c.beginPath();c.arc(d*Math.cos(a),.72*d*Math.sin(a),b,3.7,5);c.strokeStyle=inks[4];c.stroke()
   }
  }
 })
 return mats[id]=new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.009,roughness:.21,metalness:.09,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,alphaTest:.035})
}
export function spatter(p,x,y,z,id,width,length,yaw){
 const o=box(p,stain(id),x,y,z,width,length,1,plane)
 o.rotation.set(-P/2,yaw,0,'YXZ')
 return o
}

// Duplicate transforms only. Castes share their complex meshes and shader programs.
export function copyRig(b,living=false){
 const nodes=new Map(),passes=[]
 function visit(o){
  const a=o.clone(false)
  nodes.set(o,a)
  if(o.material?.isShaderMaterial)passes.push(a)
  if(o===b.eyes&&living)a.material=o.material.clone()
  if(!living){
   a.castShadow=false
   if(o.isSprite)a.visible=false
   else if(o.material?.isMeshBasicMaterial)a.material=cold
  }
  for(const k of o.children)if(living||!k.material?.isShaderMaterial)a.add(visit(k))
  return a
 }
 const g=visit(b.g)
 return {g,body:nodes.get(b.body),shell:nodes.get(b.shell),sack:nodes.get(b.sack),eyes:nodes.get(b.eyes),
  legs:b.legs.map(({leg,shin,s,j})=>({leg:nodes.get(leg),shin:nodes.get(shin),s,j})),size:b.size,kind:b.kind,
  outline:on=>{for(const a of passes)a.visible=on}}
}
const shade=texture(128,128,c=>{
 let t=c.createRadialGradient(64,64,0,64,64,64)
 t.addColorStop(0,'#000e');t.addColorStop(.42,'#000a');t.addColorStop(1,'#0000')
 c.fillStyle=t;c.fillRect(0,0,128,128)
})
const shadow=new T.MeshBasicMaterial({map:shade,depthWrite:false,transparent:true})
export function casualties(parent,burst,upper=false){
 const list=[]
 let serial=0
 function kill(b,eye,point,weapon,confine,record=null){
  const n=serial++,size=b.size
  const {g,body,legs,shell,sack}=copyRig(b)
  // The live rig's flat floor shadow must never rotate with the shell.
  for(const o of body.children)if(o.isMesh)o.visible=false
  const from=g.position.clone(),base=upper?8:from.y
  const ramp=!upper&&ramps.find(r=>within(r,from.x,from.z))
  const slope=ramp?-ramp[4]*Math.atan(4/9):0
  const yaw=g.rotation.y,sy=Math.sin(yaw),cy=Math.cos(yaw)
  const hit=point.clone().sub(from),side=hit.x*cy-hit.z*sy
  const sign=record?.sign??(Math.abs(side)>.052?Math.sign(side):n%2?-1:1)
  const blade=weapon===2,strong=weapon===3,leap=b.wind>0&&b.wind<.25
  const seed=record?.seed??Math.random()
  const air=from.y-base+size*body.position.y
  // Heavy armour tends to crumple. A cut sweeps sideways. A leaping body keeps its momentum.
  let mode=record?.mode??(air>1.7?[1,2,3,2][n%4]:leap?3:blade?1:b.kind==='ram'&&seed<.63?0:[0,1,2,3,1][(n+Math.floor(seed*3))%5])
  if(!record&&!blade&&!leap&&mode===list.at(-1)?.data.mode)mode=(mode+1+(seed>.63?1:0))%4
  let roll=record?.roll??sign*([.15,1.52,2.94,.4][mode]+.42*(seed-.5))
  const twist=record?.twist??sign*(.15+seed*.86+(blade?.42:0))
  const impulse=from.clone().sub(eye);impulse.y=0;impulse.normalize()
  const speed=b.kind==='dart'?.64:.25
  impulse.multiplyScalar((strong?1.45:.89)/size)
  impulse.x+=sy*(leap?1.63:speed)+sign*cy*(blade?1.23:.28)
  impulse.z+=cy*(leap?1.63:speed)-sign*sy*(blade?1.23:.28)
  const end=from.clone();end.y=base
  for(let j=0;j<9;j++)confine(end,impulse.x/9,impulse.z/9)
  // Prefer an unoccupied patch of deck when shooting successive enemies at one vent.
  if(!record&&list.length){
   const target=end.clone()
   function cost(p){
    let score=p.distanceToSquared(target)*.26+12*Math.max(0,1.48*size-Math.hypot(p.x-eye.x,p.z-eye.z))**2
    for(const row of list){
     if(row.retired)continue
     const v=row.data.end
     if(Math.abs(p.y-v[1])>1.6)continue
     const overlap=.97*(size+row.size)-Math.hypot(p.x-v[0],p.z-v[2])
     if(overlap>0)score+=overlap*overlap*9
    }
    return score
   }
   let best=cost(end)
   for(let j=1;j<=55&&best>.002;j++){
    const p=target.clone(),r=Math.sqrt(j/55)*2.22
    confine(p,Math.sin(2.4*j)*r,Math.cos(2.4*j)*r)
    if(p.distanceTo(new V(from.x,base,from.z))>2.56)continue
    const score=cost(p)
    if(score<best){best=score;end.copy(p)}
   }
  }
  if(record){from.fromArray(record.from);end.fromArray(record.end)}
  const frame=group(parent);frame.add(g);g.position.set(0,0,0)
  const ax=body.rotation.x,az=body.rotation.z+g.rotation.z
  g.rotation.z=0
  if(Math.abs(az-roll)>P)roll+=Math.sign(az-roll)*2*P
  const startY=body.position.y+(from.y-base)/size+.76*(Math.cos(az)-1),sp=shell.position.clone(),sr=shell.rotation.clone(),inflate=sack.scale.x
  const fall=Math.max(.37+size*.133+.09*seed,Math.sqrt(Math.max(0,2*air/14)))
  const rest=[.493,.638,.764,.53][mode]+(b.kind==='ram'?.089:0)
  const restPitch=[.18,.11,-.119,.27][mode]
  const up=new V(0,1,0).applyQuaternion(new T.Quaternion().setFromEuler(new T.Euler(restPitch,0,roll)).invert())
  const bends=legs.map(({leg,shin,s,j})=>{
   const low=mode===1&&s*sign<0,flat=mode===0||mode===3
   const fold=.82+.23*j+.21*Math.sin(j*3+s+seed*17)
   const z=flat?s*(-.27+.29*Math.sin(j+s+n)):low?s*1.25:-s*fold
   const yaw=s*((j-1)*(flat?.74:1.04)+.27*Math.cos(j+seed*12+s))
   const knee=flat?s*(.97+.22*Math.sin(j+n)):low?-1.11*s:-s*(.27+.23*j)
   // Solve once in thorax space. Score the shell-side knee and the distal spike
   // separately, so the lower legs fold against the deck instead of piercing it.
   const a=new T.Quaternion(),k=new T.Quaternion(),q=a.clone(),h=k.clone(),inv=q.clone()
   const e=new T.Euler(),normal=new V(),distal=new V()
   const hip=rest+up.dot(new V(leg.position.x,-.08,leg.position.z))
   let best=Infinity
   for(let i=-9;i<=9;i++){
    q.setFromEuler(e.set(.1*Math.sin(j+s),yaw,z+i*.147,'YXZ'))
    normal.copy(up).applyQuaternion(inv.copy(q).invert())
    const joint=hip+normal.dot(shin.position)
    const proximal=18*Math.max(0,.125-joint)**2+i*i*.0017
    if(proximal>=best)continue
    for(let t=-11;t<=11;t++){
     h.setFromEuler(e.set(s*.32*(1-j),0,knee+t*.149,'XYZ'))
     const toe=joint+normal.dot(distal.set(s*.393,-1.175,0).applyQuaternion(h))
     const cost=proximal+.0012*t*t+24*Math.max(0,.032-toe)**2+(low||flat?.168:0)*(toe-.047)**2
     if(cost<best){best=cost;a.copy(q);k.copy(h)}
    }
   }
   return {leg,shin,s,j,lp:leg.position.y,lq:leg.quaternion.clone(),sq:shin.quaternion.clone(),a,k}
  })
  const stainRoot=group(parent);stainRoot.rotation.x=slope
  const pool=spatter(stainRoot,0,.014+.0003*(n%16),0,n%4,1,1,seed*P*2)
  const occlusion=box(stainRoot,shadow,0,.011,0,2.39*size,2.67*size,1,plane);occlusion.rotation.x=-P/2
  const smear=spatter(parent,0,0,0,4+n%2,.79*size,1,Math.atan2(end.x-from.x,end.z-from.z))
  if(ramp)smear.visible=false
  const place=from.clone();place.y=base
  const tap=place.clone()
  let age=0,landed=false
  function tick(dt){
   if(age>fall+2.36)return
   age+=dt
   const t=Math.min(age/fall,1),late=Math.max(0,age-fall),bounce=Math.sin(Math.min(P,late*14))*Math.exp(-late*6)
   const blend=S(t,0,1),slide=1-(1-Math.min(1,age/(fall+.43)))**2.35
   frame.position.lerpVectors(place,end,slide);frame.rotation.x=slope*blend
   g.rotation.y=yaw+twist*slide
   const pitch=L(ax,restPitch,blend)+(mode===3?.57:-.27)*Math.sin(P*t)+bounce*.16
   body.rotation.set(pitch,0,L(az,roll,blend)+sign*bounce*.17)
   // Rotate around the thorax instead of flipping about the feet.
   body.position.set(0,-.76,0).applyQuaternion(body.quaternion)
   const height=L(.76+startY,rest,t*t)+Math.sin(P*t)*([.026,.185,.48,.12][mode]+(leap?.13:0))+.134*bounce
   body.position.y+=height;body.position.x-=.76*Math.sin(az)*(1-blend)
   shell.position.copy(sp).multiplyScalar(1-blend)
   shell.rotation.set(sr.x*(1-blend),sr.y*(1-blend),sr.z*(1-blend))
   sack.scale.setScalar(L(inflate,.91,blend))
   for(const l of bends){
    const w=S(age,fall*(.04+.064*l.j),fall+.156+.086*Math.sin(l.j+l.s))
    l.leg.position.y=L(l.lp,.68,w)
    l.leg.quaternion.slerpQuaternions(l.lq,l.a,w)
    l.shin.quaternion.slerpQuaternions(l.sq,l.k,w)
    l.shin.rotateZ(l.s*(.47*Math.sin(P*w)+.24*Math.sin(31*late+l.j*3+l.s)*Math.exp(-late*3.68)*S(late,0,.09)))
   }
   if(!landed&&t===1){
    landed=true;tap.copy(frame.position);tap.y+=.19*size
    if(!record)burst(tap,10,true,false,frame.position.y)
   }
   stainRoot.position.copy(frame.position)
   const spread=S(age,fall*.71,fall+1.18)
   pool.visible=spread>.001;pool.scale.set(3.14*size*spread,2.84*size*spread,1)
   smear.position.lerpVectors(place,frame.position,.5);smear.position.y+=.012
   smear.scale.y=place.distanceTo(frame.position)+.38*size
   smear.visible=!ramp&&height<1.24&&age>.081
   occlusion.visible=height<1.72
  }
  const data={sign,from:from.toArray(),end:end.toArray(),yaw,roll,twist,mode,seed,kind:b.kind}
  if(list.length===16)list.shift().remove()
  list.push({size,tick,frame,stainRoot,smear,data,occlusion,age:record?4:0,retired:false,sink:0,remove(){frame.removeFromParent();stainRoot.removeFromParent();smear.removeFromParent()}})
  tick(record?4:0)
  if(record?.retired)list[list.length-1].sink=1
 }
 return {kill,reset(){for(const a of list)a.remove();list.length=serial=0},
  update(dt,viewer=null){
   let shown=0
   for(let i=list.length-1;i>=0;i--){
    const a=list[i]
    a.age+=dt
    if(a.retired)continue
    a.tick(dt)
    const d=viewer?a.frame.position.distanceToSquared(viewer):0
    let packed=0
    if(a.age>1.9)for(let j=i+1;j<list.length;j++){
     const newer=list[j]
     if(!newer.retired&&a.frame.position.distanceToSquared(newer.frame.position)<10.24)packed++
    }
    // Chitin subsides into the pool. Keep the trail and the pool, with no
    // shared-material fading or extra shader permutations on a kill.
    if(a.sink||a.age>2.6&&(shown>=6||packed>=2||a.age>13&&d>100||a.age>38&&d>25)){
     a.sink=Math.min(1,a.sink+dt*.55)
     const v=S(a.sink,0,1)
     a.frame.scale.set(1-.31*v,1-.999*v,1-.31*v)
     a.occlusion.scale.set(2.39*a.size*(1-v),2.67*a.size*(1-v),1)
     if(a.sink===1){
      a.retired=true;a.data.retired=true;a.frame.removeFromParent();a.occlusion.removeFromParent()
      a.frame.clear();a.tick=null
     }
    }else shown++
    a.frame.visible=!a.retired&&d<24*24
   }
  },save:()=>list.map(a=>a.data)}
}
