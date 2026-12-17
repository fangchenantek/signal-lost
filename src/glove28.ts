import * as T from 'three'
import {V,box,batch,group,orb,tube,texture} from './art'
import {emblem} from './brand'
import {sweep,cord,cap,surfaces,stud} from './metal27'
import {tile} from './shell25'

// All coordinates are in the local art space of the prop. The padded fingers share
// a continuous inner lining; individual hard pads sit above the knuckle creases.
export function digits(p){
 const {textile,rubber,slate,ink,steel,bronze}=surfaces()
 return (path,width,normal,thumb=false)=>{
  const points=path.map(a=>new V(...a))
  cord(p,textile,path,width*.46,16)
  for(let i=0;i<points.length;i++){
   const tip=i===points.length-1
   const a=points[i],w=width*(tip?.92:1)
   orb(p,tip?rubber:textile,a.x,a.y,a.z,w,w*.98,w)
   if(tip)break
   const dir=points[i+1].clone().sub(a)
   const n=new V(...normal[i]).normalize(),run=dir.clone().normalize()
   const cross=new V().crossVectors(run,n).normalize()
   n.crossVectors(cross,run).normalize()
   const basis=new T.Matrix4().makeBasis(cross,run,n)
   const length=dir.length(),mid=a.clone().addScaledVector(dir,.5)
   function layer(m,w,h,d,z,offset=0){
    const o=tile(p,m,0,0,0,w,h,d,.235)
    o.position.copy(mid).addScaledVector(n,z).addScaledVector(run,offset)
    o.quaternion.setFromRotationMatrix(basis)
   }
   layer(rubber,w*.95,length*.99,w*.73,0)
   layer(ink,w*.93,length*.92,w*.31,w*.34)
   layer(i===1||thumb&&i===2?steel:slate,w*.79,length*.77,w*.23,w*.465)
   layer(i===0&&thumb?bronze:ink,w*.55,2.3,1.8,w*.589,length*.19)
   if(length>31)layer(rubber,w*.5,1.4,1.5,w*.588,length*.05)
  }
 }
}
export function supportGlove(parent,arc,near=false){
 const p=group(parent),{rubber,textile,ink,steel,bronze,slate,dark}=surfaces()
 const finger=digits(p)
 const z=arc?-246:-256
 // Palm, hypothenar cushion and web of the thumb are three interlocking volumes.
 sweep(p,textile,[[z-72,29,18,-120,-29],[z-59,63,36,-114,-32],[z-23,85,46,-110,-54],[z+32,91,47,-109,-59],[z+77,73,49,-111,-90],[z+108,46,41,-117,-116]],20,.79)
 orb(p,rubber,-109,-79,z+33,112,113,133)
 orb(p,textile,-114,-97,z+72,126,127,120)
 cap(p,slate,-157,-85,z+44,27,70,89,10).rotation.set(.28,.31,-.28)
 for(let i=0;i<3;i++)tile(p,dark,-172,-94+i*12,z+44,47,7,5).rotation.y=-1.57
 // The four fingers have unequal lengths and lie on the far side of the silhouette.
 for(let i=0;i<4;i++){
  const v=z-58+i*38,top=[-6,5,1,-21][i],x=[72,73,71,65][i]
  finger([[-5,-127,v],[42,-112,v-2],[x,-76,v-3],[x+6,-37,v-6],[x-1,top,v-7]],i===3?33:37,
    [[.25,-1,0],[.86,-.54,0],[1,0,0],[1,.23,0]])
 }
 finger([[-124,-76,z+71],[-137,-28,z+32],[-117,15,z-6],[-91,35,z-48],[-74,34,z-79]],48,
  [[-1,.48,.33],[-1,.46,.42],[-.91,.63,.28],[-.82,.84,.12]],true)
 // Raised metacarpal guard and a seam below the thumb.
 cord(p,bronze,[[-161,-76,z+75],[-169,-60,z+41],[-156,-46,z+12]],3.4)
 cap(p,steel,-142,-54,z+46,31,16,56,5).rotation.set(.47,.18,.51)
 const sleeve=group(p)
 sleeve.position.set(-118,-112,z+93)
 sleeve.rotation.set(.48,-.66,.23)
 for(let j=0;j<5;j++){
  const d=132+j*4
  tube(sleeve,j===3?bronze:j===4?slate:rubber,0,0,1+9*j,d,9,d*.88).rotation.x=1.571
 }
 if(near){
  sweep(sleeve,ink,[[28,68,60],[95,75,69],[284,91,82],[614,101,93],[790,94,87]])
  for(let j=0;j<7;j++){
   const d=144+j*3
   tube(sleeve,j===5?steel:rubber,0,0,44+j*12,d,10,d*.92).rotation.x=1.571
  }
  sweep(sleeve,slate,[[108,79,72],[126,89,78],[254,97,86],[282,93,81],[338,82,78],[370,76,70]],12,.55)
  for(let s of [-1,1]){
   cap(sleeve,dark,s*67,50,191,35,52,157,9)
   cap(sleeve,slate,s*77,43,181,21,45,123,7)
   cap(sleeve,steel,s*77,47,123,20,46,16,4)
   for(let j=0;j<3;j++)cap(sleeve,ink,s*82,61,155+j*17,12,12,9,2)
   stud(sleeve,s*69,78,235,11)
   cord(sleeve,bronze,[[s*40,61,101],[s*55,77,139],[s*55,83,258],[s*43,82,292]],3)
  }
  cap(sleeve,ink,0,74,199,117,37,154,8)
  cap(sleeve,steel,0,92,199,106,8,144,4)
  cap(sleeve,dark,0,97,199,98,7,140)
  const map=texture(384,512,c=>{
   c.fillStyle='#041620';c.fillRect(0,0,384,512)
   c.fillStyle='#62ecec';c.fillRect(17,20,350,6)
   c.font='bold 33px monospace';c.fillText('EVA   //   01',29,77)
   for(let j=0;j<6;j++){
    c.fillStyle=j===0?'#ffaf65':'#5ddadd'
    c.fillRect(32,110+j*42,312,26)
    c.fillStyle='#0d5261';c.fillRect(300,110+j*42,4,26)
   }
   emblem(c,20,392,82);c.fillStyle='#e4e9e8';c.font='bold 39px Microsoft YaHei';c.fillText('易玖智能科技',111,450,255)
  })
  box(sleeve,new T.MeshBasicMaterial({map}),0,101,199,91,129,1,new T.PlaneGeometry).rotation.x=-1.571
  for(let j=0;j<5;j++)tube(sleeve,j===2?bronze:rubber,0,0,318+j*16,178,14,163).rotation.x=1.571
  cap(sleeve,dark,0,51,483,154,94,212,21)
 }
 batch(p);batch(sleeve)
 return p
}

