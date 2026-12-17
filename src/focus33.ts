import * as T from 'three'
import {box,orb,group,texture,V,glow} from './art'
import {at,flatten} from './atelier'
const P=Math.PI,tau=2*P,S=T.MathUtils.smoothstep
const beat=t=>{
 const f=((t%.82)+.82)%.82
 return Math.exp(-((f-.146)**2)*250)+.31*Math.exp(-((f-.33)**2)*144)
}
const opticalField=`
 varying vec2 v; varying vec3 norm; varying vec3 obj;
 uniform float tm; uniform float phase; uniform float intensity; uniform float noiseScale;
 uniform vec3 tint;uniform sampler2D grain;
 void main(){
  vec3 n=normalize(norm);float z=abs(n.z);
  vec2 p=obj.xy+obj.z*.06;
  vec2 warp=.03*vec2(sin(4.*p.y+tm),cos(p.x*3.+tm*.73));
  vec2 texUV=(p+warp)*noiseScale+.5;
  vec3 speck=texture2D(grain,texUV).rgb;
  float rim=pow(1.-z,1.65);
  float wall=.5+.5*cos(z*33.+2.*speck.r+phase);
  float folds=.53+.47*sin(12.*p.y+6.*cos(p.x*3.+tm*.2)+speck.g*8.);
  float angle=atan(p.y,p.x);
  float rays=pow(abs(sin(73.*angle+z*12.+speck.r*5.)),5.);
  float sides=.6+.4*dot(n,normalize(vec3(-.65,.67,.39)));
  vec3 base=tint*(.15+speck.g*.42+.38*rim+.12*folds);
  base+=tint*(wall*.57+speck.b*1.04+rays*.5)*pow(1.-z,.64);
  base+=vec3(.77,1.,1.)*pow(sides,16.)*.62;
  base+=tint*intensity*(.64+wall*.8+speck.r);
  base+=vec3(1.,.9,.66)*smoothstep(.76,.99,speck.b)*.39;
  gl_FragColor=vec4(base,.24+.2*speck.b+rim*.47+intensity*.14);
 }`
