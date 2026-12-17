import * as T from 'three'
import {box,tube,group,texture} from './art'
import {casting,strut,pipe} from './industry'
import {finish} from './materials'
const frame=finish(0x2b3442),silver=finish(0x99b4bf),safety=finish(0xd77127,'paint')
const glass=new T.MeshStandardMaterial({color:0x74c8df,transparent:true,opacity:.27,depthWrite:false,roughness:.105,metalness:.4,side:T.DoubleSide})
const glint=new T.MeshBasicMaterial({color:0xb3f9ff,transparent:true,opacity:.55,depthWrite:false})
const display=new T.MeshBasicMaterial({map:texture(512,256,c=>{
 c.fillStyle='#051722';c.fillRect(0,0,512,256)
 for(let i=0;i<16;i++){c.fillStyle='#16384a';c.fillRect(14+32*i,54,1,168);c.fillRect(14,56+i*11,477,1)}
 c.fillStyle='#91eafa';c.font='bold 28px monospace';c.fillText('O₂    07  /  PURGE',19,36)
 for(let i=0;i<455;i++)c.fillRect(i+23,130+32*Math.sin(i*.043)+Math.sin(i*.27)*13,3,4)
 c.fillStyle='#ff7224';c.fillRect(417,18,70,16)
})})
function part(g,x,y,z,a=0){let p=group(g);p.position.set(x,y,z);p.rotation.y=a;return p}
function pane(g,pts){
 const path=new T.Shape()
 pts.forEach(([x,y],i)=>i?path.lineTo(x,y):path.moveTo(x,y))
 path.closePath()
 const mesh=new T.Mesh(new T.ExtrudeGeometry(path,{depth:.009,bevelEnabled:false}),glass)
 g.add(mesh)
 for(let i=0;i<pts.length;i++){
  const a=pts[i],b=pts[(i+1)%pts.length]
  strut(g,glint,[...a,.008],[...b,.008],.0036)
 }
}
export function salvage(g,index){
 let seed=329+index
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const sites=[
 [[49.19,72.6,1.31],[60.38,67.49,-.52]],[[51.84,44.8,.67],[60.42,42,-.82]],
 [[19.5,43.6,.62],[26,36,-1.57]],[[87.12,34.85,1.57],[95,45.52,-1.31]],
 [[51.3,12,1.57]],[[91.9,14.6,.86]],[[54.01,55.54,1.57]]
 ]
 for(const [x,z,a] of sites[index]||[]){
  const p=part(g,x,0,z,a)
  casting(p,frame,0,.29,0,1.25,.58,.48)
  casting(p,silver,0,.514,0,1.28,.072,.51)
  for(let s of [-1,1]){
   casting(p,frame,s*.583,1.29,0,.065,1.63,.098)
   for(let j=0;j<3;j++)box(p,safety,s*.583,1.86+j*.065,.054,.064,.03,.01)
   for(let j=0;j<8;j++)box(p,silver,s*.433,.13+j*.04,.244,.21,.014,.015)
  }
  casting(p,frame,0,2.095,0,1.26,.121,.14)
  box(p,'#8cd3eb',0,2.031,.035,.87,.01,.045)
  if(index===1&&x>55||index===3&&x>90){
   pane(p,[[-.55,.55],[-.55,2.035],[.55,2.035],[.55,.55]])
   for(let k=0;k<4;k++)box(p,silver,0,.72+.345*k,-.09,1.13,.023,.21)
   for(let k=0;k<11;k++){
    const h=.86+Math.floor(k/4)*.345,z=-.098,x=-.38+k%4*.25
    tube(p,k%3?silver:safety,x,h,z,.129,.25,.129)
    tube(p,frame,x,h+.131,z,.093,.049,.093)
    tube(p,'#4ca6af',x,h+.053,z,.133,.033,.133)
   }
   continue
  }
  const shardFrame=part(p,0,0,0)
  if(x>60)shardFrame.scale.x=-1
  pane(shardFrame,[[-.55,.55],[-.55,2.035],[.55,2.035],[.55,1.62],[.27,1.69],[.21,1.81],[-.19,1.65],[-.14,1.51],[-.37,1.37],[-.48,1.02],[-.26,.89],[-.29,.69]])
  pane(shardFrame,[[-.52,.55],[.55,.55],[.55,1.56],[.45,1.22],[.31,1.3],[.23,1.03],[.073,.79],[-.16,.865],[-.09,.621]])
  for(const [x,y] of [[-.37,1.37],[.23,1.03],[-.14,1.51]]){
   const sign=x>0?1:-1
   const mid=[x+.097*sign,y+.081,.012]
   strut(shardFrame,glint,[x,y,.012],mid,.003)
   strut(shardFrame,glint,mid,[x+.156*sign,y+.209,.012],.003)
   strut(shardFrame,glint,mid,[x+.169*sign,y+.043,.012],.002)
  }
  for(let i=0;i<34;i++){
   let w=.028+rand()**2*.214,h=.03+rand()*.106
   let q=part(p,(rand()-.5)*2.3,.019+rand()*.012,.31+rand()**2*2.07,rand()*6)
   q.rotation.x=-1.57
   pane(q,[[0,0],[w,.17*h],[w*.43,h],[-w*.1,h*.76]])
  }
  const instrument=part(p,-.03,.21,.26)
  casting(instrument,frame,0,.04,0,.61,.327,.095)
  box(instrument,display,0,.053,.051,.39,.203,1,new T.PlaneGeometry)
  for(let i=0;i<3;i++)tube(instrument,i===1?safety:silver,.248,-.041+i*.09,.071,.056,.046,.056).rotation.x=1.57
  pipe(p,frame,[[.24,.26,.34],[.39,.13,.56],[.311,.032,1.04],[.87,.038,1.26]],.014)
  const tools=part(p,.79,0,1.28,-.71)
  casting(tools,safety,0,.065,0,.573,.118,.416)
  casting(tools,frame,0,.113,0,.535,.067,.372)
  const lid=part(tools,0,.116,-.202);lid.rotation.x=-.36
  casting(lid,safety,0,.189,0,.573,.381,.054)
  casting(lid,frame,0,.186,.031,.528,.339,.028)
  for(let i=0;i<6;i++){
   const x=-.202+i*.08
   tube(lid,silver,x,.193,.059,.031,.248,.031)
   tube(lid,i%2?safety:frame,x,.126,.058,.047,.116,.047)
   tube(tools,silver,x,.16,.105,.038,.062,.038)
  }
  for(let i=0;i<4;i++){
   const q=part(p,-.72+.21*i,.041,.5+rand()*1.3,rand()*6)
   for(let s of [-1,1]){
    strut(q,silver,[0,0,0],[s*.039,0,.095],.023)
    strut(q,safety,[0,0,0],[-s*.039,0,-.15],.031)
   }
   tube(q,frame,0,0,0,.054,.035,.054)
   tube(q,silver,0,.018,0,.028,.009,.028)
  }
 }
}
