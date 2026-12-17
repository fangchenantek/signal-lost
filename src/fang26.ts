import * as T from 'three'
import {box,group,texture,batch,glow,V} from './art'
import {emblem} from './brand'
import {finish} from './materials'
import {shell,tile} from './shell25'

const pi=Math.PI,down=new V(0,-1,0)
const spindle=new T.CylinderGeometry(.5,.5,1,16),ball=new T.SphereGeometry(.5,14,9)
function drum(g,m,x,y,z,d,h,axis='y',scale=1){
 const o=box(g,m,x,y,z,d,h,d*scale,spindle)
 if(axis==='x')o.rotation.z=pi/2
 if(axis==='z')o.rotation.x=pi/2
 return o
}
function strut(p,m,x,y,z,X,Y,Z,w,d){
 const v=new V(X-x,Y-y,Z-z)
 const o=tile(p,m,(x+X)/2,(y+Y)/2,(z+Z)/2,w,v.length()+w*.24,d)
 o.quaternion.setFromUnitVectors(new V(0,1,0),v.normalize())
}
function bone(p,name,x=0,y=0,z=0){
 const b=new T.Bone();b.name=name;b.position.set(x,y,z);p.add(b);return b
}
function mirror(xy,s){return xy.map((v,i)=>i%2?v:v*s)}
import {helmet} from './helmet26'
import {enamel,plate} from './facets26'
export function fang(parent,customHand=false,rearWrist=null,supportContact=null,rescueSuit=false){
 const root=group(parent);root.name='老方 · 破舱者';root.scale.setScalar(.001)
 const pelvis=bone(root,'Hips'),torso=bone(pelvis,'Spine',0,95),head=bone(torso,'Head',0,684,10)
 const black=finish(0x161c24),joint=finish(0x292f37),armor=finish(rescueSuit?0xded8c9:0x58616b,'paint'),grey=finish(0x79868b),white=finish(0xd6d4bb,'paint')
 const rust=finish(0xe56321,'paint'),metal=finish(0xacb0aa),copper=finish(0xac5929),blue='#77faff',lamp='#fff3dc'
 metal.roughness=.33;metal.metalness=.78
 const rimSteel=enamel(0x9c9b90,.64),platePaint=enamel(rescueSuit?0xebe4d7:0x60656b),orange=enamel(0xe45c21)
 function flank(p,s,m,xy,x,d){
  const o=plate(p,m,mirror(xy,-s),x,d)
  o.rotation.y=s*pi/2
 }
 function rear(p,m,xy,z,d){
  const o=plate(p,m,xy,z,d)
  o.rotation.y=pi
 }
 const pad=(p,m,x,y,z,w,h,d)=>box(p,m,x,y,z,w,h,d,ball)
 function hub(p,s,x,y,z,r){
  for(let [m,dx,R,h] of [[black,0,1,31],[metal,17,.88,10],[joint,23,.68,6],[grey,27,.5,5],[black,30,.32,3]] as any)
   drum(p,m,s*(x+dx),y,z,r*R,h,'x')
  box(p,metal,s*(x+32),y,z,2,r*.06,r*.21).rotation.x=.62
 }
 function studs(p,x,y,z){
  drum(p,metal,x,y,z,11,4,'z');drum(p,black,x,y,z+2,6,2,'z')
 }
 if(!rescueSuit)helmet(head,torso,black,joint,armor,grey,metal,rust,hub,studs)
 shell(torso,black,[[0,136,107],[170,160,123],[335,218,143],[440,241,139],[514,192,120],[552,143,99]],16)
 for(let j=0;j<4;j++){
  const y=j*72
  shell(torso,j%2?joint:armor,[[y,141+j*10,116+j*5],[y+12,161+j*11,130+j*5],[y+64,163+j*12,133+j*5],[y+77,148+j*12,123+j*5]],12)
  plate(torso,j===3?armor:joint,[-124,y+16,-68,y+48,68,y+48,124,y+16,102,y-21,0,y-5,-102,y-21],110+j*5,31)
 }
 for(let s of [-1,1]){
  const side=(m,a,z,d)=>plate(torso,m,mirror(a,s),z,d)
  side(armor,[25,274,159,245,218,290,239,409,213,505,44,465],62,74)
  side(s>0?orange:platePaint,[16,339,71,297,172,322,234,388,218,508,179,539,67,514,15,445],85,87).rotation.y=s*.126
  side(s>0?orange:armor,[52,279,138,235,208,289,198,327,139,300,72,305],116,38).rotation.y=s*.12
  side(white,[10,451,93,501,178,533,199,493,120,454,59,416,8,420],147,35).rotation.y=s*.17
  strut(torso,metal,s*120,49,112,s*185,236,98,32,32)
  strut(torso,black,s*132,82,128,s*156,169,120,22,20)
  for(let i=0;i<3;i++)tile(torso,black,s*(158+i*11),368+i*10,155-i*1.4,7,33,6).rotation.z=s*.63
  strut(torso,grey,s*57,281,161,s*122,250,146,10,13)
  tile(torso,joint,s*95,142,140,37,29,13)
  studs(torso,s*95,144,148)
  studs(torso,s*186,477,153);studs(torso,s*91,343,166)
  tile(torso,grey,s*191,508,8,59,57,231).rotation.z=-s*.32
  for(let j=0;j<3;j++)box(torso,j===1?rust:black,s*196,538,54-j*31,45,9,16)
 }
 plate(torso,grey,[-72,451,72,451,51,311,0,278,-51,311],136,45)
 plate(torso,white,[-143,516,143,516,68,426,49,405,-49,405,-68,426],155,33)
 const badge=texture(256,120,c=>{
  c.fillStyle='#dad8c2';emblem(c,8,9,104,false)
  c.fillStyle='#112130';c.font='1000 92px Arial';c.fillText('E9',126,94)
 })
 box(torso,new T.MeshStandardMaterial({map:badge,roughness:.51,transparent:true,depthWrite:false}),0,461,189,104,49,1,new T.PlaneGeometry)
 for(let i=0;i<3;i++){
  tile(torso,black,0,321+i*32,182,56-i*3,18,7)
  box(torso,blue,0,321+i*32,186,42-i*3,6,2)
 }
 glow(torso,0x30dfff,0,353,196,140,210,.22)
 tile(torso,black,0,342,-159,360,413,115)
 tile(torso,armor,0,357,-212,331,373,96)
 tile(torso,grey,0,474,-264,281,90,34)
 tile(torso,black,0,472,-281,236,49,12)
 box(torso,blue,0,472,-288,105,7,4)
 for(let s of [-1,1]){
  const x=s*84
  drum(torso,black,x,301,-247,112,256)
  for(let i=0;i<14;i++)drum(torso,i<1||i>12?copper:grey,x,187+i*17,-247,116,9)
  tile(torso,metal,s*166,340,-243,26,273,49)
  for(let j of [0,1])tile(torso,rust,x,190+j*223,-276,124,32,55)
  for(let i=0;i<3;i++)box(torso,joint,s*182,430-i*37,-193,19,16,102)
 }
 for(let i=0;i<4;i++)box(torso,i===1?grey:joint,-18+i*12,300,-283,9,231,35)
 // Frame the service pack, leaving the two cooling stacks readable.
 for(const s of [-1,1]){
  rear(torso,s===1?orange:armor,mirror([129,237,205,285,243,453,182,515,120,513],s),74,63)
  tile(torso,armor,s*153,302,-270,49,243,65)
  tile(torso,rimSteel,s*158,306,-304,30,175,16)
  tile(torso,joint,s*158,306,-315,13,117,10)
  tile(torso,orange,s*158,267,-321,8,40,4)
  tile(torso,grey,s*185,337,-199,32,263,85)
  tile(torso,armor,s*199,338,-208,19,244,60)
  for(let j=0;j<4;j++)tile(torso,black,s*210,267+j*24,-206,7,10,41)
  for(const y of [191,431,502]){
   tile(torso,grey,s*134,y,-274,52,58,68)
   drum(torso,joint,s*134,y,-310,19,7,'z')
   drum(torso,metal,s*134,y,-315,10,4,'z')
  }
  strut(torso,metal,s*140,409,-286,s*113,443,-292,29,27)
  strut(torso,grey,s*140,192,-263,s*98,152,-278,32,32)
  for(let j of [0,1])tile(torso,grey,s*179,238+163*j,-205,29,53,112)
  for(let j of [0,1])tile(torso,black,s*179,238+163*j,-205,33,23,69)
 }
 for(let s of [-1,1]){
  strut(torso,rimSteel,s*145,442,-262,s*173,479,-239,20,30)
  tile(torso,grey,s*70,493,-288,13,38,9).rotation.z=s*.46
  tile(torso,grey,s*55,515,-109,47,42,88)
  strut(torso,grey,s*192,233,95,s*176,279,119,19,11)
  plate(torso,platePaint,mirror([97,218,130,164,160,181,197,247,154,268],s),83,41)
 }
 tile(torso,armor,0,151,-242,196,45,85)
 tile(torso,rimSteel,0,145,-285,107,16,10)
 tile(torso,armor,0,79,-158,118,85,71)
 tile(torso,black,0,72,-194,91,45,16)
 shell(pelvis,joint,[[-105,82,82],[-66,166,113],[44,202,133],[131,162,106]])
 shell(pelvis,black,[[45,191,143],[59,217,154],[124,211,154],[135,192,134]])
 for(let s of [-1,1]){
  tile(pelvis,armor,s*148,88,118,98,81,70).rotation.y=s*.54
  tile(pelvis,grey,s*131,88,158,25,69,16).rotation.y=s*.54
  tile(pelvis,joint,s*211,89,0,52,90,123)
  strut(pelvis,metal,s*172,67,74,s*224,-36,11,32,37)
  tile(pelvis,metal,s*155,91,157,31,72,14).rotation.y=s*.45
  tile(pelvis,black,s*155,91,165,19,37,8).rotation.y=s*.45
  for(let i=0;i<3;i++)box(pelvis,grey,s*235,71+i*17,0,10,7,85)
  rear(pelvis,joint,mirror([9,25,82,44,150,-3,82,-88,26,-73],s),84,26)
  plate(pelvis,armor,mirror([2,35,98,37,134,-8,71,-81,30,-87],s),72,40)
  strut(pelvis,rimSteel,s*223,-41,-73,s*263,-49,3,35,34)
  tile(pelvis,armor,s*122,91,-134,91,79,44)
 }
 tile(pelvis,metal,0,90,158,213,111,64)
 tile(pelvis,black,0,90,183,187,93,52)
 for(let j=0;j<21;j++)drum(pelvis,j===2||j===18?copper:grey,-80+j*8,91,195,76,5,'x')

 tile(pelvis,grey,0,21,151,57,54,24)
 tile(pelvis,black,0,21,164,39,31,5)
 tile(pelvis,copper,-68,96,233,37,75,14)
 for(let j=0;j<2;j++)studs(pelvis,-68,76+j*40,240)
 tile(pelvis,armor,0,90,-148,180,96,62)
 tile(pelvis,joint,0,99,-180,132,60,13)
 tile(pelvis,platePaint,0,99,-189,97,51,12)
 for(let s of [-1,1]){
  tile(pelvis,rimSteel,s*101,86,-166,37,82,35)
  strut(pelvis,rimSteel,s*99,57,-155,s*214,-44,-83,36,29)
  strut(pelvis,joint,s*40,-63,-94,s*123,41,-131,14,12)
  for(let j of [0,1])drum(pelvis,joint,s*100,66+j*40,-185,10,6,'z')
  strut(pelvis,grey,s*141,58,136,s*228,-39,67,31,30)
 }
 const limbs=[-1,1].map(s=>{
  const side=s<0?'R':'L'
  const upper=bone(torso,'Arm.'+side,s*260,429,-4),fore=bone(upper,'Forearm.'+side,0,-319)
  const glove=bone(fore,'Wrist.'+side,0,-287)
  const thigh=bone(pelvis,'Thigh.'+side,s*128,-13),shin=bone(thigh,'Shin.'+side,0,-432)
  const boot=bone(shin,'Boot.'+side,0,-445)
  pad(upper,black,0,-18,0,220,236,226)
  shell(upper,joint,[[-326,72,76],[-201,92,91],[-75,110,97],[6,81,82]])
  for(let i=0;i<5;i++)drum(upper,i===1?grey:black,0,-290+i*16,0,186+i*4,11)
  shell(upper,rescueSuit?joint:armor,[[-224,89,99],[-215,104,108],[-128,117,118],[-98,96,99]],12)
  for(let i=0;i<3;i++)tile(upper,joint,0,-205+i*14,113,74,7,5)
  // Overlap the two moving shoulder shells; the cut line continues around to the back.
  shell(upper,rescueSuit?grey:armor,[[-154,105,111,0,s*17],[-142,127,110,0,s*16],[-79,128,124],[-52,110,111]],12)
  shell(upper,rescueSuit&&s>0?orange:armor,[[-81,117,120,0,s*15],[-64,125,116,0,s*12],[15,109,117,0,s*4],[68,80,99],[92,54,69]],12)
  for(const f of [-1,1]){
   const q=f*s
   const pauldron=(m,xy,z,d)=>{
    const o=plate(upper,m,mirror(xy,q),z,d)
    // Seat the edges against the upper arm instead of projecting straight forward.
    const a=o.geometry.attributes.position
    for(let i=0;i<a.count;i++)a.setZ(i,a.getZ(i)-Math.pow(Math.abs(a.getX(i))/125,2)*32)
    o.geometry.computeVertexNormals()
    o.rotation.y=f<0?pi:0
   }
   pauldron(rimSteel,[-67,-78,72,-62,129,-114,87,-166,-1,-119,-67,-111],82,41)
   pauldron(armor,[-64,-78,72,-65,120,-114,87,-154,-1,-110,-62,-105],112,17)
   pauldron(rimSteel,[-82,-52,-68,34,-12,71,65,29,128,-75,80,-108,17,-64],88,40)
   pauldron(rescueSuit&&s>0?orange:platePaint,[-76,-46,-61,31,-15,62,57,25,120,-73,78,-98,20,-56],117,17)
   for(const [x,y] of [[-48,-29],[79,-76]])drum(upper,metal,x*s,y,(136-32*(x/125)**2)*f,10,5,'z')
  }
  flank(upper,s,armor,[-119,-105,-91,7,0,32,94,8,116,-81,83,-127,-36,-113],105,27)
  flank(upper,s,rimSteel,[-107,-64,-87,18,-45,51,45,51,82,19,104,-64,74,-84,-73,-84],103,36)
  flank(upper,s,platePaint,[-101,-61,-82,15,-42,47,42,47,76,18,99,-61,71,-75,-72,-75],132,12)
  for(let j of [-1,1])drum(upper,metal,s*145,-53,j*75,12,4,'x')
  flank(upper,s,orange,[-61,10,-46,20,48,20,61,10],145,3)
  const start=upper.children.findIndex(o=>o.isMesh&&o.material===rimSteel)
  // Slope the top of the outer shoulder inward.
  for(const o of upper.children.slice(start))if(o.isMesh&&Math.abs(o.rotation.y)>1.5&&Math.abs(o.rotation.y)<1.6){
   const a=o.geometry.attributes.position
   for(let i=0;i<a.count;i++)a.setZ(i,a.getZ(i)-.54*Math.max(0,a.getY(i)+28))
   o.geometry.computeVertexNormals()
  }
  pad(fore,black,0,0,0,159,172,161)
  hub(fore,s,76,0,0,105)
  shell(fore,joint,[[-288,59,58],[-239,68,68],[-126,83,81],[-53,69,70]])
  shell(fore,armor,[[-245,61,72],[-231,77,74],[-124,93,92],[-83,84,86],[-66,62,59]],12)
  plate(fore,grey,[-48,-93,-13,-70,46,-114,29,-210,1,-231,-34,-200],58,33)
  tile(fore,black,0,-161,93,27,99,9)
  for(let j=0;j<5;j++)box(fore,j===4?grey:blue,0,-186+j*13,99,15,6,5)
  for(let j=0;j<4;j++)drum(fore,j===2?copper:j===1?grey:black,0,-286+j*12,0,139,10)
  for(let j=0;j<3;j++)tile(fore,j===1?grey:joint,s*82,-115-j*18,0,72,9,11).rotation.y=s*pi/2
  if(s>0){
   tile(fore,black,84,-156,0,108,141,23).rotation.y=pi/2
   for(let j=0;j<5;j++)box(fore,blue,97,-181+j*15,0,4,6,53-j*5)
  }
  rear(fore,platePaint,[-63,-95,0,-74,63,-101,36,-226,-28,-226],49,38)
  rear(fore,armor,[-53,-103,-7,-92,39,-109,27,-191,-29,-204],80,16)
  flank(fore,s,platePaint,[-47,-93,-2,-76,46,-107,30,-222,-23,-222],63,21)
  // Four independent finger chains curl into the palm, with a separate opposing thumb.
  pad(glove,black,0,-49,0,79,128,121)
  tile(glove,joint,-s*30,-53,0,94,65,21,.24).rotation.y=-s*pi/2
  for(let j=0;j<4;j++)tile(glove,black,-s*40,-40-j*11,0,65-j*6,6,7).rotation.y=-s*pi/2
  for(let j=0;j<2;j++)drum(glove,j?grey:joint,0,-j*10,0,97-j*4,9)
  tile(glove,armor,s*34,-49,0,107,75,31).rotation.y=s*pi/2
  for(let j=0;j<3;j++)box(glove,grey,s*52,-31-j*16,0,4,6,76)
  const fingers=[]
  for(let i=0;i<4;i++){
   const a=bone(glove,'Knuckle'+i+'.'+side,s*9,-93,-40+27*i)
   const b=bone(a,'Finger'+i+'.'+side,0,-42)
   for(let g of [a,b]){
    const h=g===a?43:(i===0?33:49)
    pad(g,black,0,-h*.42,0,36,h+17,27)
    tile(g,g===a?grey:joint,s*13,-h*.41,0,21,h-5,12).rotation.y=s*pi/2
   }
   fingers.push([a,b])
  }
  const thumb=bone(glove,'Thumb.'+side,-s*11,-23,42)
  pad(thumb,joint,0,-39,0,39,94,41)
  tile(thumb,armor,0,-34,18,33,53,13)
  shell(thigh,black,[[-429,85,87],[-285,99,104],[-141,126,121],[-11,114,111],[39,97,92]],16,.88)
  shell(thigh,rescueSuit?joint:armor,[[-325,89,103],[-310,102,111],[-181,119,118],[-92,120,112],[-70,105,96]],12)
  plate(thigh,joint,mirror([-64,-291,-79,-141,7,-176,79,-113,62,-284,31,-311],s),92,38)
  plate(thigh,armor,mirror([-44,-281,-58,-162,14,-194,62,-149,45,-269,17,-294],s),116,23)
  for(let j=0;j<6;j++)drum(thigh,j===1?joint:black,0,-402+j*15,0,191,8)
  plate(thigh,joint,mirror([-80,-73,-38,-38,74,-19,105,-93,68,-119,-15,-164,-71,-143],s),74,48)
  plate(thigh,rescueSuit?grey:armor,mirror([-65,-75,11,-54,75,-37,93,-88,66,-106,-14,-149,-66,-131],s),104,23)
  for(let j=0;j<2;j++)studs(thigh,s*(50+j*22),-93+j*13,126)
  rear(thigh,joint,mirror([-86,-78,52,-48,94,-100,3,-174,-87,-144],s),80,43)
  rear(thigh,platePaint,mirror([-63,-87,45,-62,82,-102,1,-161,-68,-132],s),112,17)
  flank(thigh,s,armor,[-111,-121,-46,-68,12,-143,5,-236,-72,-286,-108,-240],71,36)
  hub(thigh,s,121,-40,0,112)
  strut(thigh,armor,s*115,-42,4,s*115,-199,38,27,34)
  strut(thigh,armor,s*115,-209,36,s*98,-399,7,24,31)
  tile(thigh,metal,s*118,-201,53,33,64,18)
  studs(thigh,s*119,-201,64)
  strut(thigh,grey,s*111,-68,54,s*117,-175,66,23,14)
  strut(thigh,grey,s*116,-207,61,s*93,-382,34,24,14)
  strut(thigh,black,s*117,-205,71,s*103,-323,52,8,6)
  tile(thigh,joint,s*113,-164,25,9,111,24)
  rear(thigh,platePaint,mirror([-94,-161,4,-192,95,-127,85,-279,46,-314,-61,-308],s),83,39)
  rear(thigh,armor,mirror([-88,-183,8,-211,79,-155,66,-281,-50,-294],s),113,16)
  rear(shin,joint,[-61,-22,0,38,61,-22,41,-67,-36,-67],72,28)
  flank(thigh,s,rimSteel,[-26,-24,-3,-31,78,-140,86,-255,19,-409,-7,-391,44,-236,40,-151],109,32)
  flank(thigh,s,joint,[48,-165,77,-165,73,-231,50,-231],140,5)
  flank(thigh,s,grey,[54,-182,70,-182,67,-217,55,-217],145,3)
  pad(shin,black,0,0,0,186,184,211)
  hub(shin,s,115,0,0,113)
  tile(shin,joint,0,1,80,176,166,74,.29)
  plate(shin,orange,[-83,26,-59,70,58,70,84,38,68,-52,43,-72,-50,-72,-78,-42],99,44,.14)
  for(let j of [-1,1]){studs(shin,56*j,35,144);studs(shin,45*j,-43,144)}
  shell(shin,joint,[[-411,72,69],[-214,98,107,-14],[-77,86,79]])
  shell(shin,armor,[[-358,74,80],[-291,92,102,-10],[-185,114,114,-11],[-119,103,108,-11],[-94,77,75]],12)
  plate(shin,joint,[-70,-111,71,-111,88,-175,34,-303,1,-329,-42,-299,-89,-165],63,42)
  plate(shin,armor,[-62,-124,62,-124,70,-163,41,-219,-41,-219,-70,-163],93,27)
  strut(shin,metal,s*113,-9,0,s*117,-174,32,26,38)
  strut(shin,metal,s*117,-174,32,s*93,-381,0,27,40)
  strut(shin,grey,s*97,-33,39,s*122,-143,63,23,21)
  strut(shin,grey,s*118,-173,71,s*88,-345,61,22,19)
  tile(shin,joint,s*119,-176,33,25,71,44)
  strut(shin,blue,s*120,-220,56,s*108,-302,46,7,8)
  drum(shin,grey,0,-365,0,171,37)
  flank(shin,s,rimSteel,[-20,0,14,-3,22,-97,67,-155,65,-276,18,-378,-11,-379,32,-271,32,-169,-13,-107],98,30)
  flank(shin,s,black,[36,-164,61,-173,61,-227,37,-218],129,5)
  for(let i=0;i<4;i++)tile(shin,grey,s*136,-179-i*9,48,5,4,17)
  rear(shin,platePaint,[-88,-130,12,-113,89,-148,71,-246,8,-269,-66,-232],89,45)
  rear(shin,joint,[-43,-263,45,-266,38,-344,-32,-343],75,22)
  {
   flank(shin,s,orange,[-41,23,-28,62,31,56,86,9,42,-55,-9,-69].map((v,i)=>i%2?v:v+57),75,15)
   for(let f of [-1,1])tile(shin,grey,f*60,-346,68,24,37,16)
  }
  flank(shin,s,armor,[-134,-186,-97,-123,-19,-126,26,-186,16,-249,-89,-247],74,33)
  for(let f of [-1,1])tile(shin,grey,0,-361,f*82,118,43,36)
  hub(boot,s,107,0,0,94)
  shell(boot,black,[[-116,108,173,45],[-108,117,185,45],[-78,115,182,45],[-69,109,173,45]],16,.45)
  shell(boot,armor,[[-83,111,176,42],[-59,111,177,43],[-23,102,141,23],[18,87,98],[33,77,86]],16,.5)
  tile(boot,joint,0,-54,170,199,57,100)
  for(let j of [-1,1])box(boot,rust,j*12,-50,223,13,57,5)
  for(let i=0;i<3;i++)tile(boot,i===1?grey:joint,0,7-i*15,86+i*31,172+i*5,42,43).rotation.x=.36
  for(let i=0;i<2;i++)tile(boot,black,0,-63+i*24,215,158,6,18)
  for(let i=0;i<8;i++)box(boot,joint,0,-99,-93+i*39,237,24,21)
  tile(boot,armor,0,-54,-120,151,57,29)
  tile(boot,grey,0,-88,-132,61,43,21)
  for(let j of [-1,1])tile(boot,joint,61*j,-46,-136,18,42,13)
  flank(boot,s,platePaint,[-111,-28,-74,8,4,5,42,-27,161,-54,211,-65,206,-82,-113,-81],85,22)
  tile(boot,metal,s*108,-92,38,22,33,44)
  return {s,upper,fore,glove,fingers,thumb,thigh,shin,boot}
 })
 const prop=bone(torso,'Equipment')
 root.traverse(o=>{if(o.isBone)batch(o)})
 // Adjust the rigid meshes in bone-local coordinates without scaling child joints.
 function resizePart(b,x,y,z){
  for(const o of b.children)if(o.isMesh&&!o.isSprite)o.geometry.scale(x,y,z)
 }
 resizePart(pelvis,.918,1,.92)
 for(const {upper,fore,glove,thigh,shin,boot} of limbs){
  resizePart(upper,.838,1,.91);resizePart(fore,.946,1,.939)
  resizePart(thigh,.925,432/414,.934);resizePart(shin,.91,445/399,.944)
  resizePart(boot,.916,1,.98)
 }
 for(const o of torso.children)if(o.isMesh&&!o.isSprite){
  const geo=o.geometry,a=geo.attributes.position
  for(let i=0;i<a.count;i++){
   const y=a.getY(i),x=a.getX(i),z=a.getZ(i)
   const taper=T.MathUtils.smoothstep(y,0,354)
   a.setXYZ(i,x*(.88+.105*taper),y,z< -120?-120+(z+120)*.83:z*(.9+.1*taper))
  }
  geo.computeVertexNormals()
 }
 // Pole-directed two joint solve in the space of the chain parent. No limb scaling.
 function reach(a,b,c,goal,pole,rx,ry,rz){
  const A=-b.position.y,B=-c.position.y
  const v=goal.clone().sub(a.position),D=T.MathUtils.clamp(v.length(),Math.abs(A-B)+1,A+B-.1)
  v.normalize()
  const h=(A*A-B*B+D*D)/(2*D)
  const bend=pole.addScaledVector(v,-pole.dot(v)).normalize().multiplyScalar(Math.sqrt(Math.max(0,A*A-h*h)))
  const first=v.clone().multiplyScalar(h).add(bend)
  a.quaternion.setFromUnitVectors(down,first.clone().normalize())
  const q=new T.Quaternion().setFromUnitVectors(down,v.multiplyScalar(D).sub(first).normalize())
  b.quaternion.copy(a.quaternion).invert().multiply(q)
  c.quaternion.copy(q).invert().multiply(new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')))
 }
 function pose(t,mode='idle',gear=0,put=null){
  const stride=mode==='walk'||mode==='run',run=mode==='run',wave=mode==='wave',consolePose=mode==='touch'
  const phase=t*(run?9.6:5.6),step=stride?Math.sin(phase):0,breathe=Math.sin(2.2*t)
  const salute=wave?T.MathUtils.smoothstep(t,.25,1.62)*(1-T.MathUtils.smoothstep(t,3.4,4.89)):0
  pelvis.position.set(stride?22*step:6*breathe,990+(stride?(run?-53:-26)+(run?23:13)*Math.cos(phase*2):0),0)
  const pilot=mode==='helm'
  if(pilot)pelvis.position.set(0,650,0)
  torso.rotation.set((pilot?.113:run?.29:stride?.085:0)+.012*breathe,-step*.135+(gear?.138:0)-salute*.15,step*.038)
  torso.position.y=95+3*breathe
  head.rotation.set(.044*breathe-.57*torso.rotation.x+(consolePose?.16:0)-salute*.16,.1*Math.sin(t*.84)-.8*torso.rotation.y,.017*breathe)
  if(put){
   torso.rotation.x+=.19*put.lean
   torso.rotation.y+=put.turn
   head.rotation.x+=.17*put.lean
   head.rotation.y+=.11*put.turn
  }
  const paired=gear&&rearWrist
  if(paired){
   prop.position.set(48,370+5*breathe,378)
   prop.rotation.set(-.219,-1.866,-.244,'YXZ')
  }else{
   prop.position.set(11,248+5*breathe,340)
   prop.rotation.set(.196,-1.975,-.045,'YXZ')
  }
  prop.scale.setScalar(776)
  for(const {s,upper,fore,glove,fingers,thumb,thigh,shin,boot} of limbs){
   if(s===1?customHand:rearWrist)glove.visible=!gear
   const f=step*s,lift=stride?Math.max(0,s*Math.cos(phase)):0
   reach(thigh,shin,boot,new V(s*(stride?125:181)-pelvis.position.x,116-pelvis.position.y+lift*(run?223:115),stride?f*(run?296:218)-lift*55:s*17),new V(.08*s,0,1),lift*(run?.74:.46),s*(stride?.04:.13),0)
   if(pilot)reach(thigh,shin,boot,new V(s*202,-512,432),new V(.043*s,0,1),0,s*.04,0)
   let x=s*(414+3*breathe),y=-135+Math.abs(f)*64,z=48-f*(run?408:264),rx=-.08,ry=0,rz=s*.13,curl=.39
   if(pilot){
    const hold=T.MathUtils.smoothstep(t,.43,2.37)
    x=s*(407+105*hold);y=39+520*hold;z=112+222*hold
    rx=-1.43*hold;ry=-s*.14;rz=.03*s;curl=.47+.46*hold
    head.rotation.y=-.17+.35*T.MathUtils.smoothstep(t,1.5,4.17)
   }
   if(gear){
    const v=(s===1?(customHand?(supportContact?.(gear)??new V(-.118,-.112,gear===1?-.153:-.163)):new V(-.101,gear===1?-.162:-.171,-.245)):(rearWrist?.clone()??new V(.074,-.256,.201)))
      .multiplyScalar(776).applyQuaternion(prop.quaternion).add(prop.position)
    const q=prop.quaternion.clone()
    q.multiply(new T.Quaternion().setFromEuler(s===1?new T.Euler(0,pi,-pi/2,'YXZ'):new T.Euler(.29,0,pi,'YXZ')))
    const a=new T.Euler().setFromQuaternion(q,'YXZ')
    x=v.x;y=v.y;z=v.z;rx=a.x;ry=a.y;rz=a.z;curl=s===1?.76:.93
   }else if(s===-1&&wave){
    x-=salute*(48+38*Math.sin(t*4));y+=salute*705;z+=salute*282+Math.sin(salute*pi)*168
    rx-=salute*2.99;ry=-1.36*salute;rz+=salute*(.12+.128*Math.sin(t*4));curl*=1-.84*salute
   }else if(consolePose&&s===1){
    const press=Math.sin(t*5);x=158+60*Math.cos(t*2.5);y=337+30*Math.cos(t*4);z=528+32*press;rx=-1.51;ry=-.16;curl=.95
   }
   if(put){
    const [target,f]=s===1?put.left:put.right
    const goal=torso.worldToLocal(target.clone())
    x+=(goal.x-x)*f;y+=(goal.y-y)*f;z+=(goal.z-z)*f
    rx+=(-1.54-put.lean*.19-rx)*f
    ry+=(put.yaw-put.turn-ry)*f
    rz*=1-f;curl=.38-.19*f
   }
   const elbowPole=put?new V(s*.88,-1,-.3):paired&&s<0?new V(-.52,-1,.065):new V(s*(gear?.69:.51),-1,wave&&s===-1?-.54:-.79)
   reach(upper,fore,glove,new V(x,y,z),elbowPole,rx,ry,rz)
   fingers.forEach(([a,b],i)=>{
    const q=consolePose&&s===1&&i===3?.04:curl
    a.rotation.z=-s*q*.89;b.rotation.z=-s*q*1.26
    a.rotation.x=(i-1.5)*.093*(1-q)
   })
   thumb.rotation.set(-.43+curl*.6-salute*(s<0?.34:0),0,-s*(.54+curl*.12))
  }
 }
 pose(0)
 return {root,pose,prop,head,torso,limbs,pelvis,reach}
}