export function swordGlove(grip){
 const p=group(grip),{rubber,textile,ink,slate,bronze,steel}=surfaces()
 p.scale.setScalar(.001)
 const finger=digits(p)
 orb(p,textile,50,-96,0,94,156,117)
 orb(p,rubber,55,-131,39,98,94,95)
 // Palm and four folded fingers are anchored to the same animated hand space.
 for(let i=0;i<4;i++){
  const y=-42-i*31,r=i===3?27:30
  finger([[50,y,-21],[21,y-1,-49],[-24,y-2,-47],[-51,y-2,-15],[-47,y,22],[-19,y-1,43]],r,
   [[.8,0,-1],[0,0,-1],[-1,0,-1],[-1,0,0],[-.67,0,.86]])
 }
 orb(p,textile,29,-91,48,76,101,56)
 finger([[62,-116,43],[50,-79,63],[20,-50,69],[-17,-46,62],[-36,-54,44]],37,
  [[.7,0,1],[.1,.4,1],[0,.18,1],[-.6,0,1]],true)
 tile(p,ink,93,-96,0,84,109,23,.25).rotation.y=1.571
 tile(p,slate,105,-96,0,70,91,12,.26).rotation.y=1.571
 for(let i=0;i<3;i++)tile(p,i===1?bronze:rubber,112,-80-i*14,0,46,6,3).rotation.y=1.571
 for(let i=0;i<3;i++)tile(p,i?slate:ink,28,-111-i*13,73-i*2,47,10,9).rotation.z=.09
 // The fabric bridges the back of the palm into the rotating cuff.
 const boot=sweep(p,textile,[[-64,52,46],[-42,55,47],[-16,53,49],[2,50,47],[19,46,44]],24,.83)
 boot.position.set(83,-182,66)
 boot.quaternion.setFromUnitVectors(new V(0,0,1),new V(.045,-.108,.052).normalize())
 orb(p,rubber,83,-182,66,96,91,93)
 for(let i=0;i<3;i++){
  const o=cap(p,i===1?slate:ink,74+i*3,-143-i*10,93+i*5,49,8,12,3)
  o.rotation.set(-.48,.24,.27)
 }
 cap(p,slate,116,-131,52,26,48,53,7).rotation.set(.4,-.55,.21)
 cap(p,bronze,125,-128,59,12,10,35,3).rotation.y=-.55
 batch(p)
}
export function armShell(arm){
 const p=group(arm),{rubber,ink,dark,steel,bronze,slate}=surfaces()
 // This local Z axis follows the wrist-to-elbow transform.
 p.scale.set(.001,.001,1/430)
 p.rotation.x=-Math.PI/2
 sweep(p,rubber,[[-11,42,41],[9,46,45],[68,54,51],[114,66,61],[316,78,72],[435,91,87]],24,.93)
 sweep(p,slate,[[86,73,69],[112,79,75],[285,95,83],[374,92,80],[383,84,77]],12,.57)
 for(let i=0;i<8;i++){
  const r=112+i*5
  tube(p,i===2?bronze:i===0||i===5?steel:ink,0,0,9+i*11,r,8.5,r*.95).rotation.x=1.571
 }
 for(let j=0;j<5;j++){
  const a=j*2*Math.PI/5
  const g=group(p);g.rotation.z=a
  tile(g,dark,0,74,196,67,24,170)
  tile(g,bronze,0,72,102,58,9,13)
  cap(g,slate,0,88,191,59,11,141)
  for(let k=0;k<3;k++)tile(g,k===1?'#5beee7':ink,0,95,151+k*13,36,4,7)
  stud(g,0,94,235,11)
  batch(g)
 }
 batch(p)
}
