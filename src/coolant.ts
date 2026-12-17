import * as T from 'three'
import {V,box,glow,tube,orb,texture} from './art'
import {at,bevel,steel,black,brass,ice,amber,print,pipe,flatten,face} from './atelier'
import {alloy,enamel,ceramic} from './optics322'
import {finish} from './materials'
const P=Math.PI,blue='#55e5ff',edge='#238cfa',rust=finish(0xb6552b,'paint')
const ring=(g,m,y,r,d)=>{const a=box(g,m,0,y,0,1,1,1,new T.TorusGeometry(r,d,8,96));a.rotation.x=P/2;return a}
export const gate={half:2.16,bottom:2.18,top:3.98}
export function band(x,y){
 return {center:Math.abs(x)<gate.half,level:y-8>gate.bottom&&y-8<gate.top}
}
export function cooler(root,f){
 const plate=at(f,0,0,10.84)
 const active=at(root,0,0,10.84),rotor=at(active,0,0,0)
 const quiet=finish(0x1a2a36),chrome=finish(0x9aacb3)
 tube(plate,quiet,0,.051,0,3.576,.064,3.576)
 for(let i=0;i<3;i++)ring(plate,i===2?brass:chrome,.087,1.553+i*.094,.019)
 for(let j=0;j<24;j++){
  const b=at(plate,0,0,0,j*P/12)
  for(let i=0;i<6;i++)box(b,alloy,0,.089,.547+i*.163,.118+.039*i,.029,.123)
  bevel(b,j%3?steel:rust,0,.085,2.519,.318,.116,.542,.029)
  for(let k of [-1,1]){
   tube(b,black,k*.089,.147,2.702,.063,.026,.063)
   tube(b,steel,k*.089,.163,2.702,.041,.022,.041)
  }
  box(b,black,0,.146,2.469,.234,.018,.244)
  for(let i=0;i<4;i++)box(b,j%3?chrome:amber,0,.161,2.393+.052*i,.176,.022,.018)
 }
 for(let j=0;j<4;j++)tube(plate,[black,alloy,edge,steel][j],0,.095+.028*j,0,.94-.099*j,.038,.94-.099*j)
 print(plate,'K - 07',0,.202,0,.474,.19,ice).rotation.set(-P/2,0,P)
 const screen=texture(512,256,c=>{
  c.fillStyle='#051923';c.fillRect(0,0,512,256)
  c.fillStyle='#acebf7';c.font='bold 30px monospace';c.fillText('CRYO   /   K-07',20,43)
  c.fillStyle='#73f8ff';c.font='bold 49px monospace';c.fillText('−196.0°C',20,110)
  for(let i=0;i<55;i++){
   const h=24+19*Math.sin(i*.21)+35*Math.abs(Math.sin(i*3.52))
   c.fillStyle=i>45?'#e9813f':'#28afcf';c.fillRect(21+i*8.55,224-h,5,h)
  }
  c.strokeStyle='#8af5f9';c.lineWidth=4
  for(let i=0;i<4;i++){c.beginPath();c.arc(428,74,22+10*i,.45+i,.82*P*2+i);c.stroke()}
 })
 const panel=new T.MeshBasicMaterial({map:screen})
 for(let s of [-1,1]){
  // Vacuum jacket, feed manifolds and service lockers between the cylinders.
  for(let j=0;j<7;j++){
   const a=at(f,3.857*s,0,5.87+2*j,-s*P/2)
   for(let k of [-1,1]){
    tube(a,k===1?steel:brass,k*.153,3.139,.008,.068,5.732,.068)
    for(let y of [.611,2.23,3.92,5.556])tube(a,black,k*.153,y,.008,.113,.066,.113)
   }
   for(let y of [1.144,4.715]){
    bevel(a,enamel,0,y,.092,.432,.922,.182,.038)
    bevel(a,black,0,y,.195,.378,.78,.052)
    for(let i=0;i<8;i++)box(a,i===7?(j%3?ice:amber):steel,0,y-.288+i*.081,.234,.31,.031,.058).rotation.x=.36
   }
   const line=at(a,0,3.301,0)
   bevel(line,black,0,0,0,1.991,.67,.277,.057)
   for(let i of [-1,1])tube(line,i===1?rust:alloy,0,i*.174,.161,.131,2,.131).rotation.z=P/2
   bevel(line,steel,0,0,.209,.836,.513,.131,.042)
   face(line,panel,0,0,.281,.732,.366)
   for(let k of [-1,1])for(let i=0;i<4;i++)box(line,black,k*(.687+.056*i),0,.247,.03,.581,.036).rotation.z=.321
   if(j%2===0)for(let k of [-1,1]){
    pipe(a,k===1?black:steel,[[k*.194,2.371,.104],[k*.424,2.602,.29],[k*.832,2.713,.23],[k*.961,2.793,.015]],.038)
   }
  }
  for(let j=0;j<5;j++){
   const frame=at(f,0,0,5.873+2*j)
   bevel(frame,alloy,s*2.851,5.373,0,.316,2.74,.321,.053).rotation.z=-s*.738
   bevel(frame,black,s*2.778,5.404,-.172,.163,2.201,.043).rotation.z=-s*.738
   box(frame,j===2?amber:ice,s*2.721,5.449,-.202,.066,1.894,.031).rotation.z=-s*.738
   for(let i=0;i<3;i++)tube(frame,i===1?brass:alloy,s*(1.72+i*.278),5.891,0,.151,2.009,.151).rotation.x=P/2
   for(let k of [-1,1])bevel(frame,steel,s*1.986,5.865,k*.788,.816,.255,.082)
  }
  const valve=at(f,2.941*s,.033,10.84,-s*P/2)
  bevel(valve,alloy,0,.281,0,1.144,.483,1.084,.086)
  for(let i=0;i<4;i++){
   const r=at(valve,0,1.024,.024+i*.201)
   tube(r,[chrome,black,rust,steel][i],0,0,0,.61-i*.037,.237,.61-i*.037).rotation.x=P/2
   for(let k=0;k<8;k++)tube(r,steel,.258*Math.cos(k*P/4),.258*Math.sin(k*P/4),.146,.039,.121,.039).rotation.x=P/2
  }
  for(let k of [-1,1]){
   pipe(valve,k===1?brass:chrome,[[.212*k,.296,.412],[.476*k,.657,.238],[.557*k,1.21,0],[.404*k,1.513,-.335],[.212*k,1.618,-.693]],.051)
   for(let i=0;i<5;i++)bevel(valve,black,k*.465,.61+.147*i,.023,.156,.062,.211)
  }
 }
 // Cold light belongs to the floor. The two higher rims mark the actual acceptable altitude.
 ring(active,blue,.17,2.135,.062);ring(active,edge,.14,2.257,.022)
 for(let j=0;j<36;j++){
  const b=at(rotor,0,0,0,j*P/18)
  box(b,j%3?edge:blue,0,.165,1.915,.198,.023,.084)
  if(j%3===0)glow(b,0x1edbff,0,.178,2.121,1.264,.663,.53)
 }
 const fade=new T.ShaderMaterial({
  transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,
  uniforms:{time:{value:0},on:{value:0},fill:{value:0}},
  vertexShader:'varying vec2 st; void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 st;uniform float time,on,fill;
  void main(){
    float v=st.y;
    float lo=.548,hi=.999;
    float stripe=1.-smoothstep(.0,.007,min(abs(v-lo),abs(v-hi)));
    float sweep=exp(-abs(fract(v-.29*time)-.5)*46.);
    float off=1.-step(.61,fract(st.x*48.));
    float shaft=pow(max(0.,cos(st.x*75.3982)),44.);
    float a=.42*exp(-v*9.)+.035*step(lo,v)+.1*sweep+.37*off*stripe+.082*shaft;
    vec3 c=mix(vec3(.025,.48,1.),vec3(.01,1.,.72),on);
    gl_FragColor=vec4(c,a+.46*step(st.x,fill)*stripe);
  }`
 })
 box(active,fade,0,1.99,0,1,1,1,new T.CylinderGeometry(2.131,2.131,3.98,88,1,true))
 flatten(rotor)
 return (clock,ready,on,charge,cold)=>{
  active.visible=ready&&cold<.42
  if(!active.visible)return
  rotor.rotation.y=.161*clock
  fade.uniforms.time.value=clock;fade.uniforms.on.value=Number(on);fade.uniforms.fill.value=charge
 }
}
export function flightHUD(cam,x,y,yaw,armed,charge){
 const {center,level}=band(x,y),h=y-8,ok=center&&level
 const side=-x*Math.cos(yaw),front=x*Math.sin(yaw)
 const key=Math.abs(side)>Math.abs(front)?(side>0?'D':'A'):(front>0?'W':'S')
 const p=new V(0,8.29,10.84).project(cam)
 const behind=p.z>1||p.z<0
 const left=behind?50:T.MathUtils.clamp((1+p.x)*50,16,81)
 const top=behind?70:T.MathUtils.clamp((1-p.y)*50,19,69)
 const arrow=behind?'↶ 蓝环在身后':p.y<-.38?'↓ 下方甲板 · 蓝环':p.x<-.68?'← 蓝环':p.x>.62?'蓝环 →':p.y>.62?'↑ 蓝环':'◇ 低温蓝环'
 const color=ok?'#6effd0':'#66e5ff'
 const height=level?'高度就绪':h<gate.bottom?'空格 ↑ 上浮':'Shift ↓ 下潜'
 return `<div class="pilot36" style="color:${color}">
 <small>K-07　/　热源投放　　${Math.floor(charge*100)}%</small>
 <div class="alt36">${h.toFixed(2)} m　<span>${height}</span></div>
 <div class="rail36"><span style="left:${100*gate.bottom/5.3}%;width:${100*(gate.top-gate.bottom)/5.3}%"></span><div style="left:${100*h/5.3}%"></div></div>
 <small>2.2 – 3.9 m · ${center?'中轴就绪':'按 '+key+' 回中轴'}</small>
 <div class="prime36">${!armed?'按 Q 启动热源':ok?'正在充能 · 自动投放':'电量回落 · 返回投放区'}<div style="width:${100*charge}%"></div></div>
 </div><div class="mark36" style="left:${left}%;top:${top}%">${arrow}　/　无需靠近</div>`
}

export function bulkhead(f){
 const glass=new T.MeshPhysicalMaterial({metalness:.6,roughness:.09,color:0x1b414e,clearcoat:1})
 const metal=finish(0x7e92a8)
 const back=at(f,0,0,3.901)
 bevel(back,steel,0,3.09,.066,3.668,.133,.312)
 for(const k of [-1,1]){
  const leaf=at(back,k*.787,0,0)
  bevel(leaf,steel,k*.847,1.462,.046,.201,2.97,.355)
  bevel(leaf,black,k*.847,1.461,.229,.107,2.596,.043)
  for(let j=0;j<13;j++)box(leaf,j%4?metal:amber,k*.847,.295+j*.192,.26,.091,.086,.014)
  bevel(leaf,black,-k*.223,1.731,.104,.736,.584,.112,.08)
  bevel(leaf,metal,-k*.223,1.731,.142,.698,.546,.092,.067)
  bevel(leaf,glass,-k*.223,1.731,.188,.603,.439,.047,.063)
  for(let j=0;j<7;j++)box(leaf,black,-k*.223,1.548+.06*j,.218,.552,.014,.018)
  for(let j=0;j<4;j++){
   const lock=at(leaf,k*.345,.402+.562*j,.177)
   bevel(lock,metal,0,0,0,.604,.145,.087)
   bevel(lock,black,0,0,.043,.47,.096,.042)
   for(let s of [-1,1])tube(lock,s===1?rust:alloy,s*.167,0,.063,.067,.164,.067).rotation.z=P/2
   bevel(lock,ice,0,0,.074,.105,.014,.023)
  }
  for(let y of [.197,1.124,2.319]){
   bevel(leaf,steel,-k*.292,y,.098,.624,.184,.074)
   for(let j=0;j<6;j++)bevel(leaf,j%2?black:rust,-k*.292+.087*(j-2.5),y,.137,.061,.133,.014,.004).rotation.z=-k*.4
  }
  bevel(leaf,black,-k*.209,.628,.113,.739,.566,.13,.04)
  for(let i=0;i<9;i++)box(leaf,alloy,-k*.209,.415+.053*i,.188,.646,.028,.045).rotation.x=.41
  print(leaf,k===1?'02   /   STBD':'01   /   PORT',-k*.261,1.315,.118,.516,.079,'#192a3d')
  for(let j=0;j<3;j++){
   const module=at(back,k*2.821,.574+j*1.161,.016)
   bevel(module,alloy,0,0,0,2.093,1.13,.409,.056)
   bevel(module,black,0,0,.199,1.934,.999,.13)
   for(let i=0;i<3;i++){
    const drawer=at(module,(i-1)*.622,.014,.233)
    if(i===1&&k===1&&j===0){
     for(let s of [-1,1])bevel(drawer,steel,s*.287,0,.403,.046,.733,.804)
     bevel(drawer,rust,0,-.365,.407,.6,.069,.806)
     bevel(drawer,enamel,0,-.589,1.002,.6,.61,.065).rotation.x=-.882
     print(drawer,'GALLEY  /  03',0,-.57,1.067,.516,.102,'#152333').rotation.x=-.882
    }else{
     bevel(drawer,i===1?steel:alloy,0,0,.071,.595,.931,.115,.038)
     bevel(drawer,black,0,.227,.13,.348,.086,.038)
     box(drawer,i===j?amber:ice,0,.227,.152,.214,.016,.014)
     for(let h=0;h<6;h++)box(drawer,black,0,-.308+.04*h,.133,.341,.024,.012)
    }
   }
  }
 }
}
