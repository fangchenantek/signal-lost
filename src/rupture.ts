import * as T from 'three'
import {box,group,glow,batch,tube} from './art'
import {pipe,strut} from './industry'
import {finish} from './materials'
const iron=finish(0x372929),ceramic=finish(0x919398),soot=finish(0x160e11),copper=finish(0x944333)
function stream(n){return ()=>((n=Math.imul(n,1664525)+1013904223)>>>0)/4294967296}
// Bent double-sided pieces of plating with irregular torn edges.
function torn(rand){
 const pos=[],ids=[],uv=[]
 const n=7+Math.floor(rand()*5)
 for(let i=0;i<n;i++){
  const a=i*Math.PI*2/n,r=.44+.66*rand()
  pos.push(r*Math.sin(a),r*Math.cos(a),.39*rand()+.15*Math.cos(2*a));uv.push(Math.sin(a),Math.cos(a))
 }
 pos.push(0,0,-.13);uv.push(0,0)
 for(let i=0;i<n;i++)ids.push(n,(i+1)%n,i)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ids);geo.computeVertexNormals()
 return geo
}
export function fragmentField(p,menu){
 const rand=stream(menu?1789:881),pieces=[],chips=Array.from({length:17},()=>torn(rand))
 for(let i=0;i<(menu?223:164);i++){
  const d=menu?(i%5?11+rand()*13:3+rand()*4):6+rand()*12
  const x=(rand()-.5)*d*2.39,y=(rand()-.5)*d*1.4
  const r=(.0012+.019*rand()**5)*d
  const m=i%7===1?copper:i%6?ceramic:iron
  const shard=box(p,m,x,y,-d,r,r*(.14+rand()*.66),r*.72,chips[i%17])
  shard.rotation.set(6*rand(),6*rand(),6*rand())
  if(i%13===0){
   const o=group(p);o.position.copy(shard.position);o.rotation.copy(shard.rotation);o.scale.setScalar(.026+r)
   if(i%2){
    box(o,m,0,0,0,1,1,1,new T.TorusGeometry(.69,.052,6,22,3.8))
    box(o,iron,0,0,.22,1,1,1,new T.TorusGeometry(.69,.048,6,22,3.55))
    for(let j=0;j<6;j++)strut(o,m,[.69*Math.sin(j*.5),.69*Math.cos(j*.5),0],[.69*Math.sin(j*.5),.69*Math.cos(j*.5),.24],.036)
   }else{
    for(const h of [-.19,.19])strut(o,m,[-1,h,0],[1,h,.1],.042)
    for(let j=0;j<5;j++)strut(o,iron,[j*.4-1,-.19,0],[j*.4-.6,.19,.1],.032)
   }
   batch(o);pieces.push(o)
  }
 }
 batch(p)
 return t=>pieces.forEach((o,i)=>o.rotation.set(i+t*.19,t*(i%3-.71)*.41,i+t*.12))
}
export function rupture(ship){
 const rand=stream(925),rig=group(ship),hulls=group(rig)
 // Recessed service runs follow the ship's longitudinal stringers.
 function seam(x,y,z,length,tilt,twist,hot){
  const bay=group(hulls)
  bay.position.set(x,y,z);bay.rotation.set(tilt,twist,.035)
  const h=.17*length
  box(bay,soot,0,0,0,length,h,.078)
  for(let s of [-1,1]){
   let end=-.49*length
   for(let i=0;i<7;i++){
    const len=length*(i===6?.49-end/length:.098+rand()*.06)
    const lip=box(bay,i%4===0?ceramic:iron,end+len/2,s*h*(.45+rand()*.22),.042,len,.036+rand()*.035,.048)
    lip.rotation.set(s*rand()*.31,rand()*.11,(rand()-.5)*.19)
    end+=len
   }
  }
  for(let i=0;i<11;i++){
   const u=(i-5)*length*.089
   if(i!==6&&i!==7)box(bay,i%3?iron:soot,u,0,.046,.023,h*.86,.024).rotation.z=.19*rand()
  }
  pipe(bay,copper,[[-length*.48,.02,.067],[-length*.22,.032,.069],[.05,.008,.073],[length*.22,-.031,.085],[length*.36,-.014,.048]],.011)
  if(hot){
   pipe(bay,'#f57532',[[-.31,-.044,.067],[-.24,-.036,.071],[-.102,-.042,.073]],.007)
   box(bay,'#ffab62',.176,.018,.063,.071,.013,.009)
   glow(bay,0xff5715,-.19,-.029,.084,.73,.23,.6)
  }
  batch(bay)
 }
 seam(-1.69,.216,2.085,1.59,-.53,.16,true)
 seam(.54,.896,.75,.961,-.78,0,false)
 // Short sheared mounts and a loose cable at the missing radiator root.
 for(const x of [-2.53,-1.88,-1.08]){
  const z=2.09-(x+1.9)*.16
  strut(hulls,iron,[x,.12,z],[x-.047,.36,z+.145],.029)
  strut(hulls,ceramic,[x-.047,.36,z+.145],[x-.17,.38,z+.18],.017)
 }
 pipe(hulls,soot,[[-2.55,.36,2.35],[-2.28,.16,2.42],[-2,.18,2.36],[-1.93,.35,2.23]],.015)
 batch(hulls)
 const red=new T.PointLight(0xff3d0b,1,2.9);red.position.set(-1.61,.89,2.54);rig.add(red)
 const leak=glow(rig,0xacdeff,.19,1.67,.38,2.42,.29,.39)
 const flash=glow(rig,0xe5ffff,-1.82,.278,2.221,1.16,.064)
 const count=247,xyz=new Float32Array(count*3),colors=new Float32Array(count*3),geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(xyz,3));geo.setAttribute('color',new T.BufferAttribute(colors,3))
 const sparks=new T.Points(geo,new T.PointsMaterial({vertexColors:true,size:.029,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
 sparks.frustumCulled=false;rig.add(sparks)
 ship.userData.distress=t=>{
  const short=Math.pow(Math.max(0,Math.sin(t*2.89)),15)*(.5+.49*Math.cos(t*67))
  red.intensity=.21+.08*Math.sin(10*t)+short*1.9
  flash.material.opacity=short*.48;leak.material.rotation=2.11;leak.material.opacity=.31+.14*Math.cos(t*3)
  for(let i=0;i<count;i++){
   const u=(i*.618+t*(.21+.13*Math.sin(i)**2))%1,k=i*3,hot=i%5===0
   const dist=u*(hot?1.26:1.93)
   xyz[k]=(hot?-1.7:.42)-dist*(.74+.46*Math.sin(i*17))
   xyz[k+1]=(hot?.34:1.1)+dist*((hot?.15:1.17)+.33*Math.cos(i*7))
   xyz[k+2]=(hot?2.21:.55)+dist*((hot?.82:0)+.38*Math.sin(i*5))
   const v=(1-u)**2*(hot?.98:.56)
   colors[k]=hot?2*v:.38*v;colors[k+1]=hot?v*.41:.7*v;colors[k+2]=hot?.044*v:v
  }
  geo.attributes.position.needsUpdate=geo.attributes.color.needsUpdate=true
 }
}
