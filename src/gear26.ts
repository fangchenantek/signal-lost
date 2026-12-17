import * as T from 'three'
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'
import {group,box,batch,texture} from './art'
import {finish} from './materials'
import {emblem} from './brand'
import {tile} from './shell25'
import {enamel} from './facets26'

// Two closed, stylised props. All details are surface art or silhouette.
export function exhibit(parent,arc,socket=null,design=null){
 const body=group(parent)
 body.name=arc?'破晓 · ARC':'惊雷 · T03'
 body.scale.setScalar(.001)
 const black=finish(0x10171e),carbon=finish(0x242c34),blue=finish(0x3b4853),grey=enamel(0x75838c,.55)
 const silver=finish(0xa1acaf),pale=enamel(0xc1c8c4),orange=enamel(0xd05a20),bronze=finish(0xaa6b3a)
 const glow=arc?'#76faff':'#ffb558'
 const clipped=new T.CylinderGeometry(.5,.5,1,8)
 // Longitudinal contours, including open space between the separate fins.
 function panel(m,xy,depth,offset=0,b=2){
  const shape=new T.Shape()
  for(let j=0;j<xy.length;j+=2){
   if(!j)shape.moveTo(xy[j],xy[j+1]);else shape.lineTo(xy[j],xy[j+1])
  }
  shape.closePath()
  const raw=new T.ExtrudeGeometry(shape,{depth,bevelSegments:1,bevelThickness:b,bevelSize:b,bevelEnabled:b>0})
  const uv=raw.attributes.uv
  for(let i=0;i<uv.count;i++){
   uv.setXY(i,(uv.getX(i)+820)/1600,(uv.getY(i)+420)/800)
  }
  raw.translate(0,0,-depth/2);raw.rotateY(-Math.PI/2)
  const g=mergeVertices(raw)
  for(const s of offset?[-1,1]:[1])box(body,m,offset*s,0,0,1,1,1,g)
 }
 function stripe(m,z,y,Z,Y,w,x,d=3){
  const L=Math.hypot(Z-z,Y-y),a=w*(y-Y)/L/2,b=w*(Z-z)/L/2
  panel(m,[z+a,y+b,Z+a,Y+b,Z-a,Y-b,z-a,y-b],d,x,.4)
 }
 function rivet(z,y,x,r=9){
  for(let s of [-1,1]){
   for(let [m,dx,w] of [[black,0,r+3],[silver,2,r],[black,4,r*.53]] as const)
    box(body,m,(x+dx)*s,y,z,w,3,w,clipped).rotation.z=1.5708
  }
 }
 function mark(z,y,x,w,h,txt,brand=false){
  const map=texture(768,128,c=>{
   c.fillStyle='#e5ebeb';c.font='bold 100px Consolas,monospace';c.textBaseline='middle'
   if(brand){emblem(c,2,7,114);c.fillText(txt,151,69,610)}
   else c.fillText(txt,10,67,749)
  })
  const mat=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false})
  for(let s of [-1,1])box(body,mat,s*x,y,z,w,h,1,new T.PlaneGeometry).rotation.y=s*Math.PI/2
 }
 function strip(z,y,x,n,w=12){
  for(let j=0;j<n;j++)stripe(j%5?grey:silver,z+j*w,y,z+j*w,y+(j%5?5:10),2,x,1)
 }
 // The grip silhouettes share the two pose anchors.
 panel(black,[-212,54,284,54,330,28,305,-57,240,-88,131,-89,102,-65,-212,-71],91,0,5)
 panel(carbon,[132,-53,210,-61,205,-95,236,-235,165,-245,138,-138,111,-109],66,0,4)
 panel(black,[135,-110,189,-99,217,-225,177,-229],7,34)
 for(let j=0;j<7;j++)stripe(blue,151+j*3,-126-j*14,191+j*3,-119-j*14,6,40)
 panel(blue,[160,-227,231,-215,243,-230,241,-247,167,-254],78)
 panel(black,[142,-135,155,-146,70,-152,24,-132,7,-70,28,-70,47,-123,74,-138],21)
 panel(grey,[241,-60,303,-46,368,-139,349,-151,297,-125],18,29)
 panel(black,[250,-55,283,-69,353,-154,327,-154],54)
 if(arc){
  // Slender split arrow, ceramic white outer skin and a cyan fault line.
  panel(carbon,[-680,22,-641,51,-176,49,-109,-7,-187,-49,-627,-41,-681,-17],70,0,4)
  panel(black,[-686,11,-613,26,-388,27,-362,-21,-672,-18],6,39)
  stripe(glow,-672,2,-383,2,5,43)
  panel(blue,[-675,44,-630,74,-419,74,-391,45,-414,17,-627,17],86)
  panel(blue,[-668,-24,-433,-25,-405,-38,-436,-67,-602,-63],84)
  panel(silver,[-661,49,-617,66,-451,66,-470,52,-623,47],4,45)
  for(let j=0;j<8;j++){
   const z=-607+20*j
   stripe(black,z,23,z+12,46,10,46)
   stripe(grey,z,-42,z+8,-55,6,45)
  }
  panel(black,[-481,36,-456,81,-295,91,-246,71,-235,-70,-340,-94,-439,-67],99)
  panel(pale,[-465,51,-433,81,-224,83,-202,60,-265,24,-435,22],9,53)
  panel(grey,[-453,9,-411,-64,-247,-82,-162,-71,-178,-43,-377,-17,-403,9],9,53)
  panel(black,[-411,33,-388,64,-239,65,-275,38],3,60)
  for(let j=0;j<5;j++)stripe(blue,-379+j*18,42,-368+j*18,58,6,63)
  panel(orange,[-447,1,-426,0,-396,-37,-399,-49,-413,-47],5,60)
  panel(carbon,[-347,-58,-269,-89,-202,-94,-13,-81,36,-48,-66,-6,-291,-17],91)
  for(let i=0;i<6;i++)stripe(black,-291+i*20,-57,-284+i*20,-88,8,49)
  panel(black,[-263,34,-194,79,68,75,119,17,55,-29,-211,-29],93)
  for(let i=0;i<9;i++){
   const z=-202+27*i
   stripe(i%3?blue:bronze,z,-22,z+12,45,13,52,6)
   stripe(glow,z+11,2,z+22,2,6,57,2)
  }
  for(let s of [-1,1])for(let j=0;j<2;j++)box(body,j?bronze:silver,s*55,24+j*12,-96,6,259,6,clipped).rotation.x=Math.PI/2
  panel(pale,[-248,76,-192,96,43,96,85,62,-203,58],10,52)
  stripe(silver,-174,87,-53,87,2,60)
  mark(-87,74,60,93,12,'ARC   //   09')
  panel(blue,[-243,-31,-82,-30,-17,-58,47,-55,81,-35,86,-61,5,-91,-173,-84],15,48)
  panel(grey,[-201,-54,-116,-56,-72,-74,-156,-74],3,58)
  panel(orange,[-119,-95,15,-93,57,-75,8,-116,-69,-116],76)
  stripe(glow,-49,-50,6,-50,4,59)
  panel(blue,[15,18,68,89,262,72,316,31,296,-58,252,-75,90,-61],115)
  panel(pale,[51,40,84,76,252,66,290,33,216,25,168,37],5,61)
  panel(carbon,[51,23,138,27,214,11,277,15,261,-49,109,-54],6,61)
  mark(147,-4,67,126,22,'E9 / ARC',true)
  strip(88,-35,68,15,10)
  for(const [z,y,x] of [[-432,47,59],[-244,70,60],[-376,-45,60],[-182,-69,61],[73,16,65],[249,-22,65],[273,40,65]])rivet(z,y,x)
  panel(black,[258,41,495,41,542,7,531,-43,378,-62,292,-39],72)
  panel(blue,[280,42,328,66,481,65,522,29,476,11,321,17],90)
  panel(black,[330,15,487,23,509,-3,359,-3],5,46)
  panel(blue,[285,-58,327,-111,509,-156,508,-192,373,-166,330,-158,260,-76],62)
  panel(grey,[302,-70,344,-109,472,-144,409,-144,335,-127],4,34)
  panel(carbon,[470,18,524,39,556,21,555,-183,531,-203,477,-185,485,-128,503,-59],94)
  panel(grey,[488,19,514,22,531,-8,513,-163,493,-167],7,49)
  panel(black,[534,28,559,27,572,7,571,-178,550,-209,528,-199],103)
  stripe(orange,538,-81,539,-166,8,54)
  for(let j=0;j<6;j++)stripe(black,331+j*22,30,340+j*22,55,10,48)
  rivet(338,-118,38);rivet(503,-156,55);rivet(312,33,48)
 }else{
  // Shorter wedge with a stepped back and exposed amber insets.
  panel(black,[-591,56,-530,56,-514,42,-221,41,-205,-39,-562,-39,-593,-18],83,0,4)
  panel(blue,[-583,48,-553,63,-465,59,-484,-41,-536,-49,-583,-37],101)
  panel(carbon,[-609,38,-596,48,-573,48,-572,-39,-599,-39,-609,-23],110)
  panel(orange,[-571,48,-557,50,-550,-42,-564,-42],5,54)
  for(let j=0;j<4;j++)stripe(black,-541+j*14,-26,-531+j*14,39,7,55)
  panel(black,[-500,68,-439,98,-114,92,-60,28,-143,-90,-397,-81,-489,-40],107)
  panel(blue,[-522,62,-487,93,-275,91,-230,53,-248,-21,-426,-27,-474,-6],13,57)
  panel(grey,[-519,65,-478,87,-288,85,-269,71,-469,66],6,65)
  panel(carbon,[-485,51,-292,59,-307,3,-433,-6],3,66)
  for(let j=0;j<6;j++){
   const z=-446+j*24
   stripe(black,z,46,z+13,9,13,69,4)
   stripe(j===4?glow:grey,z+4,45,z+14,15,3,73)
  }
  panel(grey,[-466,-21,-396,-60,-235,-93,-134,-60,-198,-29],8,56)
  panel(black,[-354,-62,-172,-72,-142,-95,-279,-108,-340,-90],101)
  for(let j=0;j<6;j++)stripe(blue,-314+j*22,-72,-306+j*22,-94,8,53)
  panel(carbon,[-163,-32,-53,-36,-64,-221,-86,-230,-187,-204],96)
  panel(blue,[-142,-58,-61,-67,-75,-190,-94,-209,-171,-190],9,51)
  panel(black,[-135,-97,-76,-106,-89,-188,-151,-178],4,57)
  for(let i=0;i<4;i++)stripe(i===1?glow:grey,-128+i*12,-111,-141+i*12,-166,4,60)
  panel(black,[-184,-190,-59,-216,-62,-234,-89,-241,-191,-217],110)
  panel(blue,[-264,64,-184,114,54,110,76,88,305,79,347,27,318,-44,269,-78,-183,-68,-223,-14],121)
  panel(orange,[-249,56,-176,99,-9,99,51,40,16,-41,-136,-51,-211,-24],8,63)
  panel(black,[-207,47,-146,73,-34,73,9,40,-9,8,-193,6],4,69)
  for(let i=0;i<6;i++)stripe(i===5?bronze:blue,-169+i*25,17,-144+i*25,61,14,74,6)
  stripe(glow,-164,24,-151,48,4,79)
  mark(-92,-19,69,136,21,'E9 / T03',true)
  panel(grey,[36,74,244,72,311,37,213,24,63,32],4,64)
  panel(carbon,[71,13,200,13,261,-18,238,-55,49,-46],10,64)
  for(let j=0;j<3;j++)stripe(j===0?glow:grey,71+j*24,-32,81+j*24,-7,12,71)
  strip(141,-30,72,9,9)
  for(let [z,y,x] of [[-490,66,69],[-279,68,69],[-412,-37,62],[-152,87,70],[-194,-8,70],[6,33,70],[81,51,68],[259,46,68],[227,-32,71]])rivet(z,y,x)
  panel(black,[271,49,457,50,494,17,483,-43,325,-69],94)
  panel(carbon,[306,47,330,69,446,56,497,25,478,-8,333,-20],111)
  for(let j=0;j<5;j++)stripe(black,330+j*24,41,344+j*24,2,12,59)
  panel(blue,[308,-69,422,-124,469,-112,470,-183,350,-172,267,-93],67)
  panel(orange,[328,-97,401,-129,441,-131,431,-147,368,-141],6,37)
  panel(blue,[445,-36,483,41,517,41,536,9,515,-182,493,-211,449,-199],106)
  panel(grey,[463,-45,487,23,504,23,484,-144,461,-169],7,55)
  panel(black,[499,26,543,24,544,-23,525,-191,495,-214,482,-203],118)
  for(let j=0;j<6;j++)stripe(blue,510-j*3,-29-j*26,539-j*3,-27-j*26,9,61)
  rivet(471,-153,62);rivet(332,-123,41)
 }
 if(design){
  design(body,arc,socket,{panel,stripe,rivet,mark,strip})
  batch(body)
  return body
 }
 // Inlaid flight markings and multi-plane light windows.
 for(let j=0;j<12;j++)tile(body,j%5===0?grey:carbon,0,arc?96:111,-134+j*23,78,12,15)
 const frame=socket?group(socket):body
 const mid=arc?35:4,y=arc?149:161
 tile(frame,black,0,y-49,mid,104,22,151)
 const points=[[-46,-40],[-52,13],[-30,42],[30,42],[52,13],[46,-40],[-46,-40]]
 for(let j=0;j<6;j++){
  const [x,a]=points[j],[X,A]=points[j+1]
  for(let [dz,m,d] of [[0,carbon,arc?76:119],[arc?28:52,grey,10],[-28,arc?blue:orange,9]] as const){
   const part=tile(frame,m,(x+X)/2,y+(a+A)/2,mid+dz,Math.hypot(X-x,A-a)+8,14,d)
   part.rotation.z=Math.atan2(A-a,X-x)
  }
 }
 if(!socket)tile(frame,new T.MeshStandardMaterial({color:arc?0x0ea7c9:0xd7904a,transparent:true,opacity:.26,metalness:.6,roughness:.14}),0,y,mid,85,68,3,.28)
 for(let s of [-1,1]){
  tile(frame,black,s*54,y-16,mid,16,49,arc?69:107)
  tile(frame,grey,s*62,y-16,mid,4,34,arc?45:72)
  for(let i=0;i<3;i++)box(frame,i===0?glow:carbon,s*65,y-16,mid-14+i*14,3,16,7)
 }
 if(socket){
  // Keep the V26 silhouette, but use a separate camera-space pivot for the moving HUD glass.
  batch(frame)
  frame.scale.set(.00139,.00136,.00112)
  frame.position.set(0,-y*frame.scale.y,-mid*frame.scale.z)
 }
 const tip=arc?-686:-610
 for(const [m,r,z] of [[grey,76,0],[black,62,-3],[glow,44,-6],[black,31,-9]] as const)
  tile(body,m,0,0,tip+z,r,arc?r*.54:r,6,.28).rotation.y=Math.PI
 batch(body)
 return body
}


const staticProps=new Map()
export function setProp(parent,arc){
 if(!staticProps.has(arc))staticProps.set(arc,exhibit(new T.Group(),arc))
 const o=group(parent)
 o.add(staticProps.get(arc).clone())
 return o
}
