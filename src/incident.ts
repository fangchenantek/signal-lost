import {cabinet} from './layout'
import * as T from 'three'
import {box,orb,tube,group,batch,label,glow,texture,V} from './art'
import {casting,pipe,decal} from './industry'
import {finish} from './materials'
import {mess,chair} from './mess'
import {mist} from './mist'
import {eva} from './eva'
const chalk=finish(0xc1caca,'paint'),hull=finish(0x364959),seat=finish(0x202637),iron=finish(0x111923),rescue=finish(0xc45419,'paint')
const frost='#8decff',gold='#ff9633'
function flame(){
 return new T.ShaderMaterial({depthWrite:false,transparent:true,side:T.DoubleSide,uniforms:{clock:{value:0},heat:{value:1}},
 vertexShader:`varying vec2 st; varying float seed;
 void main(){st=uv;seed=modelMatrix[3].x*73.+modelMatrix[3].z*11.;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec2 st; varying float seed; uniform float clock,heat;
 float hash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 float fb(vec2 p){return .55*noise(p)+.28*noise(p*2.1)+.13*noise(p*4.3)+.065*noise(p*8.8);}
 void main(){
 float y=st.y,x=st.x*2.-1.;
 vec2 p=vec2(x*2.+mod(seed,75.),y*3.-clock*2.76);
 float warp=fb(p*1.3+clock*.21)-.5;
 x+=warp*(.34+y*.92)+y*.16*sin(clock*2.4+seed);
 float n=fb(p*vec2(2.25,1.02)+warp*2.);
 float plume=1.-abs(x)*1.34-y*1.42+(n-.56)*1.7;
 float f=clamp(plume*heat-.52*(1.-heat),0.,1.);
 vec3 fire=mix(vec3(.8,.037,.002),vec3(3.2,.48,.012),smoothstep(.04,.47,f));
 fire=mix(fire,vec3(5.,2.6,.56),smoothstep(.43,.86,f));
 float smoke=smoothstep(.27,.82,n)*(1.-smoothstep(.15,.92,abs(x)))*smoothstep(.09,.48,y);
 float edge=smoothstep(0.,.055,st.y)*(1.-smoothstep(.72,1.,st.y))*(1.-smoothstep(.73,1.,abs(st.x*2.-1.)));
 float a=smoothstep(.0,.19,f);
 gl_FragColor=vec4(mix(vec3(.043,.04,.047)*(.35+n),fire,a),edge*max(a,.71*smoke)*heat);}`})
}
function breach(parent,x,z,count,span){
 const g=group(parent);g.position.set(x,0,z)
 const mat=flame(),damage=group(g)
 const ash=texture(256,256,c=>{
  const grad=c.createRadialGradient(128,128,24,128,128,125)
  grad.addColorStop(0,'#040203ff');grad.addColorStop(.67,'#1b0906da');grad.addColorStop(1,'#18080200')
  c.fillStyle=grad;c.fillRect(0,0,256,256)
 })
 const embers=[]
 for(let i=0;i<count;i++){
  const zz=(i/(count-1)-.5)*span,xx=.29*Math.sin(i*5.3),h=2.09+.88*(1+Math.cos(i*8.7))
  decal(damage,ash,xx,.026+i*.0005,zz,4.85,3.91).rotation.x=-1.571
  for(let j=0;j<2;j++)box(g,mat,xx,-.28+h*.5,zz,1.94-j*.35,h,1,new T.PlaneGeometry()).rotation.y=j*1.571+.12*Math.sin(i)
  for(let j=0;j<10;j++){
   const o=box(damage,j%3?iron:hull,xx+Math.sin(j*i+2)*1.52,.062,zz+.5*Math.cos(j),.31,.084,.157)
   o.rotation.set(.31*Math.sin(j),j*i,.25)
   embers.push(new V(xx,.05,zz))
  }
 }
 for(let s of [-1,1]){
  casting(damage,iron,0,1.61,s*span*.51,.84,3.08,.54).rotation.z=s*.19
  for(let j=0;j<8;j++)pipe(damage,j%3?hull:rescue,[[.28,.78+j*.25,s*span*.51],[.62,.57+j*.21,s*span*.472],[.81+.39*Math.cos(j),.42+j*.13,s*(span*.5-.72)]],.038)
 }
 batch(damage)
 const geo=new T.BufferGeometry().setFromPoints(embers),sparks=new T.Points(geo,new T.PointsMaterial({color:0xffad35,size:.033,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 sparks.frustumCulled=false;g.add(sparks)
 const lamp=new T.PointLight(0xff5014,46,10);lamp.position.set(-.97,1.28,0);g.add(lamp)
 return (t,on)=>{
  mat.uniforms.clock.value=t;mat.uniforms.heat.value=on
  lamp.intensity=on*(87+21*Math.sin(22*t)+12*Math.sin(39*t))
  sparks.visible=on>.05
  if(sparks.visible)embers.forEach((e,i)=>{
   const q=(t*.77+i*.618)%1
   geo.attributes.position.setXYZ(i,e.x+.41*Math.sin(i+q*5),q*3.52,e.z+.31*Math.cos(i*3+q*6))
  })
  geo.attributes.position.needsUpdate=true
 }
}
export function rack(g,x,z,a,num,register=true){
 const p=group(g);p.position.set(x,0,z);p.rotation.y=a;if(register)cabinet(x,z,a,1.18,1.07,.12)
 casting(p,iron,0,1.47,0,1.17,2.94,.797)
 for(let s of [-1,1])casting(p,hull,s*.524,1.46,.42,.091,2.83,.134)
 for(let i=0;i<15;i++){
  const y=.2+.164*i
  casting(p,i%4?hull:iron,0,y,.435,.94,.144,.066,.009)
  for(let j=0;j<12;j++){
   box(p,iron,-.39+.06*j,y,.477,.047,.081,.028)
   if((i*j+num)%7<3)box(p,j%3?'#72ff95':gold,-.39+.06*j,y+.043,.496,.025,.014,.01)
  }
  box(p,frost,.384,y,.485,.065,.024,.02)
 }
 for(let j=0;j<8;j++)pipe(p,[rescue,iron,hull][j%3],[[.09+.042*j,2.49,.525],[.441,2.39-j*.05,.648],[.48,1.46-j*.12,.639],[.21-j*.066,1.019-.12*j,.516]],.012)
 label(p,'NET   /   0'+num,0,2.733,.43,.682,.104)
 batch(p)
}
export function additions(deck,lamp){
 const dorm=group(deck),helm=group(deck)
 // There are two mutually exclusive fire lights. Preserve the same lighting
 // program in the connecting corridors, where neither fire is visible.
 const unlit=new T.PointLight(0,0,0)
 deck.add(unlit)
 const fire=breach(dorm,82,72,15,12.96),aux=breach(helm,8.3,18,4,2.51)
 for(let x of [75,77.7,80,85,88,91,94,96])lamp(x,4.6,72,x<82?0xffab74:0x8acaff,60)
 for(let j=0;j<4;j++)rack(helm,27.4+j*1.27,20.35,Math.PI,j+1)
 for(let j=0;j<2;j++)rack(dorm,74,68.1+j*1.33,1.571,j+5)
 for(let x of [75,79,84,89,94,97]){
  casting(dorm,hull,x,6.31,72,.37,.59,13.84)
  for(let s of [-1,1]){
   casting(dorm,iron,x,5.91,72+s*3.46,.74,.34,4.5)
   box(dorm,'#ffe1ba',x,5.725,72+s*3.46,.318,.034,3.76)
   pipe(dorm,hull,[[x,6.26,72+4.44*s],[x,5.75,72+5.68*s],[x,3.8,72+6.61*s]],.16)
  }
 }
 lamp(76.5,3.52,76,0x8bdeff,42)
 lamp(29.1,2.8,18.5,0x76dfff,54)
 for(let i=0;i<4;i++){
  const x=85.75+i*1.51
  for(let j=0;j<2;j++){
   let y=.37+j*1.48
   casting(dorm,hull,x,y+.507,65.74,1.5,1.41,1.36)
   casting(dorm,iron,x,y+.53,65.91,1.357,1.17,1.27)
   casting(dorm,chalk,x,y+.127,66.21,1.28,.187,.757,.071)
   casting(dorm,seat,x-.31,y+.25,66.23,.574,.151,.422,.061)
   box(dorm,'#ffcd93',x,y+1.015,66.559,1.103,.024,.024)
   label(dorm,'B 0'+(1+i*2+j),x,y+.565,66.554,.516,.121)
  }
 }
 for(let i=0;i<3;i++){
  const x=75+i*1.73
  casting(dorm,iron,x,1.39,77.51,1.504,2.741,.866)
  box(dorm,frost,x,2.48,77.05,.943,.031,.018)
  // Cradle the life support pack and retain each boot.
  casting(dorm,hull,x,.378,76.856,.912,.113,.546,.031)
  for(const s of [-1,1]){
   casting(dorm,seat,x+s*.416,1.412,77.021,.092,2.029,.195,.019)
   casting(dorm,hull,x+s*.235,1.781,76.948,.223,.073,.278,.011)
   casting(dorm,rescue,x+s*.423,1.79,76.944,.074,.224,.107,.013)
   for(let k=0;k<4;k++)box(dorm,k===i?gold:hull,x+s*.416,1.03+k*.056,76.916,.042,.023,.018)
   casting(dorm,iron,x+s*.137,.444,76.681,.239,.078,.09,.016)
   box(dorm,gold,x+s*.137,.451,76.627,.089,.012,.011)
  }
  label(dorm,'EVA    /    0'+(i+1),x,.239,77.061,.643,.094,'#bad7e6',Math.PI)
  const suit=eva(dorm,'hung',i+1);suit.position.set(x,2.122,76.89);suit.rotation.y=Math.PI
 }
 mess(dorm,lamp)
 const mistCycle=mist(dorm)
 for(let j=0;j<5;j++){
  const x=94+(j-2)*1.27
  casting(dorm,hull,x,1.41,65.95,1.238,2.81,.873)
  casting(dorm,iron,x,1.41,66.436,1.124,2.618,.127)
  if(j!==2)casting(dorm,chalk,x,1.415,66.541,1.04,2.41,.126)
  label(dorm,'0'+(j+7),x,2.07,66.632,.472,.261,j===2?gold:'#1a3544')
  casting(dorm,seat,x+.364,1.285,66.646,.085,.387,.108)
  for(let i=0;i<6;i++)box(dorm,hull,x,.54+i*.058,66.608,.617,.021,.036)
 }
 const card=group(dorm)
 casting(card,rescue,94,1.015,66.595,.45,.278,.056,.012)
 label(card,'E9  /  09',94,1.015,66.632,.374,.068)
 glow(card,0xffbf4a,94,1.015,66.703,1.53,1.27,.7)
 label(dorm,'09   /   佳佳',94,3.19,66.42,1.924,.346,gold)
 label(dorm,'CREW    /    船员生活区',73.49,3.481,74.98,3.51,.335,frost,-1.57)
 for(let s of [-1,1])for(let j=0;j<3;j++){
  const x=19+s*(5.6+j*1.02),z=13.2+.3*Math.cos(j)
  casting(helm,hull,x,.486,z-1,.704,.94,.686,.079)
  casting(helm,chalk,x,.981,z-1,1.014,.164,1.074,.061)
  casting(helm,hull,x,1.084,z-1,1.008,.078,1.062,.028)
  for(const dir of [-1,1])pipe(helm,chalk,[[x+dir*.416,.045,z-.671],[x+dir*.45,.825,z-.671],[x+dir*.45,1.06,z-1.29],[x+dir*.45,1.772,z-1.41]],.036)
  box(helm,frost,x,.965,z-.456,.856,.015,.013)
  casting(helm,chalk,x,1.42,z-1.35,.999,.825,.13,.052).rotation.x=-.25
  casting(helm,iron,x,1.42,z-1.31,.94,.74,.115).rotation.x=-.25
  const display=texture(512,320,c=>{
   c.fillStyle='#081628';c.fillRect(0,0,512,320)
   c.strokeStyle='#17405c';c.lineWidth=2
   for(let u=0;u<512;u+=24){c.strokeRect(u,0,24,320);c.strokeRect(0,u,512,24)}
   c.fillStyle=frost;c.font='bold 23px monospace'
   c.fillText(['ORBITAL','RELAY','COMMS'][j]+'    /    NE - 0'+(s<0?j+1:j+4),22,38)
   c.lineWidth=3
   for(let k=0;k<4;k++){
    c.strokeStyle=k===2?gold:frost;c.beginPath()
    if(j===0)c.ellipse(162,180,116,31+k*19,.34*k,0,6.283)
    else if(j===1)c.arc(162,180,26+k*23,k*.8,k*.8+4.6)
    else for(let u=0;u<256;u++)c.lineTo(27+u,95+k*56+19*Math.sin(u*.21+k)*Math.cos(u*.05))
    c.stroke()
   }
   c.font='20px monospace'
   for(let k=0;k<6;k++){
    c.fillStyle=k===j?gold:frost;c.fillText([' AZ ',' EL ',' RX ',' TX ','CLK ','SIG '][k]+(132+(k*33+j*12)%201)+'.0',328,85+k*38)
    c.fillRect(340,95+k*38,50+((k+j)*59)%103,4)
   }
  })
  box(helm,new T.MeshBasicMaterial({map:display}),x,1.435,z-1.244,.881,.612,1,new T.PlaneGeometry()).rotation.x=-.25
  for(let i=0;i<10;i++)box(helm,i%4?frost:gold,x-.356+.08*i,1.142,z-.754,.045,.014,.064)
  if(j!==1)chair(helm,x,z+.431,1,j+s)
  lamp(x,3.47,z+.693,0xa5e6ff,88)
 }
 for(let j=0;j<9;j++){
  const x=7.41+j*3
  pipe(helm,iron,[[x,.63,4.57],[x,4.68,4.76],[x,7.59,7.19],[x,7.64,19.37]],.186)
  box(helm,frost,x,7.411,12.31,.065,.034,10.12)
 }
 for(let x of [11,16,21,26]){
  casting(helm,chalk,x,1.012,5.4,4.78,.74,.89)
  casting(helm,hull,x,1.69,5.31,4.74,.924,.22).rotation.x=-.193
  for(let j=-2;j<=2;j++){
   const u=x+j*.91
   casting(helm,seat,u,1.7,5.457,.85,.689,.061).rotation.x=-.193
   for(let k=-3;k<=3;k++)box(helm,k===0?gold:frost,u+.092*k,1.63,5.582,.046,.03+.28*Math.abs(Math.sin(k*13+j)),.013)
  }
 }
 label(helm,'NAVIGATION     /     导航舱',31.61,3.54,11,4.03,.41,frost,1.57)
 batch(helm);batch(dorm)
 let out=-1
 return (v,t,q)=>{
  dorm.visible=v.x>45&&v.z>47;helm.visible=v.x<59&&v.z<46;unlit.visible=!dorm.visible&&!helm.visible
  out=q.suppression?q.suppressedAt??(t-2):-1
  if(dorm.visible){mistCycle(q.suppression?t-out:-1,v);fire(t,!q.suppression?1:Math.max(0,1-(t-out)*.58));card.visible=!q.card}
  if(helm.visible)aux(t,1)
 }
}