export function microscopeView(renderer,ui,tone){
 let seed=67435
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
 const scene=new T.Scene,eye=new T.OrthographicCamera(-1,1,1,-1,.1,12)
 eye.position.z=4;scene.background=new T.Color(0x020b12)
 const dust=texture(768,768,(c,w,h)=>{
  c.fillStyle='#030b13';c.fillRect(0,0,w,h)
  for(let j=0;j<52000;j++){
   const s=rand(),r=.7+3*s**6
   c.fillStyle='rgba(81,151,146,'+(.17+rand()*.66)+')';c.fillRect(rand()*w,rand()*h,r,r)
  }
  for(let i=0;i<1100;i++){
   const x=w*rand(),y=h*rand(),r=1.5+rand()**4*11
   const a=c.createRadialGradient(x,y,.2,x,y,r)
   a.addColorStop(0,'#080e27');a.addColorStop(.38,'#428cac9a');a.addColorStop(.6,'#acebf9de');a.addColorStop(1,'#3675cd00')
   c.fillStyle=a;c.fillRect(x-r,y-r,2*r,2*r)
  }
 })
 dust.wrapS=dust.wrapT=T.RepeatWrapping
 const clock={value:0}
 const env=new T.ShaderMaterial({uniforms:{tm:clock,grain:{value:dust}},vertexShader:`varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
 fragmentShader:`varying vec2 p;uniform float tm;uniform sampler2D grain;
 void main(){
  vec2 r=p*.29;vec3 a=texture2D(grain,r+tm*.002).rgb;
  float h=.5+.5*cos(p.x*4.+p.y*2.+sin(5.*p.y+tm*.17));
  vec3 b=texture2D(grain,r*1.7-tm*.003).rgb;
  gl_FragColor=vec4((vec3(.012,.066,.098)+vec3(.028,.076,.088)*h+.19*a+.14*b)*(1.-.76*smoothstep(.17,.52,length(p))),1.);
 }`})
 box(scene,env,0,0,-2,4,4,1,new T.PlaneGeometry)
 function membrane(parent,x,y,z,rad,seed,color,stretch=1){
  const p=at(parent,x,y,z),m=new T.ShaderMaterial({uniforms:{tm:clock,phase:{value:seed},noiseScale:{value:rad>.14?.96:.51},intensity:{value:0},grain:{value:dust},tint:{value:new T.Color(color)}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
   vertexShader:`uniform float tm;uniform float phase; varying vec2 v;varying vec3 norm;varying vec3 obj;
   void main(){ obj=position;v=uv;
    vec3 t=position*2.;
    float s=1.+.045*sin(4.*t.x+tm*1.2+phase)*cos(6.*t.y+phase)+.015*cos(16.*t.z+tm*1.4+t.x*5.);
    s+=.009*cos(24.*t.y+sin(t.x*9.)+phase+tm);
    norm=normalMatrix*normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position*s,1.);
   }`,fragmentShader:opticalField})
  box(p,m,0,0,0,rad*2,rad*2*stretch,rad*1.24,new T.SphereGeometry(.5,88,56))
  return {p,m}
 }
 const points=[]
 for(let i=0;i<1460;i++)points.push(rand()*2-1,rand()*2-1,-1.5+rand()*2)
 const grains=new T.BufferGeometry();grains.setAttribute('position',new T.Float32BufferAttribute(points,3))
 const flecks=new T.Points(grains,new T.PointsMaterial({size:.0032,transparent:true,opacity:.53,color:0xbeffff,blending:T.AdditiveBlending,depthWrite:false}))
 scene.add(flecks)
 function line(p,points,r,col,alpha=1){
  const curve=new T.CatmullRomCurve3(points.map(x=>new V(...x)))
  const geo=new T.TubeGeometry(curve,Math.max(8,points.length*3),r,5)
  const g=box(p,new T.MeshBasicMaterial({color:col,blending:T.AdditiveBlending,transparent:true,opacity:alpha,depthWrite:false}),0,0,0,1,1,1,geo)
  return g
 }
 function cell(s){
  const p=group(scene)
  const tissue=membrane(p,0,0,0,.302,s*2.37,0x69efff,.958)
  const nucleus=membrane(p,-.019,.004,.106,.132,s,0x90edff,1.14)
  const strand=new T.Group;p.add(strand)
  const node=at(p,0,0,.17)
  // Lamellae and a field of vesicles inside the translucent cell.
  const particles=at(p,0,0,0)
  const material=new T.MeshBasicMaterial({color:0x6fb8dd,blending:T.AdditiveBlending,transparent:true,opacity:.52,depthWrite:false})
  for(let j=0;j<166;j++){
   const a=j*2.4,r=.162+.118*rand(),d=.002+rand()**3*.019
   orb(particles,material,r*Math.cos(a),r*Math.sin(a)*.95,(rand()-.5)*.153,d,d,d)
  }
  flatten(particles)
  for(let j=0;j<13;j++){
   const path=[]
   for(let k=0;k<18;k++){
    const a=.847*j+k*.085,r=.159+.009*(j%5)+.004*k+.018*Math.cos(5*a+j)
    path.push([r*Math.cos(a),r*Math.sin(a),.074+.016*Math.cos(j)])
   }
   line(strand,path,.0026,j%2?0x639bda:0x66e9f7,.52)
  }
  for(let j=0;j<7;j++){
   const q=[]
   for(let k=0;k<=23;k++){
    let a=k*.274,r=.037+j*.01+.008*Math.cos(3*a+2*j)
    q.push([r*Math.cos(a),r*.97*Math.sin(a),.033*Math.sin(4*a+j)])
   }
   line(node,q,.0028,0xaceaf9,.39)
  }
  const flare=glow(node,0x47f6ff,0,0,.04,.443,.443,.81)
  return {p,update(t,strength,col){
   tissue.m.uniforms.intensity.value=strength*.43
   nucleus.m.uniforms.intensity.value=strength*.83
   tissue.m.uniforms.tint.value.copy(col);nucleus.m.uniforms.tint.value.copy(col)
   node.rotation.z=.061*t;particles.rotation.z=-.044*t
   strand.rotation.z=.138*t;nucleus.p.rotation.z=-.363*t
   const k=1+strength*.218
   nucleus.p.scale.set(k,k,k);node.scale.setScalar(k)
   flare.material.color.copy(col);flare.material.opacity=.32+strength*.92
  }}
 }
 for(let i=0;i<11;i++){
  const a=i*tau/11,d=.922+rand()*.28
  const m=membrane(scene,d*Math.cos(a),d*Math.sin(a),-.72,.13+.15*rand(),i,0x4586a4)
  m.m.uniforms.intensity.value=-.053
 }
 const host=cell(1),copy=cell(-1),branch=group(scene),links=[]
 function thread(points,r,c,alpha=.73){
  const g=line(branch,points,r,c,alpha)
  links.push({g,n:g.geometry.index.count})
 }
 for(let j=0;j<6;j++){
  const path=[]
  for(let i=0;i<41;i++){
   const t=i/40,a=t*22+j*1.047,w=(.006+.022*t)*Math.sin(t*P)
   path.push([.368-.531*t+w*Math.cos(a),.051+.129*Math.sin(t*P*2)+w*Math.sin(a),.214+.03*Math.sin(a)])
  }
  thread(path,j===0?.009:.0037,j===0?0xffefd2:0xff9d39)
 }
 const root=group(scene)
 for(let j=0;j<14;j++){
  const path=[]
  for(let k=0;k<22;k++){
   const a=k*.531+j*.981
   path.push([.38+.148*Math.sin(k*.22)+(.04+.004*k)*Math.sin(a),.044+.045*k,.031+.035*Math.cos(a)])
  }
  line(root,path,.0019+j%3*.0012,j%3?0xff955c:0xffffde,.58)
 }
 const tendril=group(scene)
 for(let j=0;j<39;j++){
  const path=[]
  for(let k=0;k<19;k++){
   const f=k/18,a=tau*j/39+.37*f*Math.sin(j*5)+.085*Math.sin(f*5+j)
   const r=.098+(.237+.075*Math.cos(j*8))*f
   path.push([r*Math.cos(a),r*Math.sin(a),.169+.054*Math.cos(a*3+f*6)])
  }
  const lineObj=line(tendril,path,.0013+.001*(j%3),j%3?0xff9251:0xfffaca,.71)
  lineObj.userData.n=lineObj.geometry.index.count
 }
 const scouts=group(scene)
 // A second, smaller network emerges only after the reference stops.
 for(let j=0;j<23;j++){
  const p=[],angle=j*2.4
  const d=.203+.216*rand()
  for(let k=0;k<=32;k++){
   const f=k/32,a=angle+.25*Math.sin(f*5+j*.2)*f+.58*f
   p.push([Math.cos(a)*(.157+f*d),Math.sin(a)*(.157+f*d),.144+.034*Math.sin(9*f+j)])
  }
  const wire=line(scouts,p,.0018+.0017*rand(),0xff9358,.62)
  wire.userData.n=wire.geometry.index.count
  const bulb=membrane(scouts,...p[32],.01+rand()*.02,j,0xff9b61)
  bulb.p.userData.tip=true
 }
 const io=glow(scene,0xff9738,.38,.02,.32,.193,.193,.9)
 const cold=new T.Color(0x6eefff),acid=new T.Color(0xff9744),dark=new T.Color(0x314754)
 const view=document.createElement('canvas')
 view.id='eyepiece33';view.hidden=true;ui.prepend(view)
 const ctx=view.getContext('2d')
 // The optics and annotations are drawn separately so the reticle stays
 // sharp during focusing. The offset between channels is 184 milliseconds.
 const field=new T.WebGLRenderTarget(1024,1024)
 const finish=new T.Scene,pass=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const screen=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{inputTex:{value:field.texture},aspect:{value:1},blur:{value:0},tm:clock},
 vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`varying vec2 v;uniform sampler2D inputTex; uniform float aspect,blur,tm;
 void main(){
 vec2 p=(v-.5)*vec2(aspect,1.)/min(1.,aspect);
 float r=length(p);
 vec3 bg=vec3(.005,.025,.045)+vec3(.016,.065,.085)*exp(-12.*abs(r-.475));
 if(r>.452){gl_FragColor=vec4(bg,1.);return;}
 vec2 uv=.5+p*(1.+.113*r*r);
 vec3 v0=texture2D(inputTex,uv).rgb;
 float f=blur+.0016*smoothstep(.28,.43,r);
 if(f>.0002){
   for(int j=0;j<16;j++){
    float a=float(j)*2.4;vec2 of=vec2(cos(a),sin(a))*f*sqrt(float(j)+.4);
    v0+=texture2D(inputTex,uv+of).rgb;
   }
   v0/=17.;
 }
 vec2 delta=p*r*.011;
 v0.r+=.23*(texture2D(inputTex,uv+delta).r-texture2D(inputTex,uv-delta).r);
 float g=fract(sin(dot(gl_FragCoord.xy+fract(tm*.7),vec2(42.157,23.87)))*7579.);
 vec3 image=pow(1.-exp(-v0*1.46),vec3(.77))*(1.-.86*smoothstep(.337,.458,r));
 gl_FragColor=vec4(image+g*.024,1.);
 }`})
 box(finish,screen,0,0,0,1,1,1,new T.PlaneGeometry(2,2))

 const cyan='#85f8ff',amber='#ffb275',white='#ddf8ff',gray='#82afc0'
 const lag=t=>.184*(1-S(t,6,8.85))
 const aPulse=t=>beat(t)*(1-S(t,10,11.9)), bPulse=t=>beat(t-lag(t))*S(t,3.1,5.3)
 const target=new T.Color
 function display(t,off,locked,hide,dt){
  view.hidden=hide
  clock.value+=dt
  const tm=clock.value,now=locked?t:tm,echo=S(t,2.98,6.64),lost=S(t,10,11.9),spores=S(t,11.92,15.3)
  const A=aPulse(now),B=bPulse(t),reach=S(t,.36,3.07)*(1-S(t,9.4,10.18))
  host.p.position.set(-.38,.04,0);copy.p.position.set(.38,.04,0)
  host.p.scale.set(1+A*.063-.24*lost,1-A*.038-.51*lost,1)
  host.p.rotation.z=-.24*lost
  host.update(tm,A,target.copy(cold).lerp(dark,lost))
  copy.p.scale.setScalar(.122+.878*echo+B*.067)
  copy.update(tm,B,target.copy(acid).lerp(cold,echo*(1-spores)))
  root.rotation.z=.045*Math.sin(tm*2)
  scouts.position.copy(copy.p.position)
  scouts.rotation.z=-.26*Math.cos(t*1.224)+.09*t
  scouts.scale.setScalar(.88+.096*B)
  scouts.visible=t>13
  if(scouts.visible)scouts.children.forEach((o:any,j)=>{
   const i=j>>1,f=S(t,13+(i%3)*.61,16.6+(i%6)*.52)
   if(o.userData.tip)o.scale.setScalar(S(f,.95,1)*(1+.23*Math.sin(t*6+i)))
   else o.geometry.setDrawRange(0,3*Math.floor(o.userData.n*f/3))
  })
  tendril.position.copy(copy.p.position);tendril.rotation.z=.13*Math.sin(t*2.7)+.18*t
  tendril.scale.setScalar(1+.13*B)
  tendril.children.forEach((o:any,j)=>o.geometry.setDrawRange(0,3*Math.floor(o.userData.n*S(t,11.84+(j%4)*.54,15.5+j%3)/3)))
  branch.visible=reach>0
  for(let {g,n} of links)g.geometry.setDrawRange(0,3*Math.floor(n*reach/3))
  io.position.set(.368-.531*reach,.051+.129*Math.sin(reach*tau),.32)
  io.material.opacity=.64+.29*Math.sin(tm*7)
  flecks.rotation.z=.033*tm
  screen.uniforms.blur.value=Math.abs(off)*.0065
  screen.uniforms.aspect.value=innerWidth/innerHeight
  const old=renderer.getRenderTarget()
  renderer.setRenderTarget(field);renderer.render(scene,eye);renderer.setRenderTarget(old);renderer.render(finish,pass)
  if(hide)return
  const dpr=Math.min(devicePixelRatio,2),w=Math.round(innerWidth*dpr),h=Math.round(innerHeight*dpr),size=Math.min(w,h)/1000,c=ctx
  if(view.width!==w||view.height!==h){view.width=w;view.height=h}
  c.setTransform(size,0,0,size,w/2,h/2);const W=w/2/size,H=h/2/size
  c.clearRect(-W,-H,2*W,2*H)
  function text(x,y,s,n=16,col=white,align='left'){
   c.font='bold '+n+'px Consolas, Microsoft YaHei, sans-serif';c.fillStyle=col;c.textAlign=align as CanvasTextAlign;c.fillText(s,x,y)
  }
  function pen(x,y,x1,y1,col,l=1.25){c.beginPath();c.moveTo(x,y);c.lineTo(x1,y1);c.strokeStyle=col;c.lineWidth=l;c.stroke()}
  for(const [r,col] of [[452,'#7cfaff66'],[459,'#6edbfe42'],[481,'#6196a644']] as const){
   c.beginPath();c.arc(0,0,r,0,tau);c.strokeStyle=col;c.stroke()
  }
  for(let j=0;j<240;j++){
   const a=j*tau/240,x=Math.cos(a),y=Math.sin(a),k=j%10?466:476
   pen(461*x,461*y,k*x,k*y,j%10?'#57819788':cyan,j%10?1:2)
  }
  for(let j=0;j<2;j++){
   const x=j?189:-189,y=-20,d=j?54+119*echo:172-26*lost,col=j?amber:cyan
   c.beginPath()
   for(let k=0;k<4;k++){const a=k*P*.5+.66;c.moveTo(x+d*Math.cos(a),y+d*Math.sin(a));c.arc(x,y,d,a,a+.25)}
   c.strokeStyle=col;c.stroke()
   text(x,y-d-12,j?'B  /  07-A':'A  /  REF',16,col,'center')
  }
  pen(-50,304,50,304,white,3)
  for(let i=-5;i<=5;i++)pen(i*10,304,i*10,304-(i%5?4:10),white)
  text(0,326,'10 μm',16,white,'center')
  const narrow=W<724,s=narrow?.83:1,L=-W+42,R=W-42,iy=narrow?310:155
  c.save();c.translate(L,-405);c.scale(s,s)
  text(0,0,'NE   /   PHASE    +    04',17,cyan)
  text(0,54,'活体相差成像',32);text(0,86,'07-A    /    陨冰融水',19,gray)
  if(!narrow){
   text(0,193,'480×',47);text(0,224,'物镜   40×    /    目镜   12×',16,gray)
   text(0,261,'λ  612.4 nm     ΔZ  4.80 mm',16,gray)
  }
  c.restore()
  const slide=locked?0:off
  c.save();c.translate(L,iy);c.scale(s,s)
  text(0,0,locked?'焦平面已锁定':'微调焦平面',21,locked?cyan:amber)
  text(0,37,'Z    '+(slide>=0?'+':'')+slide.toFixed(2)+' μm',21)
  for(let i=-12;i<=12;i++)pen(110+i*9,82,110+i*9,i%4?73:61,i===0?cyan:gray)
  pen(110+slide*90,50,110+slide*90,87,locked?cyan:amber,4)
  if(!narrow)text(0,128,'−1.20      0      +1.20',16,gray)
  c.restore()
  const rx=R-252*s
  c.save();c.translate(rx,-405);c.scale(s,s)
  text(0,0,'KINETICS    /    02 CH',17,cyan)
  text(0,54,!locked?'等待对焦':t<3.3?'单源搏动':t<8.65?'捕获第二脉冲':t<11.98?'双源同步':'参考信号消失',28,lost||t>3.3?amber:white)
  text(0,91,t<3.3?'Δt     —':lost?'A   0   /   B   73 bpm':'Δt   +'+Math.round(lag(t)*1000)+' ms',19,gray)
  c.restore()
  c.save();c.translate(rx,narrow?163:-129);c.scale(s,s)
  for(let j=0;j<2;j++){
   const col=j?amber:cyan,y=j*157
   text(0,y,j?'B    白丝末端':'A    参考细胞',18,col)
   for(let k=0;k<5;k++)pen(0,y+16+k*21,236,y+16+k*21,'#28586f66')
   for(let k=0;k<9;k++)pen(k*29.5,y+16,k*29.5,y+100,'#28586f66')
   c.beginPath()
   for(let i=0;i<=236;i++){
    const tt=t+(i-236)/59
    const f=locked?(j?bPulse(tt):aPulse(tt)):0
    c.lineTo(i,y+96-f*73-.85*Math.sin(i*.6+tm))
   }
   c.strokeStyle=col;c.lineWidth=2.4;c.stroke()
   c.fillStyle=col;c.beginPath();c.arc(236,y+96-(locked?j?B:A:0)*73,4,0,tau);c.fill()
  }
  if(!narrow){text(0,304,'4 s   /   相对光强',16,gray);text(0,363,'T + '+t.toFixed(2)+' s',24)}
  c.restore()
  const msg=!locked?'W / S  或滚轮调焦      Q  自动对焦      E  离开':t>17?'记录已保存   /   到旁边的终端复核':''
  if(msg){
   c.fillStyle='#02121de0';c.fillRect(-272,367,544,52);text(0,400,msg,20,white,'center')
  }
 }
 return {view,display}
}
