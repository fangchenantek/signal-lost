import * as T from 'three'
import {group,box,batch,texture} from './art'
import {pipe} from './industry'

// Local coordinates in millimetres of the helmet model. +Z faces the camera.
const {abs,exp,sin,cos,sqrt,pow,PI}=Math
const {smoothstep:smooth,lerp}=T.MathUtils
const V=T.Vector3
const gauss=(x,y,w,h)=>exp(-(x*x/(w*w)+y*y/(h*h)))
const tint=(hex,rough=.72,metal=0)=>new T.MeshStandardMaterial({color:hex,roughness:rough,metalness:metal,envMapIntensity:.28,side:T.DoubleSide})
const width=y=>153*sqrt(Math.max(.002,1-((y-11)/225)**2))*(.77+.23*smooth(y,-157,-35))
function depth(x,y){
 const d=abs(x),q=x/width(y)
 const front=385- .00132*y*y-96*(1-sqrt(Math.max(0,1-q*q)))
 const brow=6*gauss(d-66,y-36,44,22)
 const socket=-10*gauss(d-67,y-1,41,24)
 const cheek=10*gauss(d-84,y+40,44,33)+2.4*gauss(d-67,y+12,30,5)
 const nose=21*gauss(x,y+36,17,59)+16*gauss(x,y+58,17,15)
 const ala=7.2*gauss(d-18,y+65,9,10)-2.6*gauss(d-12,y+70,6,3.9)
 const lips=5*gauss(x,y+110,43,19)
 return front+brow+socket+cheek+nose+ala+lips
}
function sheet(parent,material,w,h){
 const geo=new T.PlaneGeometry(1,1,w,h),mesh=new T.Mesh(geo,material)
 parent.add(mesh)
 const {position:p,uv}=geo.attributes
 return (f,normals=true)=>{
  for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){
   const k=j*(w+1)+i,a=f(i/w,j/h)
   p.setXYZ(k,a[0],a[1],a[2])
   if(a.length>3)uv.setXY(k,a[3],a[4])
  }
  p.needsUpdate=uv.needsUpdate=true
  if(normals)geo.computeVertexNormals()
  geo.boundingSphere=null
  return geo
 }
}
function complexion(root,coarse=false){
 const skin=tint(0xffffff,.7);skin.vertexColors=true
 skin.emissive.set(0x421516);skin.emissiveIntensity=.38
 const speak={value:0}
 skin.onBeforeCompile=shader=>{
  shader.uniforms.speak=speak
  shader.vertexShader='uniform float speak; varying float gap;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   float mid=position.y+111.-.002*position.x*position.x;
   float shape=exp(-pow(abs(position.x)*.029,2.));
   float jaw=speak*shape*exp(-pow(abs(mid)/49.,2.));
   transformed.y-=jaw*(9.-10.*smoothstep(-3.,3.,mid));
   gap=(.26+.70*speak)*shape*exp(-pow(abs(mid)*.46,2.));
  `)
  shader.fragmentShader='varying float gap;\n'+shader.fragmentShader
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   // Broad, warm bounce off the interior of the pressure mask.
   outgoingLight=outgoingLight*.89+diffuseColor.rgb*vec3(.16,.127,.115);
   outgoingLight=mix(outgoingLight,vec3(.025,.004,.007),gap);
   #include <opaque_fragment>
  `)
 }
 const surface=sheet(root,skin,coarse?78:224,coarse?68:192)
 const geo=surface((u,v)=>{
  const y=202-401*v,x=width(y)*sin((u-.5)*PI)
  return [x,y,depth(x,y)]
 })
 const hairline=new T.Color(0x1a111a),colors=[],p=geo.attributes.position
 const light=new T.Color(0xffefe2),base=new T.Color(0xffd5c2),rouge=new T.Color(0xe36164),shade=new T.Color(0x612b35),lip=new T.Color(0xb74546)
 for(let i=0;i<p.count;i++){
  const x=abs(p.getX(i)),y=p.getY(i),r=x/width(y)
  let c=base.clone()
  c.lerp(rouge,.41*gauss(x-89,y+36,43,24)+.34*gauss(x,y+63,25,18)+.24*gauss(x-61,y-9,42,22))
  c.lerp(shade,.58*gauss(x-67,y-14,41,13)+.29*gauss(x-69,y+10,37,9)+.86*gauss(x-12,y+70,6,2.7)+.16*gauss(x-18,y+15,8,25)+.21*gauss(x-65,y-39,49,9))
  c.lerp(lip,.96*gauss(x,y+111,38,9))
  c.lerp(light,.28*gauss(x-69,y+14,20,3)+.41*gauss(x,y+55,6,4))
  const hairShadow=smooth(y,66,170)*.21+.18*gauss(x-117,y-79,31,66)
  const occlusion=.46*smooth(x,101,148)+.23*smooth(y,69,176)+.34*smooth(-y,59,103)+hairShadow
  c.multiplyScalar(Math.max(.11,1-occlusion)*(1-.34*pow(r,6))*(1+.019*sin(13*x+37*y)))
  if(y>160)c.lerp(hairline,smooth(y,160,184))
  colors.push(c.r,c.g,c.b)
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 return speak
}
function cornea(){
 // Pigment, limbal ring, two rectangular catchlights and the reflected cabin strip.
 return texture(1024,512,c=>{
  const X=512,Y=256,R=158
  const grad=c.createRadialGradient(X,Y,46,X,Y,452)
  grad.addColorStop(0,'#dacbc6');grad.addColorStop(.57,'#e4d5d6');grad.addColorStop(1,'#ab6f72')
  c.fillStyle=grad;c.fillRect(0,0,1024,512)
  c.save();c.beginPath();c.arc(X,Y,R,0,PI*2);c.clip()
  const iris=c.createLinearGradient(0,Y-R,0,Y+R)
  ;['#100c16','#24171d','#5e3322','#985831','#5a3024'].forEach((h,i)=>iris.addColorStop(i/4,h))
  c.fillStyle=iris;c.fillRect(0,0,1024,512)
  for(let i=0;i<243;i++){
   const a=i*2.4,k=sin(i*887.24)
   c.strokeStyle=i%2?'#ffca7c29':'#11051046';c.lineWidth=1+(i%3)
   c.beginPath();c.moveTo(X+cos(a)*(92+14*k),Y+sin(a)*(92+14*k));c.lineTo(X+cos(a+.03)*(144+9*k),Y+sin(a+.03)*(144+9*k));c.stroke()
  }
  const ring=c.createRadialGradient(X,Y,0,X,Y,R)
  ;[[0,'#100d15'],[.49,'#140f17'],[.55,'#160e19db'],[.69,'#29161b00'],[.82,'#27162d13'],[.96,'#1a141c'],[1,'#2b1521']].forEach(([k,h])=>ring.addColorStop(k,h))
  c.fillStyle=ring;c.fillRect(0,0,1024,512)
  c.fillStyle='#75a7d233';c.beginPath();c.ellipse(X,Y-75,172,55,-.12,0,PI*2);c.fill()
  c.restore()
  for(const [x,y,r,h] of [[-53,-48,24,'#fffffa'],[-17,-56,9,'#f6fcff'],[60,61,10,'#ffe7bc'],[90,-31,7,'#c2f5ff']]){
   c.fillStyle=h;c.beginPath();c.arc(X+x,Y+y,r,0,PI*2);c.fill()
  }
 })
}
function eyes(root,masculine=false){
 const iris=cornea()
 const lacquer=new T.MeshBasicMaterial({map:iris,side:T.DoubleSide,vertexColors:true})
 const lash=tint(0x21121c),fold=tint(0x935046),water=tint(0xd38979),brow=tint(0x412724)
 const browBase=brow.clone();browBase.vertexColors=true
 const makeup=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 function paint(geo,w,h,sample){
  const data=[]
  for(let j=0;j<=h;j++)for(let i=0;i<=w;i++)data.push(...sample(i/w,j/h).toArray())
  geo.setAttribute('color',new T.Float32BufferAttribute(data,3))
 }
 const sides=[]
 for(const s of [-1,1]){
  const eye=sheet(root,lacquer,54,17),upper=sheet(root,lash,64,2),lower=sheet(root,water,48,2),line=sheet(root,fold,48,2)
  const outer=sheet(root,lash,28,2),arch=sheet(root,browBase,58,7)
  const soft=sheet(root,makeup,54,7)
  const wisps=Array.from({length:6},()=>sheet(root,lash,8,1))
  const hair=Array.from({length:12},()=>sheet(root,brow,12,1))
  let first=true
  sides.push((blink,dx,dy,worry)=>{
   function bounds(u){
    const q=u*2-1,d=1-q*q,lift=(masculine?.54:2.46)*q+1.85
    const bottom=lift-8.1*d*(1+.09*q)
    const top=lift+(masculine?9.45:13.35)*pow(Math.max(0,d),.935)*(1-.064*q)
    return [s*(65+32*q),lerp(top,bottom,blink),bottom,d]
   }
   function bulge(x,y,d){return depth(x,y)+1.25+Math.max(0,d)*(4.9+2.2*gauss(y-4,0,10,1))*(1-.7*blink)}
   const lid=soft((u,v)=>{
    const [x,hi,,d]=bounds(u),y=hi+(1-v)*d*(6.2+blink*3.2)
    return [x,y,lerp(depth(x,y)+.35,bulge(x,y,d),v)+.17]
   })
   if(first)paint(lid,54,7,(u,v)=>new T.Color(0xbb8070).lerp(new T.Color(0x743938),smooth(v,.24,1)))
   const geo=eye((u,v)=>{
    const [x,hi,lo,d]=bounds(u),y=lerp(hi,lo,v)
    return [x,y,bulge(x,y,d),.5+(x-s*62-dx)/104,.5+(y-4.2-dy)/52]
   },false)
   if(first){
    const colors=[]
    for(let j=0;j<=17;j++)for(let i=0;i<=54;i++){
     let f=(.22+.77*smooth(j,0,10))*(.38+.62*pow(sin(PI*i/54),.59))
     colors.push(f,f,f*1.02)
    }
    geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
   }
   upper((u,v)=>{
    const [x,top,,d]=bounds(Math.min(1,u*1.08)),tail=Math.max(0,u*1.08-1)*12.5
    const a=x+s*8*tail,y=top+tail*3.52+(1-v)*(.09+3.73*pow(Math.max(0,sin(PI*pow(u,1.79))),.71))-.34
    return [a,y,bulge(a,y,d)+.85]
   })
   lower((u,v)=>{
    const [x,,lo,d]=bounds(u),y=lo+.21-v*d*1.76
    return [x,y,bulge(x,y,d)+.38]
   })
   line((u,v)=>{
    const [x,hi,,d]=bounds(.12+u*.84),y=hi+2.74+(4.4-2*blink)*d-v*1.46*sin(PI*u)
    return [x,y,depth(x,y)+1.3]
   })
   outer((u,v)=>{
    const [x,,lo,d]=bounds(.64+.36*u),y=lo+.42-v*1.6*u
    return [x,y,bulge(x,y,d)+.91]
   })
   wisps.forEach((draw,j)=>draw((u,v)=>{
    const [x,hi,,d]=bounds(.73+j*.047),a=x+s*u*(3+j*.55),y=hi+1.15+u*(6-j*.49)*(1-.74*blink)+u*u*1.45-v*(1-u)*1.6
    return [a,y,bulge(a,y,d)+1]
   }))
   function eyebrow(u){
    const x=s*(26+86*u),y=(masculine?29+6*u:39-4*u)+8*sin(PI*.935*u)+4.3*worry*(1-u)**2+s*1.1*sin(PI*u)
    const w=(masculine?15.35:8.96)*pow(1-u,.59)*(.44+.56*smooth(u,0,.19))+.18
    return [x,y,w]
   }
   const browShape=arch((u,v)=>{
    const [x,y,w]=eyebrow(u),b=y+(.5-v)*w
    return [x,b,depth(x,b)+1+sin(PI*v)*.8]
   })
   if(first){
    paint(browShape,58,7,(u,v)=>new T.Color(1,1,1).lerp(new T.Color(11,15,12),.51*(1-smooth(u,0,.26))+.26*pow(abs(2*v-1),4)))
    first=false
   }
   hair.forEach((draw,j)=>draw((u,v)=>{
    const [x,y,w]=eyebrow( .014+j*.061+u*.131),a=y+w*(u-.41)*.87+.93*sin(PI*u)-v*1.12*(1-u)+.9*sin(j*23)
    return [x,a,depth(x,a)+1.48]
   }))
  })
 }
 let previous=''
 return (t,yaw,pitch,shut=false)=>{
  const blink=shut?1:Math.max(0,...[1.47,4.15,4.49,8.17,10.83].map(k=>smooth(t,k-.092,k)*(1-smooth(t,k+.018,k+.152))))
  const dx=-yaw*19+1.4-3.8*(smooth(t,2.85,2.94)-smooth(t,3.83,3.96))+2.2*(smooth(t,7,7.13)-smooth(t,7.87,7.95))
  const dy=pitch*19-1.85*(smooth(t,5.5,5.65)-smooth(t,6.31,6.44))
  const worry=sin(t*2.3)*.19+1.14*gauss(t-9.48,0,1.62,1)
  const key=[blink,Math.round(dx*7),Math.round(dy*7),Math.round(worry*19)].join()
  if(key===previous)return
  previous=key;sides.forEach(f=>f(blink,dx,dy,worry))
 }
}
function glasses(root){
 const rim=tint(0x986346,.29,.54),gold=tint(0xf8c597,.27,.51),dark=tint(0x543129,.35,.32)
 const z=x=>420-.00126*x*x
 const glass=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,
  vertexShader:`varying vec2 coords; varying vec3 axis;
  void main(){
   coords=uv;
   vec4 p=modelViewMatrix*vec4(position,1.);
   axis=normalize(-p.xyz)+normalMatrix*vec3(0.,0.,1.);
   gl_Position=projectionMatrix*p;
  }`,
  fragmentShader:`varying vec2 coords; varying vec3 axis;
  void main(){
   float u=coords.x+.22*coords.y-.05+axis.x*1.1;
   float edge=smoothstep(.76,.99,coords.y);
   float gleam=exp(-abs(u-.83)*44.)+.31*exp(-abs(u-.88)*112.);
   gl_FragColor=vec4(.48,.84,1.,.009+.058*edge+.106*gleam);
   #include <colorspace_fragment>
  }`
 })
 for(const s of [-1,1]){
  const path=([x,y])=>[x*s,y,z(x)]
  sheet(root,glass,48,10)((u,v)=>{
   const t=2*u-1,d=pow(1-t**4,.43),x=s*(67.5+51.4*t*(1-.072*v))
   const y=lerp(8+(17.8+2*t)*d,8-36*d,v)
   return [x,y,z(x)-2.6+.9*d*sin(PI*v)]
  })
  pipe(root,rim,[[16,10],[26,20],[67,25],[104,25],[118,19],[119,7]].map(path),1.72)
  pipe(root,gold,[[16,10],[19,-7],[27,-21],[53,-27],[91,-27],[108,-21],[116,-9],[119,7]].map(path),.96)
  pipe(root,dark,[[118,14],[131,13],[140,10],[151,7]].map(([x,y],i)=>[s*x,y,z(x)-i*i*9]),2)
  box(root,gold,s*120,14,z(120),8,4,4)
  box(root,gold,s*15,-11,415,3,10,4,new T.SphereGeometry(.5,12,10)).rotation.z=s*.18
  pipe(root,gold,[[s*20,4,419],[s*15,-3,419],[s*15,-15,415]],1.04)
 }
 pipe(root,rim,[[-17,9,420],[-9,13,422],[0,14,423],[9,13,422],[17,9,420]],1.78)
}
function hair(root){
 const silk=tint(0x211922,.56),shine=tint(0x342630,.54),jet=tint(0x150e16,.57)
 box(root,jet,0,22,212,370,457,292,new T.SphereGeometry(.5,64,48))
 // Side part with swept locks, tapering to a few stray strands near the temples.
 function lock(m,pts,r,layer=0){
  const path=new T.CatmullRomCurve3(pts.map(([x,y])=>new V(x,y,0)))
  const curve=Array.from({length:65},(_,i)=>[path.getPointAt(i/64),path.getTangentAt(i/64)])
  sheet(root,m,64,9)((u,v)=>{
   const [p,d]=curve[Math.round(64*u)],k=pow(1-u,.52),offset=(v-.5)*2*r*(.7+.4*sin(u*PI))*k
   const x=p.x-d.y*offset,y=p.y+d.x*offset
   const z=depth(T.MathUtils.clamp(x,-width(y)*.97,width(y)*.97),y)+4+layer+(.31*r*k+.26)*sin(v*PI)
   return [x,y,z]
  })
 }
 for(let i=0;i<11;i++){
  let f=i/10
  lock(i%3?silk:jet,[[43,169],[-31,124+62*f],[-108-39*f,94+47*f],[-142-26*f,5+57*f],[-149-37*f,-117+68*f]],26)
  lock(i%2?silk:jet,[[41,161],[89+28*f,122+48*f],[137+36*f,73+39*f],[145+26*f,-14],[129+43*f,-122]],24)
 }
 lock(jet,[[40,160],[33,139],[5,113],[-61,88],[-93,65],[-114,32]],.98,12)
 lock(silk,[[42,161],[37,145],[-18,106],[-87,79],[-106,50]],1.68,11)
 lock(shine,[[40,159],[38,142],[14,120],[-27,96],[-80,77]],.88,15)
 lock(jet,[[37,164],[38,146],[55,116],[90,93],[118,52]],1.05,13)
 lock(jet,[[40,158],[7,128],[-52,102],[-90,79],[-113,51],[-124,13],[-109,-23]],1.35,16)
 lock(silk,[[42,165],[21,134],[-54,100],[-97,74],[-121,41],[-120,9]],2.8,11)
 lock(shine,[[41,158],[57,125],[92,96],[115,60],[121,16]],1.23,12)
 lock(jet,[[43,158],[66,119],[102,88],[118,57],[123,12],[118,-17]],1.76,10)
 lock(silk,[[45,167],[15,138],[-56,105],[-103,79],[-124,35],[-123,3]],6,6)
 lock(shine,[[45,162],[7,131],[-58,101],[-102,72],[-117,47]],1.48,9)
 lock(silk,[[41,163],[57,130],[89,104],[112,72],[128,31],[131,-32]],6,5)
 for(const s of [-1,1])for(let i=0;i<7;i++){
  const q=i*2.6
  lock(i%2?shine:silk,[[41,172],[s*(70+q),114+q],[s*(109+q),77+q],[s*(123+q),22],[s*(120+q),-55-i*8]],i%3===0?4:1.16,7+i*.41)
 }
}
export function human(head){
 const root=group(head);root.scale.setScalar(.001);root.position.y=-.004
 const fixed=group(root)
 const speak=complexion(root);hair(fixed);glasses(fixed);batch(fixed)
 const gaze=eyes(root)
 return (t,volume=0)=>{speak.value=volume;gaze(t,head.rotation.y,head.rotation.x)}
}

