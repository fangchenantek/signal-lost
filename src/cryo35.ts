import * as T from 'three'
import {V,box,texture,tube,glow} from './art'
import {at,bevel,pipe,face,print,flatten,steel,black,ice,cream,amber} from './atelier'
const P=Math.PI,S=T.MathUtils.smoothstep
export function recovery(scene){
 const station=at(scene,56,0,73.88,.64),bed=at(station,0,0,-.54)
 const fixed=at(station,0,0,0)
 const frost=texture(512,512,(c,w,h)=>{
  let v=c.createLinearGradient(0,0,w,0)
  for(let [x,a] of [[0,.75],[.18,.14],[.58,.04],[1,.58]])v.addColorStop(x,'rgba(177,223,245,'+a+')')
  c.fillStyle=v;c.fillRect(0,0,w,h)
  for(let i=0;i<2700;i++){
   let x=Math.random()*512,y=Math.random()*512,r=1+Math.random()**6*5
   c.beginPath();c.ellipse(x,y,r,r*1.35,.08,0,7);c.fillStyle='#dbfdff24';c.fill()
   c.beginPath();c.arc(x,y,r,.3,1.7);c.strokeStyle='#f3ffff70';c.stroke()
  }
 })
 const glass=new T.MeshPhysicalMaterial({map:frost,color:0xaddaf0,transparent:true,opacity:.66,side:T.DoubleSide,depthWrite:false,roughness:.14,metalness:.36})
 const lids=[]
 for(const s of [-1,1]){
  for(const x of [.32,.474]){
   bevel(fixed,black,x*s,.008,1.01,.082,.013,4.97,.004)
   box(fixed,steel,x*s,.017,1.01,.042,.012,4.97)
  }
  for(let j=0;j<24;j++)box(fixed,j%4?steel:amber,s*.395,.016,-1.44+.2*j,.081,.012,.033)
  bevel(bed,cream,s*.604,.448,0,.149,.423,2.336,.063)
  box(bed,black,s*.53,.602,0,.061,.103,2.3)
  for(let j=-2;j<=2;j++){
   bevel(bed,steel,s*.613,.43,j*.46,.167,.28,.36,.026)
   box(bed,j===1?amber:ice,s*.512,.637,j*.46,.017,.026,.33)
   tube(bed,black,s*.604,.649,j*.46,.105,.052,.105)
  }
  const lid=at(bed,s*.595,.627,0)
  lids.push([lid,s])
  const pts=a=>[s*(-.595+.595*Math.cos(a)),.622*Math.sin(a)]
  const v=[],uv=[],idx=[]
  for(let i=0;i<=22;i++)for(let j=0;j<2;j++){
   const a=i*P/44
   v.push(...pts(a),2.27*j-1.135);uv.push(i/22,j)
   const k=i*2
   if(i&&j)idx.push(k-2,k,k+1,k+1,k-1,k-2)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals()
  lid.add(new T.Mesh(geo,glass))
  for(const z of [-1.13,.121,1.13]){
   const path=Array.from({length:17},(_,i)=>[...pts(i*P/32),z])
   pipe(lid,black,path,.031);pipe(lid,ice,path.map(([x,y,z])=>[x,y-.022,z]),.008)
  }
  bevel(lid,steel,-s*.578,.619,0,.034,.038,2.32,.008)
  for(let j=-1;j<=1;j++)bevel(lid,black,-s*.57,.617,.74*j,.052,.061,.18)
  flatten(lid)
 }
 bevel(bed,black,0,.266,0,1.144,.42,2.32,.107)
 for(let i=-4;i<=4;i++)bevel(bed,0x344555,0,.49,.236*i,.994,.106,.224,.048)
 const display=at(bed,-.198,1.354,-.989,.32)
 display.rotation.order='YXZ';display.rotation.x=.13
 bevel(display,black,0,0,0,.424,.251,.044)
 print(display,'07   /   复温完成',0,.065,.023,.374,.06,ice,'#071523')
 print(display,'独立供电     •     正常',0,.005,.023,.374,.051,'#abffe6','#071523')
 print(display,'S-02     转运待命',0,-.056,.023,.374,.059,amber,'#071523')
 pipe(bed,steel,[[-.45,.56,-.27],[-.467,1.13,-.817],[-.198,1.354,-1.044]],.018)
 const dock=at(fixed,0,0,3.02,P)
 for(let s of [-1,1]){
  bevel(dock,steel,.86*s,.675,0,.19,1.36,.384)
  for(let i=0;i<6;i++)box(dock,ice,.86*s,.34+i*.141,.201,.077,.026,.02)
 }
 print(dock,'07    /    密封转运    ›    S-02',0,1.44,0,1.912,.242,ice,'#0e1c2b')
 const wall=at(scene,56,1.48,77.62,P)
 bevel(wall,black,0,0,0,2.72,1.41,.24)
 print(wall,'应急转运    /    CRYO  07',0,.455,.129,2.36,.218,ice)
 print(wall,'密封床    →    升降机    →    S-02',0,.14,.129,2.41,.204)
 print(wall,'失压   /   舰体解体   /   一级弃舰令',0,-.177,.13,2.2,.154,ice)
 print(wall,'独立供电     •     安全联锁在线',0,-.43,.13,2,.129,'#a7ffce')
 flatten(wall);flatten(fixed)
 // Rack the empty bed behind the player during the cut to the lifeboat.
 return (t)=>{
  const awake=t<0||t>=23.7
  bed.position.z=awake?1.69:-.54
  display.visible=true
  for(const [lid,s] of lids)lid.rotation.z=-s*1.48*(awake?1:S(t,17.35,20.62))
  station.visible=t<0||t>=14.98
 }
}
