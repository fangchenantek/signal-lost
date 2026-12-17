import * as T from 'three'
import {batch,box,group} from './art'
import {exhibit as base} from './gear26'
import {cap,sweep,stud,surfaces,cord} from './metal27'

function windowFrame(body,arc,socket,light){
 const {gold,steel,slate,ink,dark,bronze,pearl}=surfaces()
 const p=group(socket||body)
 if(socket)p.scale.setScalar(.001)
 else p.position.set(0,arc?168:186,arc?46:2)
 cap(p,ink,0,-82,0,119,32,135,7)
 cap(p,slate,0,-74,0,136,17,122,4)
 cap(p,dark,0,-63,0,118,29,98,6)
 const points=[[-62,-48],[-70,14],[-41,54],[41,54],[70,14],[62,-48],[-62,-48]]
 if(arc){
  for(let i=0;i<6;i++){
   const [x,y]=points[i],[X,Y]=points[i+1],a=Math.atan2(Y-y,X-x)
   for(const [m,z,w,d,scale] of [[ink,0,14,68,1.09],[steel,-28,13,12,1.14],[slate,0,11,38,1.22],[gold,24,8,6,1.16],[dark,33,12,13,1.12],[steel,39,4,3,1.07]] as const){
    cap(p,m,(x+X)*scale/2,(y+Y)*scale/2,z,scale*Math.hypot(Y-y,X-x)+6,w,d,Math.min(2,d*.3)).rotation.z=a
   }
  }
  cap(p,pearl,0,68,-1,69,8,46)
  for(let s of [-1,1]){
   cap(p,slate,78*s,-24,4,22,61,87,6).rotation.z=-s*.124
   stud(p,78*s,-14,48,14,'back')
   cap(p,light,75*s,-33,48,9,4,2,1)
   cap(p,light,56*s,42,40,15,3,2,1).rotation.z=-s*.95
  }
 }else{
  for(const [m,z,r,w] of [[steel,-46,70,6],[dark,-36,70,9],[gold,-28,72,6],[ink,-9,72,13],[ink,9,72,13],[slate,21,75,9],[bronze,29,72,7],[dark,35,68,7],[gold,41,65,2],[steel,40,74,3]] as const)
   box(p,m,0,0,z,1,1,1,new T.TorusGeometry(r,w,10,56))
  for(let i=-6;i<=6;i++){
   const a=i*.364
   const x=Math.sin(a),y=Math.cos(a)
   cap(p,i%3?slate:dark,x*83,y*83,-4,27,11,72,4).rotation.z=-a
   if(!(i%3)){stud(p,x*75,y*75,41,10,'back')
    cap(p,light,x*69,y*69,43,11,3,2,1).rotation.z=-a}
  }
 }
 for(let s of [-1,1]){
  stud(p,s*54,-74,61,10,'back')
  cap(p,light,s*37,-72,62,14,3,2,1)
 }
 batch(p)
 if(!socket){
  const glass=new T.MeshBasicMaterial({color:arc?0x51cbef:0xee9833,opacity:.32,transparent:true,side:T.DoubleSide})
  box(p,glass,0,0,2,1,1,1,arc?new T.ShapeGeometry(new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)))):new T.CircleGeometry(64,56))
 }
}
function design(p,arc,socket){
 const {pearl,steel,gold,bronze,dark,slate,ink}=surfaces()
 const light=arc?'#68ebff':'#ffb145'
 const edge=arc?pearl:bronze
 windowFrame(p,arc,socket,light)
 const tip=arc?-686:-610
 for(const [i,m] of [dark,steel,ink,light].entries())cap(p,m,0,7,tip-i*3,74-i*14,57-i*12,11,4)
 // Flowing outer cheeks, floating inlays and alternating brushed bands.
 for(let s of [-1,1]){
  const rail=(m,rows,power=.52)=>sweep(p,m,rows.map(([z,x,w,y,h])=>[z,w,h,y,s*x]),20,power)
  if(arc){
   rail(slate,[[-647,33,7,53,5],[-573,36,15,65,21],[-446,37,14,67,25],[-414,33,7,69,12]])
   rail(steel,[[-432,34,11,78,11],[-355,36,18,86,20],[-264,36,15,84,19],[-223,41,6,78,6]])
   rail(ink,[[22,49,5,47,6],[74,56,20,63,33],[161,57,21,57,36],[265,55,20,54,30],[313,51,10,41,23]])
   rail(pearl,[[31,51,3,42,6],[83,59,17,74,23],[121,63,19,71,28],[193,68,17,65,26],[238,67,14,53,17],[275,62,6,45,5]],.72)
   rail(steel,[[251,62,5,55,6],[301,64,16,58,22],[340,62,15,51,18],[407,58,12,38,14],[452,51,6,35,5]])
   cord(p,gold,[[s*67,36,71],[s*83,43,138],[s*81,41,207],[s*60,28,283]],3)
   cord(p,light,[[s*68,34,78],[s*80,34,139],[s*78,32,208],[s*68,27,251]],1.8)
   for(let j=0;j<3;j++)cap(p,ink,s*68,96-j*2,140+j*15,18,4,7,1.8).rotation.set(.14,s*.28,-s*.15)
   stud(p,s*65,97,104,10)
   rail(dark,[[400,44,10,36,12],[435,49,17,35,21],[504,47,16,28,22],[540,43,6,12,9]])
  }else{
   rail(slate,[[29,53,7,58,18],[76,60,16,65,39],[210,61,15,61,37],[288,60,15,53,27],[329,56,8,43,14]],.4)
   rail(bronze,[[61,62,5,79,11],[82,65,13,86,20],[157,65,14,86,19],[192,65,11,80,17],[236,65,5,66,5]],.47)
   for(let i=0;i<4;i++)cap(p,ink,s*78,75,93+i*23,6,38,10,2).rotation.x=-.52
   rail(steel,[[205,66,6,81,8],[233,66,15,76,23],[268,66,14,69,22],[288,65,9,62,16]],.4)
   stud(p,65*s,95,241,12)
   rail(dark,[[278,56,13,32,14],[319,60,16,47,32],[415,59,15,41,31],[487,49,11,26,19]],.43)
   for(let j=0;j<5;j++)cap(p,j===0?bronze:slate,s*72,42,317+j*24,11,50,15,3).rotation.x=-.36
   rail(gold,[[300,73,2,47,3],[343,74,3,67,4],[413,73,3,62,4],[454,66,2,41,3]])
   for(let z of [82,184,236,266])stud(p,s*78,52,z,11,'side')
  }
  for(let i=0;i<2;i++)cord(p,i===0?gold:ink,[[s*(65-i*6),27,207],[s*(79-i*8),22,267],[s*(70-i*8),8,321],[s*(47-i*8),14,424]],4.1)
  cap(p,slate,s*68,24,284,18,33,13)
  cap(p,slate,s*58,14,408,24,22,28,5)
  stud(p,s*70,14,408,10,'side')
  stud(p,s*77,23,284,9,'side')
  // Raised trim and edge light on the cowl.
  rail(slate,[[407,37,6,43,6],[431,42,12,52,19],[483,42,12,50,17],[531,37,11,37,18],[550,35,6,22,12]])
  cord(p,arc?steel:gold,[[s*43,57,419],[s*48,67,453],[s*47,59,494],[s*44,39,539]],2.5)
 }
 sweep(p,ink,[[-225,29,6,88],[-178,44,17,arc?88:107],[73,49,17,81],[203,48,21,75],[305,36,13,54]])
 for(let i=0;i<10;i++){
  const z=-202+i*24
  cap(p,i%4===0?edge:slate,0,arc?98:115,z,77,14,15,4)
 }
 for(let [z,m,w] of [[181,steel,12],[197,ink,18],[213,edge,11],[231,dark,19],[250,steel,14],[265,ink,19],[278,gold,7]] as const){
  sweep(p,m,[[z-w/2,49,29,63],[z-w*.24,55,35,63],[z+w*.24,55,35,63],[z+w/2,49,29,63]],20,arc?.77:.38)
 }
 sweep(p,dark,[[410,44,16,42],[432,53,27,46],[475,51,26,47],[524,49,27,35],[549,48,23,23],[558,39,13,19]],24,arc?.72:.43)
 for(let j=0;j<6;j++){
  const z=441+13*j
  const y=73-Math.max(z-475,0)*.24
  cap(p,ink,0,y,z,62-j*5,4,10,2).rotation.x=j<3?0:.23
  cap(p,j<2?light:j===2?edge:slate,0,y+2,z,51-j*5,3,4,1).rotation.x=j<3?0:.23
 }
 if(!socket){
  cap(p,dark,0,75,358,112,37,145,8).rotation.x=.22
  cap(p,steel,0,89,359,93,14,121,4).rotation.x=.22
  cap(p,ink,0,95,360,77,9,100).rotation.x=.22
  for(let j=0;j<5;j++)cap(p,j===4?slate:light,0,108-3*j,331+j*15,49-j*4,6,7,2).rotation.x=.22
 }
}
export function exhibit(parent,arc,socket=null){return base(parent,arc,socket,design)}
const cache=new Map()
export function setProp(parent,arc){
 if(!cache.has(arc))cache.set(arc,exhibit(new T.Group(),arc))
 const o=group(parent);o.add(cache.get(arc).clone());return o
}
