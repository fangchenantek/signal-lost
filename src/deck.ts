import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {V,box,tube,glow,label,texture,rnd,group,batch} from './art'
export function deck(scene,cam){
 const mirror=new Reflector(new T.PlaneGeometry(107,78),{textureWidth:640,textureHeight:360,multisample:0,clipBias:.0001})
 mirror.rotation.x=-Math.PI/2;mirror.position.set(56,.001,40)
 const m=mirror.material
 m.transparent=true;m.depthWrite=false
 m.uniforms.seconds={value:0}
 m.vertexShader='varying vec3 world;\n'+m.vertexShader.replace('vUv =','world=(modelMatrix*vec4(position,1.)).xyz;vUv =')
 m.fragmentShader=`varying vec3 world; varying vec4 vUv;uniform float seconds;uniform sampler2D tDiffuse;
 float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1143,.1701,.1931));q+=dot(q,q.yzx+31.32);return fract((q.x+q.z)*q.y);}
 float noise(vec2 p){vec2 k=floor(p),s=smoothstep(0.,1.,fract(p));return mix(mix(hash(k),hash(k+vec2(1,0)),s.x),mix(hash(k+vec2(0,1)),hash(k+1.),s.x),s.y);}
 void main(){
 vec2 p=world.xz;
 float slick=smoothstep(.24,.79,noise(p*1.5)*.7+noise(p*7.)*.3);
 vec2 uv=vUv.xy/vUv.w;
 float grit=noise(p*vec2(54.,125.))-.5;
 uv+=vec2(noise(17.*p)-.5,grit*2.)*(.002+.015*slick);
 float wet=smoothstep(.56,.69,noise(p*.76)+noise(p*6.)*.096);
 vec2 drift=fract(p*.67)-.5;
 float phase=fract(seconds*.56+hash(floor(p*.67)));
 float wave=length(drift)-.58*phase;
 uv+=drift*wet*.045*sin(122.*wave)*exp(-abs(wave)*27.)*(1.-phase);
 vec2 r=vec2(.0015,.005)*(.59+slick-.48*wet);
 vec3 a=texture2D(tDiffuse,uv).rgb*.32;
 a+=.17*(texture2D(tDiffuse,uv+r).rgb+texture2D(tDiffuse,uv-r).rgb+texture2D(tDiffuse,uv+r*vec2(-1.,2.)).rgb+texture2D(tDiffuse,uv-r*vec2(-1.,2.)).rgb);
 float f=1.-normalize(cameraPosition-world).y;
 float seam=smoothstep(.008,.028,min(abs(fract(p.x*.5+.5)-.5),abs(fract(p.y*.5+.5)-.5)));
 gl_FragColor=vec4(a,clamp((.16+.49*f*f+.28*wet)*(1.-.58*slick)*seam,0.,.72));
 }`
 const render=mirror.onBeforeRender
 mirror.onBeforeRender=function(...args){
  // The headlamp must illuminate both sides of the reflection. Hide only
  // first-person meshes, keeping the same light set in the mirrored pass.
  const held=cam.children.filter(o=>o.visible&&!o.isLight)
  for(const o of held)o.visible=false
  try{render.apply(this,args)}finally{for(const o of held)o.visible=true}
 }
 mirror.getRenderTarget().texture.type=T.UnsignedByteType
 mirror.renderOrder=-3;scene.add(mirror);return mirror
}
export function detailing(scene,hull,{steel,dark,rust,panel}){
 const coal=0x080e15
 for(let [z,w] of [[-6,6],[-22,8],[-42,8]]){
 for(let s of [-1,1]){
 for(let h of [.3,3.18]){
 box(hull,coal,s*(w+2.2)/2,h,z+.23,w-2.2,.31,.13)
 for(let j=0;j<3;j++)box(hull,steel,s*(w+2.2)/2,h-.09+j*.09,z+.32,w-2.2,.044,.08)
 }
 for(let x=2.38;x<w;x+=2.66){
 box(hull,dark,s*x,1.78,z+.224,.11,2.83,.09)
 for(let i=0;i<9;i++)box(hull,steel,s*x,.52+i*.307,z+.278,.052,.066,.028)
 }
 for(let i=0;i<13;i++)box(hull,coal,s*2.09,.37+i*.232,z+.37,.266,.067,.024).rotation.z=-s*.47
 for(let i=0;i<4;i++)box(hull,steel,s*1.79,.4+i*.82,z+.58,.24,.39,.085)
 }
 const x=-3.71
 box(hull,coal,x,1.84,z+.34,2.04,1.43,.27)
 box(hull,0x163443,x,1.84,z+.49,1.91,1.28,.04)
 label(hull,z===-6?'O₂   /   20.9%':'PRESSURE    KPa',x,2.31,z+.519,1.69,.113,'#98edf8')
 for(let i=0;i<16;i++){
 let h=rnd()*.45+.04
 box(hull,i>12?'#fa7233':'#5ac9dd',x-.81+i*.105,1.61+h*.5,z+.524,.059,h,.005)
 }
 for(let i=0;i<6;i++)box(hull,i===0?'#df6f37':steel,x-.72+i*.28,1.38,z+.55,.18,.06,.05)
 }
 for(let s of [-1,1]){
 for(let z=-7;z>-22;z-=2){
 let x=s*2.32
 box(hull,coal,x,.55,z,.36,.5,1.89)
 for(let i=0;i<13;i++)box(hull,steel,s*2.116,.53,z-.83+i*.14,.07,.43,.026).rotation.x=.24
 box(hull,dark,s*2.417,1.83,z,.08,.57,1.32)
 box(hull,steel,s*2.354,1.83,z,.06,.48,1.24)
 if(z===-11||z===-19)label(hull,'CORE   '+(s>0?'→':'←'),s*2.319,1.83,z,.75,.16,'#112231',-s*Math.PI/2)
 }
 for(let i=0;i<6;i++){
 let path=new T.CatmullRomCurve3(Array.from({length:13},(_,j)=>new V(s*(.42+i*.078),3.83-(j%3?.18:.02)-rnd()*.13,-6-j*1.33)))
 box(hull,i===1?rust:coal,0,0,0,1,1,1,new T.TubeGeometry(path,80,.036,6))
 }
 for(let i=0;i<9;i++){
 let a=i*Math.PI/8,r=5.87,x=s*r*Math.sin(a),z=-32+Math.cos(a)*r
 let strut=group(scene);strut.position.set(x,5.85,z);strut.rotation.y=a*s
 box(strut,dark,0,0,0,2.35,.75,.63)
 box(strut,steel,0,.12,-.27,2.19,.48,.3)
 box(strut,'#ff9453',0,-.31,-.33,1.94,.042,.05)
 batch(strut)
 }
 }
 // Layers of low-pressure vapour at the door seals
 let mist=texture(256,256,c=>{
 c.filter='blur(9px)'
 for(let j=0;j<90;j++){
 let a=rnd()*6.28,d=rnd()*77
 c.fillStyle='rgba(202,225,255,.1)';c.beginPath();c.arc(128+Math.cos(a)*d,128+Math.sin(a)*d,8+rnd()*26,0,7);c.fill()
 }
 })
 let plumes=[]
 for(let z of [-5.2,-11,-18,-24,-35])for(let i=0;i<6;i++){
 let m=new T.SpriteMaterial({map:mist,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
 let o=new T.Sprite(m);scene.add(o);plumes.push({o,z,s:i%2?-1:1,phase:i/6})
 }
 return (t,power)=>{
 for(let {o,z,s,phase} of plumes){
 let u=(t*.24+phase)%1
 o.position.set(s*(1.97-u*1.51),.1+u*.64,z+Math.sin(t*.43+phase))
 o.scale.set(1.15+u*2.5,.35+u*1.67,1)
 o.material.rotation=.22*s*Math.sin(t+phase)
 o.material.opacity=.22*Math.sin(Math.PI*u)*power
 }
 }
}
