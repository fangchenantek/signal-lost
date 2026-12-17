// Optical envelope, lettering, tube sockets and heaters from 雨人300b视觉优化版.
import * as T from 'three'
const V=(...x)=>new T.Vector3(...x)
export function envelope(room){
 return new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{lux:room},vertexShader:'varying vec3 N,P;void main(){N=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);P=p.xyz;gl_Position=projectionMatrix*p;}',fragmentShader:`
 varying vec3 N,P;uniform float lux;
 uniform sampler2D behind;
 uniform vec2 resolution;
 uniform float rear,wallMM,optical;
 float band(float x,float v,float w){return 1.-smoothstep(w*.5,w,abs(x-v));}
 vec3 readScene(vec2 st){
 vec4 px=texture2D(behind,clamp(st,vec2(.001),vec2(.999)));
 float d=length((st-vec2(.48,.58))/vec2(.735,.82));
 vec3 bg=mix(vec3(7.,6.,7.)+lux*lux*vec3(91.,68.,51.),vec3(5.,5.,7.),min(1.,d/.79))/255.;
 return px.rgb+(1.-px.a)*bg;
 }
 void main(){
 vec3 n=normalize(N),v=normalize(-P);
 if(dot(n,v)<0.)n=-n;
 float mu=clamp(dot(n,v),0.,1.),edge=1.-mu;
 float fres=.04+.96*pow(edge,4.);
 vec3 r=reflect(-v,n);
 float a=atan(r.x,r.z),y=r.y;
 float b=(band(a,-1.18,.043)*.54+band(a,-1.,.016)*.88+band(a,.78,.036)*.82+band(a,1.5,.32)*.12)*band(y,.24,.76);
 b+=band(y,.86,.05)*.39+band(y,-.54,.019)*.22;
 vec3 col=mix(vec3(.72,.84,.94),vec3(1.,.9,.73),smoothstep(-.3,.8,-a));
 if(optical<.5){gl_FragColor=vec4(col*(.105+.895*lux),min(.93,.014+.39*fres+.53*b));}
 else{
 vec2 st=gl_FragCoord.xy/resolution;
 vec3 ray=refract(-v,n,1./1.505);
 float slope=max(.18,-dot(n,ray));
 float t=wallMM*.00138*(1.+.13*sin(wp.y*132.+wp.x*25.)+.26*abs(n.y));
 vec3 travel=ray*t/slope;
 vec2 bend=(travel.xy-P.xy*travel.z/P.z)*1.635/max(.025,-P.z);
 bend.x*=resolution.y/resolution.x;
 bend*=mix(1.26,1.14,rear)*(1.+1.22*edge*edge);
 vec3 through=readScene(st+bend);
 float path=(t/.00125)/slope;
 vec3 absorb=exp(-vec3(.043,.055,.074)*path);
 vec3 tint=vec3(.082,.076,.049)*(.04+lux);
 float bevel=band(mu,.245,.045)*.205+band(mu,.105,.028)*.12;
 float shine=(.54*b+bevel+.26*fres)*mix(1.,.36,rear);
 vec3 result=through*absorb*(1.-.41*fres)+tint*(.09+edge*.45);
 result+=col*shine*(.088+.912*lux)*(1.-result);
 gl_FragColor=vec4(result,1.);
 }
 }`});
}
export function fittings(deck,room,meshes,by,materials,flatten){
const scene=deck
for(const id of ['SU1L','SU1R','SU2L','SU2R','SU3']){
 const parts=by[id],body=parts.find(o=>o.material===materials[1]&&o.position.y>0)
 const small=id.startsWith('SU2'),oct=id==='SU3',radius=small?.015:oct?.021:.024
 const pins4=parts.filter(o=>o.material===materials[0]&&o.position.y<-.02)
 const plate=new T.Shape()
 plate.absarc(0,0,radius,0,Math.PI*2,false)
 const brass=new T.MeshStandardMaterial({color:0xb08c55,metalness:.76,roughness:.36,side:T.DoubleSide})
 const dark=new T.MeshStandardMaterial({color:0x100e0c,roughness:.72,side:T.DoubleSide})
 function piece(geo,m,x,y,z){
 const obj=new T.Mesh(geo,m);obj.name=id;obj.userData={id,base:m,l:0};obj.position.set(x,y,z);scene.add(obj);meshes.push(obj);parts.push(obj);return obj
 }
 function bore(x,z,r,key=false){
 const hole=new T.Path();hole.absarc(x-body.position.x,body.position.z-z,r,0,Math.PI*2,true);plate.holes.push(hole)
 piece(new T.CylinderGeometry(r*.99,r*.99,.0029,36,1,true),dark,x,.00366,z)
 piece(new T.CylinderGeometry(r*.995,r*.995,.00015,40),dark,x,.0022,z)
 if(!key){
 piece(new T.TorusGeometry(r*.89,r*.104,10,40),brass,x,.00515,z).rotation.x=Math.PI/2
 for(let i=0;i<2;i++)piece(new T.CylinderGeometry(r*.8,r*.63,.002,22,1,true,.14+i*Math.PI,2.86),brass,x,.00405,z)
 }
 }
 for(const pin of pins4)bore(pin.position.x,pin.position.z,small?.00112:oct?.00168:.00213)
 if(oct){bore(body.position.x,body.position.z,.00445,true);piece(new T.BoxGeometry(.002,.00012,.0024),dark,body.position.x,.00602,body.position.z+.0047)}
 const geo=new T.ExtrudeGeometry(plate,{depth:.00366,bevelEnabled:true,bevelSegments:3,bevelSize:.00017,bevelThickness:.00017,curveSegments:42})
 geo.rotateX(-Math.PI/2);geo.translate(0,.00017,0)
 body.quaternion.identity();body.geometry=geo
}
const kit=new T.Group();scene.add(kit)
function radial(stops){let c=document.createElement('canvas');c.width=c.height=256;let p=c.getContext('2d'),g=p.createRadialGradient(128,128,0,128,128,128);stops.forEach(([i,a])=>g.addColorStop(i,'rgba(255,255,255,'+a+')'));p.fillStyle=g;p.fillRect(0,0,256,256);return new T.CanvasTexture(c)}
const glow=radial([[0,1],[.08,.6],[.25,.18],[.56,.038],[1,0]])
const bulbs=[]
for(const [id,x,z,h,w,lag] of [['U1L',-150,28,94,1,.03],['U1R',150,28,94,1,.06],['U2L',-91,110,31,.39,.14],['U2R',91,110,31,.39,.11],['U3',0,23,53,.56,.2]]){
 let filament=new T.MeshBasicMaterial({toneMapped:false}),halos=[],big=w===1,rect=x===0
 let lamp=new T.PointLight(0xff6115,0,.105*w,2);lamp.position.set(x*.001,h*.001,(z+14*w)*.001);
 function halo(y,d,size,k){let sp=new T.Sprite(new T.SpriteMaterial({map:glow,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));sp.position.set(x*.001,y*.001,(z+d)*.001);sp.scale.setScalar(size*.001);kit.add(sp);halos.push([sp,k])}
 for(let t of [-1,1]){
 let a=big?65:rect?30:11,b=big?124:rect?73:49
 let pts=[[-3,a+5],[-2,a],[0,b],[2,a],[3,a+5]].map(([dx,y])=>V((x+t*(rect?6:2*w)+dx*w)*.001,y*.001,(z+t*w*3)*.001))
 kit.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),80,.00027*Math.sqrt(w),6,false),filament))
 if(big){
 for(let yy of [63,125]){
 let dir=yy>90?1:-1
 const arc=[[-3,-5],[-2,0],[0,1.1],[2,0],[3,-5]].map(([u,v])=>V((x+u)*.001,(yy+dir*v)*.001,(z+8*t)*.001))
 kit.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(arc),36,.00027,6,false),filament))
 }
 }
 halo(t>0?b:a,10*w,41*w,.82)
 halo(t>0?b:a,11*w,13*w,.85)
 }
 halo(h,18*w,85*w,.09);halo(h*.88,34*w,108*w,.39);halo(h*.88,34*w,24*w,.61)
 let copper=by[id].filter(o=>o.userData.base===materials[4])
 for(let o of copper){o.material=o.userData.base=o.material.clone()}
 bulbs.push(v=>{let dark=(1-room.value)**2,f=T.MathUtils.smoothstep(v,lag,1),c=new T.Color().setRGB(f*(2.6+3*dark),(.49+.52*dark)*f*f,(.078+.25*dark)*f*f*f)
 filament.color.copy(c);lamp.intensity=.00125*w*w*f*(1+3.8*dark)
 for(let o of copper)o.material.emissive.copy(c).multiplyScalar(.69)
 for(let [sp,k] of halos){sp.material.color.setRGB(1,.018+(.089+.085*dark)*f,.006+.012*dark);sp.material.opacity=f*k*(1+dark*(k<.1?3.2:1.45))}
 })
}
let seed=221,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)
function paintTex(w,h,fn){let c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex}
for(let [id,x,z,y,hh,brand,model] of [['U1L',-150,28,93,33,'Western Electric','300B'],['U1R',150,28,93,33,'Western Electric','300B'],['U2L',-91,110,29,20,'PHILIPS','EF184'],['U2R',91,110,29,20,'PHILIPS','EF184'],['U3',0,23,53,27,'GE','5AR4']]){
 const tex=paintTex(768,640,(p,w,h)=>{
 p.fillStyle=p.strokeStyle='#fff9e9';p.lineWidth=7;p.textAlign='center'
 function write(t,y,f){p.font=f;p.fillText(t,384,y,702)}
 if(brand==='GE'){p.beginPath();p.arc(384,160,135,0,7);p.stroke();p.beginPath();p.arc(384,160,118,0,7);p.stroke();write('GE',205,'italic bold 139px Georgia')}
 else if(brand==='PHILIPS'){p.strokeRect(98,74,572,164);write(brand,196,'bold 123px Arial')}
 else{write(brand,205,'italic bold 106px Georgia');p.fillRect(76,237,616,6)}
 write(model,456,'bold 188px Arial');write(brand==='PHILIPS'?'M A D E  I N  H O L L A N D':'M A D E  I N  U . S . A .',529,'bold 35px Arial');write((id.endsWith('R')?'72 – 16':'69 – 42'),'598','38px monospace')
 p.globalCompositeOperation='destination-out'
 for(let i=0;i<4400;i++){let r=rand()**7*7+1;p.globalAlpha=rand()*.85+.15;p.fillRect(rand()*w,rand()*h,r*1.4,r)}
 for(let i=0;i<76;i++){let a=rand()*w,b=rand()*h;for(let k=0;k<66;k++)p.fillRect(a+rand()*49,b+rand()*32,rand()*10,rand()*6)}
 })
 const o=by[id].find(a=>a.userData.base===materials[27]),m=o.material.clone()
 m.uniforms={lux:room,stamp:{value:tex},origin:{value:V(x*.001,y*.001,z*.001)},high:{value:hh*.001}}
 m.vertexShader='varying vec3 wp;'+m.vertexShader.replace('N=normalize','wp=(modelMatrix*vec4(position,1.)).xyz;N=normalize')
 m.fragmentShader='varying vec3 wp;uniform vec3 origin;uniform float high;uniform sampler2D stamp;'+m.fragmentShader.replace(/}\s*$/, `
 vec3 q=wp-origin;vec2 uv=vec2(.5+atan(q.x,q.z)/1.78,.5+q.y/high);
 float ink=texture2D(stamp,uv).a*.76*(1.-rear);
 float alpha=gl_FragColor.a;float a2=alpha+ink*(1.-alpha);
 gl_FragColor=vec4((gl_FragColor.rgb*alpha*(1.-ink)+vec3(1.,.95,.84)*(.08+lux*.89)*ink)/a2,a2);}`)
 o.material=o.userData.base=m
}
const walls=[],res=new T.Vector2(),zero=new T.Vector2()
let capture
for(let o of meshes){
 const front=o.userData.base
 if(!front.uniforms?.stamp)continue
 const rearMat=front.clone()
 rearMat.side=T.BackSide
 for(let m of [front,rearMat]){
 Object.assign(m.uniforms,{lux:room,behind:{value:null},resolution:{value:res},rear:{value:m===front?0:1},wallMM:{value:o.name.startsWith('U1')?1.36:o.name==='U3'?1.03:.78},optical:{value:0}})
 }
 const back=new T.Mesh(o.geometry,rearMat);back.position.copy(o.position);back.quaternion.copy(o.quaternion);back.scale.copy(o.scale);back.layers.set(3);scene.add(back)
 walls.push({o,front,back,rearMat})
}

 for(let w of walls){
   w.o.userData.keep=true; w.back.userData.keep=true
   for(let m of [w.front,w.rearMat]){
    m.vertexShader='uniform mat4 localFromWorld;'+m.vertexShader.replace('wp=(modelMatrix','wp=(localFromWorld*modelMatrix')
    m.uniforms.localFromWorld={value:new T.Matrix4()}
   }
 }
 flatten(deck)
 return {tick(v){
   bulbs.forEach(f=>f(v));deck.updateWorldMatrix(true,false)
   for(let {front,rearMat} of walls)for(let m of [front,rearMat])m.uniforms.localFromWorld.value.copy(deck.matrixWorld).invert()
 },show(renderer,scene,cam,demo){
 if(!demo){
 for(let {o,front} of walls){o.layers.set(0);front.uniforms.optical.value=0}
 renderer.render(scene,cam);return
 }
 renderer.getDrawingBufferSize(res)
 if(!res.x||!res.y)return
 if(!capture||capture.image.width!==res.x||capture.image.height!==res.y){
 capture?.dispose();capture=new T.FramebufferTexture(res.x,res.y)
 capture.magFilter=capture.minFilter=T.LinearFilter
 }
 for(let {o,front,back,rearMat} of walls){
 o.layers.set(2);back.visible=o.visible;back.position.copy(o.position)
 for(let m of [front,rearMat]){m.uniforms.optical.value=1;m.uniforms.behind.value=capture}
 }
 renderer.render(scene,cam)
 renderer.autoClear=false
 try{
 for(let layer of [3,2]){
 renderer.copyFramebufferToTexture(capture,zero)
 cam.layers.set(layer);renderer.render(scene,cam)
 }
 }finally{cam.layers.set(0);renderer.autoClear=true}
}}}