// Crew members use the same eyelid surfaces and cranial profile as Jia.
// Fit the sculpt before packing it so brows and lashes stay seated on the skin.
export function sculptCrew(variant:number,rest:boolean){
 const male=(variant&1)===1,alt=variant>1
 const head=new T.Group()
 complexion(head,true)
 const skin=head.children[0]
 eyes(head,male)(alt?3.32:1.91,0,0,rest)
 const base=new T.Color(male?alt?0xd3ac96:0xe1bba3:alt?0xf5d8c7:0xffede6)
 const hairColor=new T.Color(male?alt?0x352f32:0x17161b:alt?0x1f1416:0x341e1b)
 // A cropped and a side-swept cut, with two different hairlines for each.
 const hairMat=tint(hairColor),fringe=tint(alt?0x30232a:0x20161a)
 box(head,hairMat,0,22,212,370,461,286,new T.SphereGeometry(.5,28,22))
 const part=male?(alt?-1:1):(alt?1:-1)
 function line(x){
  const q=x/152
  if(male)return (alt?131:114)-59*q*q+8*sin(6*q+part)+4*sin(23*q)
  return (alt?114:95)-96*q*q+29*sin(q*3*part+.14)+3*cos(16*q)
 }
 function hairZ(x,y){
  const r=.97*width(y)
  return depth(T.MathUtils.clamp(x,-r,r),y)+6
 }
 sheet(head,hairMat,45,12)((u,v)=>{
  const x=315*(u-.5),y=lerp(line(x),217,v)
  return [x,y,hairZ(x,y)]
 })
 for(let k=-12;k<=12;k++){
  const tip=12.7*k,side=Math.sign(k||1)
  sheet(head,k%3?hairMat:fringe,13,3)((u,v)=>{
   const x=lerp(male?tip*.82+part*19:part*31,tip,u)+sin(PI*u)*side*(male?9:28)+(v-.5)*(male?25:37)*(1-u)
   const y=lerp(186,line(tip)-(k%4===0?31:12),u)+sin(PI*u)*.27*abs(tip)-u*5*cos(12*k)
   return [x,y,hairZ(x,y)+3+5*sin(PI*v)+.13*k]
  })
 }
 if(!male)for(let s of [-1,1])for(let j=0;j<5;j++){
  sheet(head,j%2?hairMat:fringe,18,4)((u,v)=>{
   const x=s*(97+52*sin(u*2.38)+5*j+(.5-v)*33*(1-u))
   const y=134-267*u-j*6
   return [x,y,hairZ(x,y)+7+j*2+4*sin(v*PI)]
  })
 }
 const xyz=[],rgb=[],index=[]
 for(const o of head.children as T.Mesh[]){
  const m=o.material as T.MeshStandardMaterial,g=o.geometry
  const {position:p,color:c,uv}=g.attributes
  const start=xyz.length/3
  const color=new T.Color(),pt=new V()
  o.updateMatrix()
  for(let i=0;i<p.count;i++){
   pt.fromBufferAttribute(p,i).applyMatrix4(o.matrix)
   const {x,y,z}=pt,d=abs(x),lower=smooth(-y,27,156)
   const bridge=gauss(x,y+28,21,64),brow=gauss(d-63,y-35,49,20)
   const a=x*((male?1.047:.968)+(male?.112:.026)*lower+(alt?.041:0))
   const b=y*(alt?.961:1.026)+(male?-2:0)
   const f=z+(male?10*bridge+8*brow+4*lower:-3*brow)+(alt?4:0)*gauss(d-83,y+22,42,48)
   // Store in millimetres relative to the helmet's head joint.
   xyz.push(a*.486,b*.486-15.944,f*.486-77)
   color.copy(m.color)
   if(c)color.multiply(new T.Color(c.getX(i),c.getY(i),c.getZ(i)))
   if(o===skin){
    color.multiply(base)
    if(male)color.multiplyScalar(1-.27*lower-.17*gauss(d-67,y-12,49,24))
   }
   if(m.map){
    const r=Math.hypot((uv.getX(i)-.5)*1024,(uv.getY(i)-.5)*512)
    color.multiplyScalar(r<159?.041:.86)
    if(r<155&&r>80)color.r+=.039
    if(Math.hypot((uv.getX(i)-.45)*1024,(uv.getY(i)-.57)*512)<23)color.setRGB(.97,.95,.93)
   }
   rgb.push(color.r,color.g,color.b)
  }
  for(const idx of g.index.array)index.push(start+idx)
  g.dispose()
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geometry.setIndex(index);geometry.computeVertexNormals()
 return geometry
}
