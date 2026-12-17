import * as T from 'three'
import {box,glow,texture} from './art'
import {shell,tile} from './shell25'
import {facet,rim,enamel,plate} from './facets26'

// A reflected gallery with dark gaps between the lights, separate from the studio background.
function shield(){
 const env=texture(1024,512,c=>{
  const g=c.createLinearGradient(0,0,0,512)
  for(const [u,v] of [[0,'#0c1015'],[.24,'#879ba5'],[.39,'#ceb891'],[.5,'#2e2a2b'],[.69,'#4e4138'],[1,'#0d141a']] as const)g.addColorStop(u,v)
  c.fillStyle=g;c.fillRect(0,0,1024,512)
  for(let i=0;i<16;i++){
   const x=i*64
   c.fillStyle='#080c14';c.fillRect(x,127,20,300)
   c.fillStyle='#fff4d9';c.fillRect(x+23,161,33,48);c.fillRect(x+24,223,4,111)
   c.fillStyle='#988270';c.fillRect(x+35,238,10,119)
   c.fillStyle='#f7d6ae';c.fillRect(x+6,333,44,4)
   c.fillStyle='#14110e';c.fillRect(x+12,313,31,8)
  }
  c.fillStyle='#fffef2';c.fillRect(741,124,53,121);c.fillRect(804,157,7,104)
 })
 env.mapping=T.EquirectangularReflectionMapping
 const tint=texture(512,384,c=>{
  const g=c.createLinearGradient(0,0,0,384)
  for(let [y,v] of [[0,'#562910'],[.14,'#ffc275'],[.43,'#995729'],[.73,'#3b2215'],[1,'#8d542b']] as const)g.addColorStop(y,v)
  c.fillStyle=g;c.fillRect(0,0,512,384)
  for(let i=0;i<8;i++){
   c.fillStyle='#240e064a';c.fillRect(45+i*54,0,i%2?11:3,384)
  }
  c.fillStyle='#ffe4a27d';c.beginPath();c.moveTo(212,0);c.lineTo(296,0);c.lineTo(278,115);c.lineTo(224,115);c.fill()
  c.fillStyle='#ffeaad55';c.fillRect(236,115,40,22)
 })
 const visor=new T.MeshStandardMaterial({color:0xffd597,map:tint,emissiveMap:tint,emissive:0x64360f,metalness:.94,roughness:.105,envMap:env,envMapIntensity:1.56,side:T.DoubleSide})
 // A softbox passes across the individual facets with the viewer.
 visor.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 viewRay=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);
   vec3 R=reflect(-viewRay,normal);
   float u=vMapUv.x + R.x*.092;
   float h=vMapUv.y+.046*R.y;
   float pane=abs(fract(u*5.)-.5);
   float frame=smoothstep(.456,.486,pane);
   float soft=(1.-smoothstep(.038,.048,abs(u-.498)))*smoothstep(.64,.69,h);
   float edge=pow(1.-clamp(dot(viewRay,normal),0.,1.),3.);
   float strip=1.-smoothstep(.003,.028,abs(fract(u*7.)-.15));
   float bands=(1.-smoothstep(.002,.019,abs(h-.24)))*.014;
   outgoingLight*=vec3(.84,.83,.85)*(1.-.51*frame);
   outgoingLight+=vec3(1.,.62,.28)*(soft*.68+edge*.53+strip*.066+bands);
   #include <opaque_fragment>`)
 }
 return visor
}
export function helmet(head,torso,black,joint,armor,grey,metal,rust,hub,studs){
 const edge=enamel(0x929794),trim=enamel(0x262d35),orange=enamel(0xf36723),bronze=shield()
 // Six longitudinal planes follow the jaw and brow, with no visor behind the rear of the helmet.
 shell(head,black,[[-112,76,89],[-78,105,102],[-35,117,111],[83,117,115],[125,102,108],[150,70,85]],12,.67)
 shell(head,armor,[[-72,97,101,-8],[-54,110,113,-11],[64,118,125,-11],[113,106,117,-13],[148,76,96,-12],[158,52,63,-9]],12,.53)
 const low=[[-97,-30,81],[-81,-54,122],[-40,-77,149],[40,-77,149],[81,-54,122],[97,-30,81]]
 const high=[[-101,51,85],[-85,72,128],[-48,71,157],[48,71,157],[85,72,128],[101,51,85]]
 const perimeter=[...low,...high.slice().reverse()]
 const spread=(scale,offset)=>perimeter.map(([x,y,z])=>[x*scale,y*scale,z+offset])
 const frame=[spread(1,0),spread(1.045,5),spread(1.098,6),spread(1.14,1),spread(1.25,-16),spread(1.23,-58)]
 for(let i=0;i<5;i++)rim(head,[trim,edge,trim,trim,edge][i],frame[i],frame[i+1])
 for(let i=0;i<5;i++){
  const a=i/5,b=(i+1)/5
  facet(head,bronze,[low[i],low[i+1],high[i+1],high[i]],[a,0,b,0,b,1,a,1])
 }
 // A broad central crown with a flat front break, flanked by two swept wings.
 const brow=[[-124,50,58],[-99,81,138],[-54,80,173],[54,80,173],[99,81,138],[124,50,58]]
 const mid=[[-111,102,40],[-85,127,99],[-49,132,127],[49,132,127],[85,127,99],[111,102,40]]
 const roof=[[-85,128,-36],[-69,147,8],[-46,162,57],[46,162,57],[69,147,8],[85,128,-36]]
 for(let j=0;j<5;j++){
  facet(head,j===2?edge:trim,[brow[j],brow[j+1],mid[j+1],mid[j]])
  facet(head,j===2?orange:edge,[mid[j],mid[j+1],roof[j+1],roof[j]])
  facet(head,trim,[brow[j],brow[j+1],high[j+1],high[j]])
 }
 tile(head,rust,0,152,81,71,54,11).rotation.x=-1.11
 tile(head,black,0,102,156,55,11,7).rotation.x=-.73
 tile(head,joint,0,-93,123,92,30,55)
 tile(head,metal,0,-91,154,65,6,4)
 for(const s of [-1,1]){
  hub(head,s,103,12,-19,97)
  tile(head,black,s*111,24,75,44,84,63).rotation.y=s*.39
  tile(head,grey,s*118,24,106,32,59,13).rotation.y=s*.39
  tile(head,'#fff8e6',s*121,24,112,18,36,9).rotation.y=s*.39
  glow(head,0xffe2b9,s*124,24,122,98,99,.52)
  for(let j=0;j<4;j++)tile(head,j===0?rust:joint,s*108,93,-72+j*24,17,13,15).rotation.z=s*.53
  studs(head,s*72,90,151)
  tile(head,joint,s*99,-50,42,35,84,53).rotation.z=-s*.41
 }
 for(const s of [-1,1]){
  const panel=(m,points,x,d)=>{
   const o=plate(head,m,points.map((v,i)=>i%2?v:-s*v),x,d)
   o.rotation.y=s*Math.PI/2
  }
  panel(trim,[-117,55,-70,108,24,117,73,87,24,38,-83,26],86,30)
  panel(edge,[-102,58,-63,94,27,108,49,94,-17,73,-89,51],103,16)
  panel(trim,[-128,4,-76,36,49,40,54,-44,13,-68,-110,-46],89,32)
  panel(edge,[-119,27,-37,44,-53,15,-121,6],119,4)
  panel(trim,[2,-35,81,-18,91,-49,37,-89,-8,-77],104,18)
  tile(head,armor,79*s,-28,-130,34,94,36).rotation.y=-s*.35
 }
 tile(head,armor,0,4,-133,168,104,34)
 tile(head,joint,0,84,-120,157,50,31)
 for(const s of [-1,1])tile(head,grey,s*63,84,-137,19,32,5)
 tile(head,rust,0,88,-136,44,12,6)
 for(let i=0;i<5;i++)box(head,black,0,-19+i*13,-151,115,6,6)
 // Rising side guards cut away at the chin.
 shell(torso,black,[[488,153,138],[529,153,141],[561,132,127],[618,111,97]],16)
 const ring=(r,y)=>Array.from({length:20},(_,i)=>{
  const a=i*Math.PI/10
  return [r*Math.sin(a),y-42*Math.cos(a),r*.99*Math.cos(a)]
 })
 const layers=[[144,567],[165,558],[172,568],[176,612],[171,619],[153,622],[141,615],[132,575]]
 for(let i=0;i<7;i++)rim(torso,[trim,edge,trim,edge,trim,edge,trim][i],ring(...layers[i]),ring(...layers[i+1]))
 for(const s of [-1,1]){
  for(let j=1;j<6;j++){
   const A=ring(178,575),B=ring(179,606),k=s===1?j:19-j
   facet(torso,orange,[A[k],A[k+1],B[k+1],B[k]])
  }
  tile(torso,grey,s*119,565,137,28,62,19).rotation.y=s*.75
 }
 for(const s of [-1,1]){
  for(let j=6;j<9;j++){
   const A=ring(178,575),B=ring(179,606),k=s===1?j:19-j
   facet(torso,orange,[A[k],A[k+1],B[k+1],B[k]])
  }
 }
 tile(torso,armor,0,627,-172,104,52,22)
 tile(torso,black,0,629,-185,74,20,6)
 tile(torso,joint,0,548,171,127,66,35)
 tile(torso,armor,0,548,188,101,54,16)
 for(let j=0;j<4;j++)box(torso,black,0,537+j*8,197,64,4,3)
 for(const s of [-1,1])studs(torso,s*43,548,197)
}
