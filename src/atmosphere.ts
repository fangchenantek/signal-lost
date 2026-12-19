import {tissue} from './tissue'
import * as T from 'three'
import {box,orb,group,glow,batch,rnd,V,texture} from './art'

// Project the observation window mullions onto all opaque surfaces in the room.
export function sunlight(root,exterior=[]){
 // Reused fixtures also appear outside the ship and on the suit cameras.
 // Keep the projected light confined to this deck.
 const outside=new Set(),local=new Map()
 for(const scene of exterior)scene.traverse(o=>{if(o.material?.isMeshStandardMaterial)outside.add(o.material)})
 const patched=new Set()
 root.traverse(o=>{
  if(outside.has(o.material)){
   const src=o.material
   if(!local.has(src))local.set(src,src.clone())
   o.material=local.get(src)
  }
  if(!o.material?.isMeshStandardMaterial||o.material.userData.deforms||o.material.name==='Crew visor'||patched.has(o.material))return
  const m=o.material;patched.add(m)
  m.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 room;\n'+shader.vertexShader.replace('#include <project_vertex>',
   '#include <project_vertex>\nroom=(modelMatrix*vec4(transformed,1.)).xyz;')
   shader.fragmentShader='varying vec3 room;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 source=normalize(vec3(-1.,.61,-.54));
    vec2 uv=room.yz-vec2(0.,72.)+(room.x-45.25)*vec2(.61,-.54);
    float blur=.03+max(0.,room.x-45.)*.026;
    float aperture=smoothstep(.64,.76+blur,uv.x)*(1.-smoothstep(4.64-blur,4.78,uv.x))
       *smoothstep(-5.84,-5.68+blur,uv.y)*(1.-smoothstep(3.7,3.94,uv.y));
    float slit=smoothstep(.15,.18+blur,abs(mod(uv.y+1.,2.)-1.));
    vec3 N=inverseTransformDirection(normal,viewMatrix);
    float key=max(0.,dot(N,source));
    float spec=pow(max(0.,dot(N,normalize(source+normalize(cameraPosition-room)))),24.);
    outgoingLight+=vec3(.66,.85,1.)*(key*diffuseColor.rgb*2.35+spec*.55)*aperture*slit;
    #include <opaque_fragment>`)
  }
 })
 // Oblique sheets of dust catching the light between window ribs.
 for(let i=0;i<5;i++){
  const sheet=new T.PlaneGeometry(1,1)
  const p=sheet.attributes.position
  for(let j=0;j<p.count;j++){
   let x=p.getX(j)+.5,z=p.getY(j)
   p.setXYZ(j,45.33+8*x,4.55-4.88*x,67+2*i+4.32*x+1.49*z)
  }
  const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
    vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 v;void main(){float w=sin(v.y*3.14159);float a=pow(max(0.,1.-v.x),2.)*w*(.8+.17*sin(44.*v.y));gl_FragColor=vec4(.42,.7,1.,a*.165);}`})
  root.add(new T.Mesh(sheet,mat))
 }
}

export function infestation(scene){
 let hive=group(scene),tendrils=group(hive)
 const flesh=tissue(0x742c25,'muscle')
 const shell=tissue(0x463540)
 const resin=new T.MeshStandardMaterial({color:0xb74a18,emissive:0xff3606,emissiveIntensity:.48,roughness:.22})
 const sacs=[]
 function root(pts,r,material){
  const path=new T.CatmullRomCurve3(pts),mesh=new T.TubeGeometry(path,22,r,6)
  const v=mesh.attributes.position
  for(let j=0;j<v.count;j++){
   let t=Math.floor(j/7)/22,center=path.getPointAt(t)
   let a=new V().fromBufferAttribute(v,j).lerp(center,.92*t*t+.093*Math.sin(47*t))
   v.setXYZ(j,a.x,a.y,a.z)
  }
  mesh.computeVertexNormals()
  box(tendrils,material,0,0,0,1,1,1,mesh)
 }
 for(let [s,w,z,h] of [[1,2.02,-17,3.34],[-1,2.02,-20,1.14],[1,7.23,-28,2.6],[-1,7.23,-34,1.2],[1,7.23,-38,1.4],[-1,7.23,-25,4.1]]){
  const scale=w>3?1.52:.79
  const base=new V(s*w,h,z)
  for(let i=0;i<28;i++){
   let angle=i*2.4,length=scale*(1+rnd()*3.5)
   let pts=[base]
   for(let j=1;j<6;j++){
    let dist=length*j/5, y=h+Math.sin(angle)*dist+rnd()*.28
    let spill=Math.max(0,-y,y-(w>3?6.82:3.87))
    pts.push(new V(s*(w-.15*Math.sin(j*.75)-spill*.74+rnd()*.19),T.MathUtils.clamp(y,.057,w>3?6.82:3.87),z+Math.cos(angle)*dist))
   }
   root(pts,scale*(.048+rnd()*.103),i%4? shell:flesh)
  }
  for(let j=0;j<23;j++){
   let a=j*2.4,d=scale*rnd()*.97,r=scale*(.15+rnd()*.27)
   let x=s*(w-.23*scale),y=h+Math.cos(a)*d,zz=z+Math.sin(a)*d
   orb(tendrils,shell,x,y,zz,r*1.72,r*1.95,r*1.5)
   if(j%3)continue
   let egg=orb(hive,resin,x-s*r*.64,y,zz,r,r*1.53,r*.94)
   sacs.push([egg,r,j])
   glow(hive,0xff4008,x-s*r*1.28,y,zz,r*4,r*4,.58)
  }
  for(let i=0;i<12;i++){
   let dz=rnd()*1.5-.75
   root([base,new V(s*(w-.32),h-.32,z+dz),new V(s*(w-.42),Math.max(.1,h-.69-rnd()*1.65),z+dz+.05)],.013+rnd()*.018,flesh)
  }
 }
 batch(tendrils)
 return (time,seal)=>{
  let life=1-Math.min(1,seal*.5)
  for(let [egg,r,j] of sacs)egg.scale.y=r*(1.53+.18*Math.sin(time*3+j)*life)
  resin.emissiveIntensity=(.59+.23*Math.sin(time*3))*life
 }
}
