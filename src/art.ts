import {emblem} from './brand'
import {earth} from './planet47'
export {earth}
import * as T from 'three'
import {mergedFixtures} from './geometry60'
export const V=T.Vector3, group=(p)=>{let g=new T.Group;p.add(g);return g}
let seed=903
export function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const cache=new Map, cube=new T.BoxGeometry, ball=new T.SphereGeometry(.5,18,12), cyl=new T.CylinderGeometry(.5,.5,1,28)
export function mat(c){
 if(c?.isMaterial)return c
 if(!cache.has(c))cache.set(c,typeof c==='string'?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,roughness:.45,metalness:.34}))
 return cache.get(c)
}
export function box(p,c,x,y,z,w,h,d,geo=cube){
 let o=new T.Mesh(geo,mat(c));o.position.set(x,y,z);o.scale.set(w,h,d);p.add(o);return o
}
export const orb=(p,...a)=>box(p,...a,ball),tube=(p,...a)=>box(p,...a,cyl)
export function batch(p){
 let groups=new Map
 for(let o of [...p.children])if(o.isMesh&&!o.isSprite){
 o.updateMatrix()
 if(!groups.has(o.material))groups.set(o.material,[])
 groups.get(o.material).push(o);o.removeFromParent()}
 for(let [m,geos] of groups)p.add(new T.Mesh(mergedFixtures(geos),m))
}
export function texture(w,h,draw){
 let a=document.createElement('canvas');a.width=w;a.height=h;draw(a.getContext('2d'),w,h)
 let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
const halo=texture(128,128,c=>{let g=c.createRadialGradient(64,64,0,64,64,64)
 ;[1,.55,.23,.09,.035,0].forEach((v,i)=>g.addColorStop([0,.07,.2,.4,.65,1][i],'rgba(255,255,255,'+v+')'))
 c.fillStyle=g;c.fillRect(0,0,128,128)})
export function glow(p,c,x,y,z,w,h=w,a=1){
 let g=new T.Sprite(new T.SpriteMaterial({map:halo,color:c,opacity:a,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 g.position.set(x,y,z);g.scale.set(w,h,1);p.add(g);return g
}
const labelCache=new Map<string,T.MeshBasicMaterial>()
export function label(p,s,x,y,z,w,h,col='#effaff',rot=0){
 const branded=/^E9(?:\s|$)/.test(s)
 const size=branded?Math.min(3072,Math.max(192,Math.round(192*w/h))):1024
 const key=[s,size,col].join('|')
 let material=labelCache.get(key)
 if(!material){
 let map=texture(size,192,(c,W,H)=>{
 if(branded){
  const only=s==='E9'
  if(only){emblem(c,(W-192)/2,2,192);return}
  emblem(c,4,4,190)
  c.translate(209,0);c.scale((W-212)/1024,1)
 }
 c.fillStyle=col;c.font='900 150px Arial,Microsoft YaHei';c.textAlign='center';c.textBaseline='middle';c.scale(960/c.measureText(s).width,1);c.fillText(s,512*c.measureText(s).width/960,104)})
 material=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false});labelCache.set(key,material)
 }
 let o=box(p,material.clone(),x,y,z,w,h,1,new T.PlaneGeometry)
 o.rotation.y=rot;return o
}

export function sky(p){
 let mesh=new T.Mesh(new T.SphereGeometry(160,48,32),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{earth:{value:earth},orbitTime:{value:0}},
 vertexShader:`varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform float orbitTime;uniform sampler2D earth;varying vec3 v;
 float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 float fb(vec2 p){float a=.5,b=0.;for(int i=0;i<7;i++){b+=a*n(p);p=mat2(1.63,1.24,-1.24,1.63)*p;a*=.52;}return b;}
 void main(){
 vec3 d=normalize(v);vec2 uv=d.xy/max(.1,-d.z);vec2 q=uv-vec2(.86,-1.52);
 float r=length(q),edge=r-1.75;
 float f=fb(uv*4.+8.);vec3 col=vec3(.001,.002,.006)+vec3(.021,.058,.084)*pow(f,3.)*.46;
 for(int i=0;i<3;i++){vec2 grid=uv*(115.+float(i)*141.);float h=hash(floor(grid));col+=smoothstep(.984,1.,h)*exp(-length(fract(grid)-.5)*14.)*2.;}
 vec2 sun=uv-vec2(.49,.19);float light=exp(-length(sun)*1.8);
 if(edge<0.){
 vec3 norm=vec3(q/1.75,sqrt(max(0.,1.-r*r/3.0625)));
 vec2 a=vec2(.5+.47*norm.x,.958-.912*norm.z-.036*norm.x);
 a.x+=.021*sin(orbitTime*.066);
 vec3 land=texture2D(earth,a).rgb;
 float clouds=smoothstep(.55,.77,fb(29.*a+vec2(.024*orbitTime,4.)));
 float cloudShadow=smoothstep(.54,.8,fb(29.*a+vec2(.024*orbitTime+.048,3.91)));
 land=land*(1.-.25*cloudShadow)+vec3(.26,.28,.31)*clouds;
 float glint=pow(max(0.,dot(norm,normalize(vec3(-.18,.92,.34)))),185.);
 land+=glint*vec3(1.,.76,.46)*(1.-clouds)*.64;
 float day=smoothstep(.16,.79,dot(norm,normalize(vec3(.08,1.,.01))));
 col=land*vec3(.95,1.04,1.18)*(.13+.85*day)+vec3(.002,.011,.042)*day;
 vec2 city=a*935.;
 col+=vec3(1.,.52,.13)*(1.-day)*smoothstep(.63,.8,fb(a*35.))*smoothstep(.85,.99,hash(floor(city)))*.66;
 col+=vec3(.037,.19,.52)*exp(edge*10.);
 col+=vec3(.34,.55,.91)*exp(edge*47.);
 }
 col+=vec3(.22,.64,1.)*(exp(-abs(edge)*46.)+.28*exp(-abs(edge)*9.))*(.3+light);
 col+=vec3(1.,.59,.29)*(light*.12+exp(-length(sun)*24.)*2.3+exp(-abs(sun.y)*350.-abs(sun.x)*6.)*.68);
 col+=vec3(.8,.92,1.)*exp(-abs(edge)*400.);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`}))
 mesh.renderOrder=-5;p.add(mesh);return mesh
}
let plate
export function metal(color){
 plate??=texture(512,512,(c,w,h)=>{
 c.fillStyle='#eeeeee';c.fillRect(0,0,w,h)
 for(let i=0;i<42;i++){
 let x=Math.floor(rnd()*9)*56,y=Math.floor(rnd()*9)*56
 c.fillStyle='rgba(0,0,0,'+rnd()*.11+')';c.fillRect(x,y,112,56)
 c.strokeStyle='#12182044';c.strokeRect(x,y,112,56)
 }
 c.strokeStyle='#15191e';c.lineWidth=4;c.strokeRect(5,5,502,502)
 for(let x of [18,494])for(let y of [18,494,256]){c.fillStyle='#454854';c.fillRect(x-5,y-5,10,10)}
 for(let j=0;j<21000;j++){c.fillStyle='rgba(0,0,0,'+rnd()*.24+')';c.fillRect(rnd()*w,rnd()*h,1+rnd()*9,1)}
 })
 return new T.MeshStandardMaterial({map:plate,color,metalness:.48,roughness:.38,bumpMap:plate,bumpScale:.015})
}
