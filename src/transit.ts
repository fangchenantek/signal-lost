import {cabinet} from './layout'
import * as T from 'three'
import {emblem} from './brand'
import {box,group,tube,orb,glow,label,texture,batch,V} from './art'
import {finish} from './materials'
import {casting,pipe,decal} from './industry'
import {setProp} from './gear27'
import {garden} from './abyss'

const armor=finish(0xa6b7bf,'paint'),ink=finish(0x12212d),alloy=finish(0x475d69),oxide=finish(0xd75c24,'paint')
const ice='#8eeeff',warm='#ffad48'
const silica=new T.MeshPhysicalMaterial({color:0x3b8ca7,roughness:.13,clearcoat:1,transparent:true,opacity:.31,depthWrite:false,side:T.DoubleSide})
export function balustrade(p,x,z,dx,dz){
 const a=dx?Math.PI/2:0
 for(let [y,r,m] of [[5.071,.092,alloy],[5.012,.032,ice],[4.22,.051,ink]]){
  const o=tube(p,m,x,y,z,r,1.006,r)
  if(!dx)o.rotation.set(0,0,Math.PI/2)
  else o.rotation.set(Math.PI/2,0,0)
 }
 const ox=dx?0:.466,oz=dx?.466:0
 const glass=box(p,silica,x,4.614,z,.904,.708,.019);glass.rotation.y=a
 tube(p,ink,x+ox,4.58,z+oz,.077,1.012,.077)
 for(let y of [4.14,4.86,5.045])tube(p,y===4.86?oxide:armor,x+ox,y,z+oz,.116,.092,.116)
 for(let j=0;j<3;j++)box(p,j===0?ice:alloy,x+ox*(.17+j*.15),4.338,z+oz*(.17+j*.15),.026,.111,.029).rotation.set(0,a,-.46,'YXZ')
}
function autoLocks(deck){
 const doors=[]
 for(let [x,z,turn,type,name] of [[56,56.3,0,0,'中转厅'],[40,42,1,1,'货运舱'],[72.8,42,1,0,'检疫区'],[77.5,42,1,2,'污染'],[32,60,1,0,'维修区'],[79,60,1,2,'故障'],[79,11,1,1,'救援坞']]){
  const frame=group(deck),rig=group(frame),panes=[]
  frame.position.set(x,0,z);frame.rotation.y=turn*Math.PI/2
  for(let s of [-1,1]){
   casting(rig,ink,s*2.92,1.79,0,.23,3.6,.63,.044)
   casting(rig,armor,s*2.89,1.84,0,.22,2.71,.72)
   box(rig,type===2?'#ff5224':ice,s*2.89,2,0,.054,1.93,.76)
   for(let f of [-1,1]){
    casting(rig,ink,s*2.84,1.51,f*.427,.297,.526,.13)
    box(rig,type===2?warm:ice,s*2.84,1.55,f*.503,.176,.184,.029)
   }
   const leaf=group(frame);panes.push(leaf)
   const cx=s*1.47
   box(leaf,type===1?alloy:silica,cx,1.766,0,2.88,3.48,.079)

   for(let j of [0,1])casting(leaf,ink,s*(.051+j*2.811),1.735,0,.105,3.47,.192)
   for(let [y,h,m] of [[.23,.46,ink],[.44,.074,armor],[.61,.023,ice],[1.2,.069,armor],[3.137,.59,alloy],[2.788,.038,type===2?warm:ice]])box(leaf,m,cx,y,0,2.92,h,.161)
   for(let j=0;j<14;j++)box(leaf,j%3?armor:warm,s*(.26+j*.182),1.34,0,.094,.039,.134)
   if(type===1)for(let j of [-1,1]){
    casting(leaf,armor,cx,2.057,j*.079,2.57,1.29,.147,.067)
    casting(leaf,ink,cx,2.08,j*.161,2.24,.72,.058)
    for(let k=0;k<7;k++)box(leaf,alloy,cx,1.83+.082*k,j*.198,2,.033,.02)
   }
   if(type===2){
    leaf.rotation.z=s*.092;leaf.position.x=s*2.16
    for(let k=0;k<8;k++)pipe(rig,ink,[[s*2.57,3.37,k*.04],[s*2.33,2.83,k*.04],[s*(2.46+.15*Math.sin(k)),2.22+.34*Math.cos(k),k*.048]],.017)
   }
   batch(leaf);leaf.traverse(o=>{if(o.material===silica)o.userData.barrier=true})
  }
  casting(rig,ink,0,3.541,0,6,.54,.83)
  for(let f of [-1,1]){
   label(rig,name+'    /    '+(type===2?'FAULT':type?'LIFT':'AUTO'),0,3.565,.43*f,1.95,.211,type===2?warm:ice,f<0?Math.PI:0)
   for(let s of [-1,1])box(rig,type===2?warm:ice,2*s,3.49,f*.43,1.27,.03,.013)
  }
  batch(rig);doors.push({frame,panes,type,turn,x,z,u:0})
 }
 function step(p,bugs,dt,sound){
  for(let d of doors){
   const {frame,panes,type,turn,x,z}=d
   frame.visible=Math.hypot(p.x-x,p.z-z)<38
   if(type===2)continue
   const detects=v=>v.y<2.5&&Math.abs(v.x-x)<(turn?5.7:3.29)&&Math.abs(v.z-z)<(turn?3.29:5.7)
   const open=detects(p)||bugs.some(b=>b.active&&detects(b.g.position))
   if(open&&!d.u&&dt&&frame.visible)sound.door(frame.position)
   d.u=dt?T.MathUtils.clamp(d.u+dt*(open?1.73:-.85),0,1):+open
   const f=d.u*d.u*(3-2*d.u)
   panes.forEach((leaf,i)=>{
    leaf.visible=f<1
    if(type===1)leaf.position.y=3.65*f
    else leaf.position.x=(i?1:-1)*3.12*f
   })
  }
 }
 return {step,doors}
}
export function panel(title,number,legend='⚠   LOCKDOWN     /     DECK   '+number){
 return texture(1536,576,c=>{
  c.fillStyle='#04121e';c.fillRect(0,0,1536,576)
  for(let j=0;j<39;j++){
   c.fillStyle='#103648';c.fillRect(0,16*j,1536,1);c.fillRect(40*j,0,1,576)
  }
  c.fillStyle='#7cfaff';c.font='bold 33px monospace';emblem(c,13,36,42);c.fillText('E9    /    NEW EARTH                 INTERNAL   NETWORK     +     '+number,57,72)
  c.fillStyle='#e8fdff';c.font='bold 121px Microsoft YaHei';c.fillText(title,56,257,920)
  c.fillStyle='#ff8744';c.font='bold 44px monospace';c.fillText(legend,63,349,928)
  for(let i=0;i<136;i++){
   const h=15+Math.abs(Math.sin(i*1.713)*Math.cos(i*.27))*87
   c.fillStyle=i%19<3?'#ff9a49':'#4ebec9';c.fillRect(68+i*6,526-h,4,h)
  }
  c.translate(1221,308)
  // Vector hazard pictograms drawn directly into the display atlas.
  c.save();c.strokeStyle=c.fillStyle='#ffb64d'
  if(['02','03','04','05'].includes(number)){
   c.beginPath();c.arc(0,0,34,0,2*Math.PI);c.fill()
   for(let j=0;j<3;j++){
    c.rotate(Math.PI*2/3)
    if(number==='03'||number==='04'){
     c.beginPath();c.arc(0,-79,86,-1.32,4.47)
     c.arc(0,-108,69,4.42,-1.27,true);c.closePath();c.fill()
     c.lineWidth=13;c.beginPath();c.arc(0,0,78,-2.34,-.8);c.stroke()
    }else{
     c.beginPath();c.arc(0,0,155,-2.09,-1.05);c.arc(0,0,49,-1.05,-2.09,true);c.closePath();c.fill()
    }
   }
  }else{
   c.lineWidth=13;c.beginPath();c.moveTo(0,-146);c.lineTo(139,97);c.lineTo(-139,97);c.closePath();c.stroke()
   c.fillRect(-10,-64,20,89);c.fillRect(-10,42,20,20)
  }
  c.restore();c.translate(0,0)
  for(let i=8;i<11;i++){
   c.strokeStyle=i%4?'#27758b':'#6bffff';c.lineWidth=i%3?3:10
   c.beginPath();c.arc(0,0,59+i*16,i,5+i);c.stroke()
  }
  c.fillStyle='#f5fff9';c.font='bold 65px monospace';c.fillText(number,197,207)
 })
}
export function lockerBank(g,first=-3,last=3){
  for(let j=first;j<=last;j++){
   const u=j*.884
   casting(g,alloy,u,1.39,.372,.861,2.676,.644,.053)
   casting(g,ink,u,1.42,.702,.797,2.4,.084)
   if(j<0){
    casting(g,armor,u,1.39,.742,.73,2.295,.083)
    casting(g,ink,u+.226,1.48,.803,.089,.354,.067)
    box(g,j===-1?warm:ice,u-.196,2.34,.796,.154,.029,.018)
    for(let i=0;i<5;i++)box(g,ink,u,.51+i*.058,.79,.45,.024,.014)
   }else{
    box(g,ice,u,2.54,.84,.61,.038,.102)
    if(j<2){
     const prop=setProp(g,j===0)
      prop.position.set(u+.038,j===0?1.32:1.36,.94)
      prop.rotation.set(Math.PI/2,Math.PI/2,0,'YXZ')
      prop.scale.setScalar(j===0?1.51:1.57)
    }else for(let k=0;k<3;k++){
     const y=.47+k*.636
     box(g,alloy,u,y,.83,.76,.04,.332)
     for(let l of [-1,1]){
      tube(g,k%2?oxide:armor,u+l*.181,y+.251,.889,.209,.451,.209)
      tube(g,ice,u+l*.181,y+.381,.889,.214,.032,.214)
     }
    }
    box(g,silica,u,1.41,1.116,.781,2.28,.027)
   }
   label(g,'0'+(j+4),u,2.72,.728,.196,.082)
  }
}
function racks(deck){
 const bays=[]
 const splat=texture(256,256,c=>{
  for(let i=0;i<222;i++){
   const a=i*2.4,d=Math.random()**2*119
   c.fillStyle=i%4?'#510711dc':'#831414c4';c.beginPath();c.ellipse(128+d*Math.cos(a),128+d*Math.sin(a),1+Math.random()**2*15,1+Math.random()*5,a,0,7);c.fill()
  }
 })
 for(let [n,[x,z,a,name]] of [[66.86,69.65,-1,'休眠系统'],[43,35,1,'西侧货运'],[69,48,-1,'东侧检疫'],[108,39,-1,'活体样本'],[16,27,0,'物资调度'],[95,19,2,'撤离程序']].entries()){
  const g=group(deck);g.position.set(x,0,z);g.rotation.y=a*Math.PI/2;bays.push(g);cabinet(x,z,g.rotation.y,6.33,1.18,.57)
  casting(g,ink,0,4.24,.292,6.65,2.67,.42,.093)
  decal(g,panel(name,'0'+(n+1)),0,4.24,.515,6.36,2.39)
  for(let s of [-1,1])casting(g,alloy,s*3.26,4.24,.48,.09,2.43,.152)
  lockerBank(g)
  for(let j=0;j<21;j++){
   let u=-2.35+.39*Math.sin(j*5.42),v=1.91+.51*Math.cos(j*7.32)
   orb(g,ink,u,v,.794,.071,.078,.021)
   box(g,alloy,u,v,.796,1,1,1,new T.TorusGeometry(.038,.006,4,11))
  }
  batch(g)
 }
 for(let [x,z,a] of [[54.2,70,1.32],[57.6,60,.39],[50,46,2],[22,43,.8],[85,44,2.19],[66,17,.23],[98,11,1.7]]){
  const g=group(deck);g.position.set(x,.078,z);g.rotation.y=a;bays.push(g)
  const o=setProp(g,x===54.2||x===50||x===85);o.rotation.z=Math.PI/2
  decal(g,splat,.14,-.062,.05,1.26,1.63).rotation.x=-1.571
  decal(g,splat,0,.078,0,.234,.47).rotation.x=-1.571
 }
 return p=>{for(const o of bays)o.visible=o.position.distanceToSquared(p)<790}
}
function pool(deck){
 const g=group(deck);g.scale.setScalar(.927);g.position.set(95,.029,48.74)
 const water=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0}},vertexShader:`
 varying vec2 v;uniform float t;void main(){v=position.xy;vec3 p=position;
 p.z+=.008*sin(7.*p.x+t*2.)*cos(10.*p.y+t);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
 fragmentShader:`varying vec2 v;uniform float t;
 void main(){
 vec2 p=v;float r=length(v);float a=t*.52;
 for(int i=1;i<5;i++){float k=float(i);p+=.26*vec2(sin(p.y*3.+a*k),cos(p.x*3.2+a*k));}
 float grid=pow(1.-abs(sin(p.x*4.)*cos(p.y*4.)),15.);
 float ring=pow(.5+.5*cos(31.*r-t*4.),9.)*exp(-r);
 gl_FragColor=vec4(vec3(.016,.15,.22)+vec3( .086,.44,.52)*(grid*.47+ring),.61+.18*grid);}`})
 box(g,water,0,.014,0,1,1,1,new T.CircleGeometry(2.43,96)).rotation.x=-Math.PI/2
 for(let i=0;i<3;i++)box(g,[alloy,ice,ink][i],0,0,0,1,1,1,new T.TorusGeometry(2.43+i*.061,i===1?.012:.045,8,100)).rotation.x=1.57
 for(let j=0;j<14;j++)garden(g,2.14*Math.sin(j*2.4),0,2.14*Math.cos(j*2.4),.19+.186*(1+Math.sin(j*5)),j%4===0).rotation.x=-1.57
 return (p,t)=>{water.uniforms.t.value=t;g.visible=p.x>64&&p.z>22}
}
export function transit(deck){
 const locks=autoLocks(deck),show=racks(deck),pond=pool(deck)
 return {...locks,display(p,t){show(p);pond(p,t)}}
}
