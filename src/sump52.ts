import * as T from 'three'
import {box,orb,tube,glow,V,texture} from './art'
import {at,bevel,steel,black,amber,ice,pipe,print,lamp,flatten,face,cola} from './atelier'
import {porcelain54 as ceramic,steel54 as alloy,slate54 as enamel,pump54,deck54,line54} from './service54'
import {spatter} from './remains34'
import {shutter60} from './ductShutter60'
import {garden} from './abyss'
import {dentin,cuticle} from './chitin54'
import {reef,foil,spine} from './reef52'
import {chamber} from './vault32'
import {iceSample} from './sample54'
const P=Math.PI,S=T.MathUtils.smoothstep,orange=0xc45522,cable=0x191f32
const wet=deck54.clone();wet.color.setHex(0x78909e);wet.roughness=.39;wet.metalness=.54
const muscle=new T.MeshStandardMaterial({color:0x614153,roughness:.29,metalness:.25})
const edge='#46f8e4'
function water(parent,x,y,z,w,d){
 const clock={value:0}
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{clock},
 vertexShader:`varying vec3 point;
 uniform float clock;
 void main(){vec4 p=modelMatrix*vec4(position,1.);
 p.y+=.028*sin(p.x*2.+p.z*3.+clock*2.)+.019*cos(p.z*6.-clock*3.);point=p.xyz;
 gl_Position=projectionMatrix*viewMatrix*p;}`,
 fragmentShader:`varying vec3 point;uniform float clock;
 float wave(vec2 p){return sin(p.x*7.+clock*1.67+sin(p.y*9.))+.55*cos(dot(p,vec2(14.,9.))+clock*3.)+.34*sin(p.y*31.+clock*4.2+cos(p.x*5.));}
 void main(){
 vec2 uv=point.xz*.68;uv+=.21*sin(uv.yx*1.61+clock*.352)+.087*cos(uv*4.16+clock*.88);float n=wave(uv);
 vec3 normal=normalize(vec3((n-wave(uv+vec2(.015,0.)))*.34,1.,(n-wave(uv+vec2(0.,.015)))*.34));
 vec3 v=normalize(cameraPosition-point),r=reflect(-v,normal);
 vec2 q=point.xz+r.xz*2.45/max(.26,r.y);
 float fres=pow(1.-clamp(dot(v,normal),0.,1.),3.);
 vec3 c=mix(vec3(.008,.062,.069),vec3(.067,.216,.243),fres);
 c+=vec3(.19,.35,.422)*pow(max(0.,cos(q.x*1.32)),12.)*(.5+.5*sin(q.y*1.86));
 c+=vec3(.81,.16,.025)*pow(max(0.,cos(q.y*.89)),24.)*.32;
 c+=vec3(.2,.39,.32)*smoothstep(1.62,1.95,n);
 gl_FragColor=vec4(c,.225+.511*fres);
 #include <colorspace_fragment>
 }`})
 const o=face(parent,mat,x,y,z,w,d);o.rotation.x=-P/2;o.geometry=new T.PlaneGeometry(1,1,56,80)
 return t=>clock.value=t
}
function debris(g,x,z,r){
 const f=at(g,x,0,z,r)
 for(let j=0;j<3;j++)spatter(f,.68*Math.sin(2*j),.015+j*.002,-.47*j,j===1?5:2,1.48+j*.41,1.7+1.43*j,j*.36)
 for(let j=0;j<20;j++){
  const p=at(f,Math.sin(17*j)*1.56,.034,Math.cos(5*j)*1.89,j*3.7)
  if(j%5===2){
   box(p,ceramic,0,0,0,.21,.003,.297)
   for(let k=0;k<7;k++)box(p,k?black:orange,-.028,.003,-.108+k*.021,k?.127:.078,.001,.008)
  }else if(j%5===0){
   tube(p,metal52,0,.016,0,.06,.253,.06).rotation.x=P/2
   tube(p,orange,0,.014,.09,.077,.069,.077).rotation.x=P/2
  }else box(p,j%2?alloy:wet,0,0,0,.033*(1+j%4),.019,.115+j*.022).rotation.z=.21*Math.sin(j)
 }
 flatten(f)
}
const metal52=0x997548
function infection(g,x,z,r,size){
 const f=at(g,x,0,z,r);f.scale.setScalar(size)
 for(let j=0;j<7;j++){
  const a=Math.sin(36.1*j),h=.36+j*.48
  garden(f,a,h,.09,.4+.35*Math.abs(a),j%2===0)
  for(let k=0;k<3;k++)spine(f,k===1?muscle:wet,[[a,h,0],[a*1.75+.27*k,h*.82,.18],[.9*a+.36*k,h*.37,.22],[1.4*a,.045,.44+k*.41]],.026+.012*j)
 }
 flatten(f)
 return f
}
export function damage52(lab){
 const g=at(lab,0,8,0)
 for(const [i,x] of [26,30.3,35.5,41,49.3,56,68,77].entries()){
  const z=i<=4||i===7?-8.7:-18.8
  debris(g,x,z,i*.81)
  if(i<3)infection(g,x,z+(i===1?2.15:-2.15),i===1?P:0,.88)
  if(i===7)infection(g,x,z-1.82,0,.72)
 }
 const flood=at(g,48.8,0,-12.04)
 const w=water(flood,0,.22,-1.89,3.66,5.7)
 const gate=at(flood,0,0,-.07)
 bevel(gate,black,0,1.78,0,3.99,3.67,.3)
 for(const s of [-1,1]){
  bevel(gate,enamel,s*.89,1.47,.211,1.732,2.89,.186)
  for(let j=0;j<11;j++)box(gate,j%3?orange:amber,s*(.29+.128*j),.9,.311,.07,.27,.034).rotation.z=.38
  box(gate,'#ff451d',s*1.59,1.52,.326,.049,2.23,.069)
 }
 print(gate,'P–02   //   OVERFLOW',0,2.261,.34,2.43,.29,amber,'#161c25')
 print(gate,'↓    SERVICE LIFT   ·   D–02    ↓',0,1.6,.345,2.79,.264,ice,'#091829')
 const hot=lamp(gate,0xff5621,0,2.24,1.12,8,5)
 for(let j=0;j<13;j++)pipe(flood,j%3?black:orange,[[-1.69+j*.063,3.59,1.1],[-1.41+j*.062,3.16,.97],[-1.04+j*.037,1.76+.49*Math.sin(j*6.9),.91]],.024)
 return (t,open)=>{w(t);hot.intensity=6+4*Math.cos(t*5);flood.visible=!open}
}
import {systems56} from './fittings56'
function street(g,reactor){
 const shell=at(g,0,0,0)
 for(let j=0;j<11;j++){
  if(reactor&&j>6)break
  const z=5-j*3
  for(const s of [-1,1]){
   const b=at(shell,s*8.78,0,z,-s*P/2)
   bevel(b,enamel,0,3.34,0,2.98,7,.35)
   bevel(b,wet,0,2.98,.23,2.57,5.54,.18)
   for(let i=0;i<5;i++)tube(b,i===2?orange:steel,-.82+i*.411,2.76,.626,.322,5.49,.322)
   for(const y of [.38,1.91,4.38,5.47])bevel(b,black,0,y,.793,2.72,.21,.27)
   bevel(b,alloy,-1.387,3.18,.772,.23,6.39,1.42)
   box(b,j%3===1?amber:ice,-1.38,3.9,1.509,.076,3.4,.067)
   bevel(b,steel,-1.387,5.926,1.385,.307,2.43,.67).rotation.x=.847
   if(j%3===0)print(b,(reactor?'X–07   /   ':'D–02   /   ')+String(11-j).padStart(2,'0'),0,2.99,1.13,1.988,.411,ice,'#112432')
   for(let i=0;i<3;i++)tube(shell,i?black:orange,s*(4.2+i*.84),6.24,z,.694,3,.694).rotation.x=P/2
   box(shell,j%4===3?amber:ice,2.81*s,6.29,z,.18,.088,2.51)
   for(let i=0;i<4;i++){
    const v=(1.07+i*2.17)*s
    box(shell,wet,v,-.124,z,2.147,.239,2.952)
    for(let k=0;k<3;k++)box(shell,black,v,.001,z+1.11+k*.079,1.711,.009,.034)
   }
   box(shell,j%3===1?amber:ice,s*3.56,.008,z,.036,.018,2.88)
   if(!reactor&&j%3===1){
    bevel(b,black,0,1.37,1.4,2.54,2.74,1.39)
    tube(b,alloy,0,2.54,1.37,1.82,4.96,1.82)
    for(let i=0;i<9;i++)tube(b,i===3?orange:black,0,.37+.551*i,1.37,1.98,.147,1.98)
    print(b,'E9    /    PUMP',0,2.447,2.361,1.473,.292,ice,'#0b1624')
   }
  }
  box(shell,enamel,0,6.837,z,17.94,.3,3)
  bevel(shell,alloy,0,6.48,z-1.36,16.623,.528,.19)
 }
 for(let s of [-1,1]){
  if(reactor&&s===1)continue
  const z=s===1?-26.46:6.48,b=at(shell,0,0,z,s===1?0:P)
  box(b,black,0,3.29,0,18,7,.36)
  for(let j=-3;j<=3;j++){
   bevel(b,j===0?alloy:enamel,2.34*j,3.03,.29,2.287,6.12,.44)
   for(let i=0;i<9;i++)box(b,steel,2.34*j,1.07+i*.45,.525,1.799,.084,.051)
   box(b,j%2===0?ice:amber,2.34*j+1.04,2.819,.56,.034,4.56,.051)
  }
  print(b,reactor?(s===1?'X-07    /    SAMPLE RECOVERY':'ISOLATION    /    RETURN AIR'):'D–02   /   RECLAMATION',0,5.13,.586,8.62,.74,ice,'#0b1722')
  for(let i of [-1,1]){
   bevel(b,steel,i*.866,1.682,.553,1.69,3.302,.383)
   bevel(b,enamel,i*.866,1.682,.781,1.51,3.092,.211)
   box(b,amber,i*.096,1.71,.939,.04,2.834,.025)
  }
  print(b,reactor?(s===1?'X   /   07':'R   /   03'):'▲    D–04',0,2.14,.971,2.61,.449,ice,'#17232e')
 }
 systems56(shell,reactor)
 flatten(shell)
 for(let i=0;i<8;i++)debris(g,Math.sin(i*41)*4.83,3-3.61*i,i*1.45)
 const blooms=[]
 for(let j=reactor?1:0;j<5;j++)blooms.push(infection(g,j%2?6.647:-6.647,-.8-j*5.654,j%2?-P/2:P/2,1.15))
 return blooms
}

// The ring crosses three separate tendons. The active reflection opens a
// short window at each hook; the reference emitter itself is never a target.
function vault(g){
 // Re-enter C07 from behind the shutter, with the observation glass opposite.
 const center=at(g,0,0,-19.84),hall=chamber(center,true)
 hall.g.position.set(0,0,0);hall.g.rotation.y=P
 hall.infection.visible=false
 // The lab side hatch faces the sealed, unlit transfer passage.
 bevel(center,enamel,-5.751,1.44,0,.228,3.006,4.698)
 for(let i=-5;i<=5;i++)bevel(center,steel,-5.62,1.37,.344*i,.17,2.661,.235)
 const iceberg=at(center,0,.463,0,P),inclusion=at(iceberg,0,0,0)
 iceSample(iceberg,inclusion,hall.line);flatten(inclusion)
 const frame=at(center,0,0,5.338)
 for(let s of [-1,1]){
  bevel(frame,enamel,s*6.668,3,0,3.197,6.37,.394)
  for(let j=0;j<6;j++)bevel(frame,alloy,s*(5.281+.433*j),3,.232,.309,5.941,.297)
  box(frame,amber,s*5.16,3,.431,.053,5.664,.049)
 }
 bevel(frame,enamel,0,5.831,0,10.66,.607,.542)
 print(frame,'C 07     /     CRYO SCAN     •     X-07',0,5.824,.288,5.319,.39,ice,'#0d1b27')
 flatten(frame)
 const tissue=at(center,0,0,0)
 const lobes=[],hooks=[]
 for(let j=0;j<13;j++){
  const a=j*P/6.5,x=Math.sin(a),z=Math.cos(a)
  const leaf=at(tissue,x*2.4,1.12,z*2.4,a)
  for(let k=0;k<5;k++){
   const dx=Math.sin(j*5+k)
   spine(leaf,k%2?muscle:wet,[[dx*.39,0,0],[dx,.878,.481],[dx*1.33,1.706,1.148],[dx*.77,2.826+.733*Math.cos(j*3.6+k),1.17],[dx,3.723+.631*Math.sin(j*5),.269]],.203-.024*k,.016,17)
  }
  for(let k=0;k<4;k++)foil(leaf,[0,.18+k*.457,.31],[.85,1.33+k*.532,1.343],[1.16,2.26+k*.576,.98],.734,.49,.23)
  spine(leaf,edge,[[.72,.108,.631],[.653,.933,1.443],[.97,1.736,1.39],[.865,3.25,1.136]],.043)
  flatten(leaf);lobes.push(leaf)
 }
 const hood=[],lids=[]
 for(let i=0;i<12;i++){
  const o=at(center,0,0,0,i*P/6)
  bevel(o,i%3?alloy:orange,0,2.476,2.67,1.468,4.91,.34)
  bevel(o,enamel,0,-.627,2.67,1.447,1.361,.285)
  for(let i=0;i<3;i++)box(o,i===1?amber:steel,0,-.24-i*.214,2.833,1.306,.074,.051)
  for(let j=0;j<9;j++){
   const y=.37+.503*j
   bevel(o,enamel,0,y,2.847,1.23,.401,.122)
   for(let s of [-1,1])tube(o,steel,s*.524,y,2.916,.057,.029,.057).rotation.x=P/2
   if(j!==8)for(let k=0;k<4;k++)box(o,black,0,y-.116+.075*k,2.911,.911,.039,.016)
  }
  for(let s of [-1,1]){
   tube(o,steel,s*.668,2.381,2.845,.096,4.824,.096)
   for(let k=0;k<6;k++)tube(o,black,s*.668,.259+.849*k,2.845,.125,.103,.125)
  }
  const panel=at(o,0,2.96,2.969)
  bevel(panel,ceramic,0,0,0,1.019,.964,.144,.051)
  line54(panel,0,-.261,.079,.897,.124)
  print(panel,'X–07',0,.136,.081,.689,.292,'#192c3b')
  bevel(o,enamel,0,4.864,2.648,1.407,.291,.423)
  const lid=at(center,0,0,0,i*P/6)
  const cap=box(lid,ceramic,0,0,0,1,1,1,new T.CylinderGeometry(2.83,2.83,.227,7,1,false,-P/12,P/6))
  lids.push(lid)
  box(o,amber,0,4.49,2.918,.941,.113,.023)
  flatten(o);hood.push(o)
 }
 for(let i=0;i<3;i++){
  const x=(i-1)*3.85,y=i===1?3.12:1.826,z=i===1?5.26:4.51
  const o=at(center,x,y,z),v=at(o,0,0,0)
  for(let k=0;k<7;k++){
   const q=Math.cos(k*5)
   spine(o,k%2?muscle:wet,[[0,0,0],[q*.58,1.06,.32],[x*.576+q,2.71,-1.33],[x*.811+q,6.34-y,-3.14]],.16-.008*k)
   spine(o,k%2?muscle:wet,[[0,0,0],[q*.55,-.71,-.34],[-x*.51+q*.51,-y+.63,-1.44]],.119)
  }
  // Breeding morphs anchor to the scan gantry with the same articulated
  // limbs as their free-roaming offspring. Their throat opens in sequence.
  const beast=at(o,0,-.69,-1.02),scale=i===1?1.33:1.04
  beast.scale.setScalar(scale)
  const host=reef(beast,i===1?'ram':'fan')
  const jaws=[]
  for(const side of [-1,1]){
   const jaw=at(o,.17*side,-.12,.22)
   jaws.push(jaw)
   for(let j=0;j<4;j++){
    const a=(.44+j*.097)*side,b=.48-.21*j
    foil(jaw,[.14*side,b,-.27],[a,b-.12,.23],[.64*a,b-.43,.71],.139,.087,-side*.26,j===0)
    spine(jaw,dentin,[[a,b-.18,.15],[a*.81,b-.29,.55],[a*.36,b-.24,.78]],.081,.005,14)
    spine(jaw,cuticle,[[.54*side,b,-.67],[a*1.21,b,.06],[a,b-.14,.35]],.092,.022,14)
   }
   flatten(jaw)
  }
  orb(o,cuticle,0,0,.35,.94,.79,.82)
  for(let j=0;j<7;j++){
   const curl=at(v,0,0,.83);curl.rotation.z=j*P*2/7
   spine(curl,edge,[[0,.041,0],[.066,.236,.031],[.013,.349,-.04],[-.131,.383,-.195]],.072,.013,12)
  }
  orb(v,edge,0,0,.82,.294,.256,.381)
  glow(v,0x3affe8,0,0,1,2.47,2.47,.68)
  hooks.push({o,v,host,jaws,beast,x,y:y+8,z:z-19.01,hp:6,fall:0})
 }
 const hot=lamp(g,0xff7b23,0,2,-19.84,0,14)
 lamp(center,0x66ddff,.53,4.51,2.36,28,5.8)
 return {hooks,animate(t,active,seal,reveal){
  const angle=P+1.168+.74*Math.sin(1.17*t)*(1-S(seal,0,.21))
  hall.draw(t,0,8,angle,'run',0,null,0,false,0,null,null)
  const rotor=hall.line.rotor
  rotor.position.y=2.77*S(seal,0,.27)
  rotor.visible=seal<.28
  for(let i=0;i<3;i++){
   const h=hooks[i]
   h.o.scale.setScalar(.06+.94*reveal)
   if(h.hp)h.fall=0
   else if(!h.fall)h.fall=t
   const death=h.hp?0:S(t-h.fall,0,.84),open=active===i
   h.o.visible=death<1&&seal<.44;h.v.visible=open
   h.o.scale.multiplyScalar(1-.96*death)
   h.o.rotation.x=.91*death
   h.host.shell.rotation.x=.053*Math.sin(5*t+i)
   h.beast.rotation.z=.078*Math.cos(2*t+i)
   h.host.legs.forEach(({leg,shin,s,j})=>{
    leg.rotation.z=s*(.48+.36*j+.13*Math.sin(4*t+j+i))
    shin.rotation.z=-s*(.68+.16*Math.cos(4*t+j+i)+1.3*death)
   })
   h.jaws.forEach((jaw,k)=>jaw.position.x=(k?1:-1)*((open?.366:.076)+.043*Math.cos(8*t)))
   if(i===1)h.o.position.y=1.17+(h.y-9.17)*reveal
   h.v.scale.setScalar(1+.11*Math.cos(12*t))
  }
  lobes.forEach((l,i)=>{
   const shrink=.45*S(Math.abs(Math.cos(l.rotation.y-rotor.rotation.y)),.7,1)
   l.scale.y=(1-.78*S(Math.abs(Math.cos(l.rotation.y)),.4,.95))*(1+.091*Math.cos(t*3+i)-shrink)*(1-S(seal,0,.41))
  })
  tissue.visible=seal<.41
  for(const h of hood){h.position.y=-5.34+6.75*S(seal,.26,.6)-6.93*S(seal,.73,.96);h.visible=seal>.2&&seal<.97}
  // Sector lids telescope radially only after their rims clear the specimen.
  const close=.004+.996*S(seal,.605,.713)
  lids.forEach((lid,i)=>{
   lid.visible=seal>.6&&seal<.97
   lid.position.y=hood[i].position.y+4.976
   lid.children[0].scale.z=close;lid.children[0].position.z=2.727*(1-close)
  })
  iceberg.position.y=.463-6.68*S(seal,.73,.96)
  iceberg.visible=seal<.95
  hot.intensity=S(seal,.78,.92)*290*(1-S(seal,.94,1))
 }}
}
export function sump(scene,final){
 scene.environmentIntensity=.32
 const g=at(scene,0,8,0),walls=street(g,final),surface=final?()=>{}:water(g,0,.078,-10,17.33,32.53)
 pump54(g,final)
 const core=final?vault(g):null
 const service=final?lab52(g):null
 const ducts=final?[[1,-11.95,'01   MED'],[-1,-7.86,'02   CORE'],[1,3.39,'03   AQUA']].map(([s,z,id])=>duct52(g,s,z,id)):[]
 const lamps=[]
 const motes=new T.BufferGeometry()
 const points=[]
 for(let i=0;i<1300;i++)points.push(8*Math.sin(i*34.71),6.2*(i*.01397%1),-26+(i*2.1418)%32)
 motes.setAttribute('position',new T.Float32BufferAttribute(points,3))
 const drops=new T.Points(motes,new T.PointsMaterial({size:.026,transparent:true,opacity:.59,color:0xa8dffd}));g.add(drops)
 const spray=new T.MeshBasicMaterial({color:0x8ed2ec,transparent:true,opacity:.21,depthWrite:false})
 const rotor=at(g,0,6.27,-9)
 rotor.visible=!final
 for(let i=0;i<3;i++){
  const a=at(rotor,0,0,0,i*2*P/3)
  bevel(a,orange,0,0,1.29,.73,.33,3.5);bevel(a,alloy,0,-1.12,2.76,.23,2.13,.31)
  bevel(a,black,0,-2.25,2.76,.61,.69,.54);box(a,ice,0,-2.6,2.76,.43,.021,.47)
 }
 tube(rotor,steel,0,.45,0,1.22,1.78,1.22)
 for(let i=0;i<6;i++){
  const s=i%2?1:-1,z=2-i*4.68
  if(final&&i<2)continue
  lamps.push(lamp(g,final?(i%2?0xff5e16:0x77ffe5):i%3===1?0xeb4019:0x44daff,s*4.35,3.67,z,37,12))
  const b=at(g,s*6.47,4.52,z)
  for(let k=0;k<7;k++)pipe(b,k%3?black:orange,[[0,1.94,k*.11],[-s*1.48,1.14,k*.14],[-s*1.74,.32-.86*Math.cos(k*5),k*.17]],.048)
  if(!final&&i%2)for(let k=0;k<8;k++){
   const jet=tube(b,spray,-s*1.74,-2.21,k*.061,.042+k*.013,4.62,.064)
   jet.rotation.z=-.091+k*.034
  }
 }
 const fixtures=at(g,0,0,0)
 for(let i=0;i<12;i++){
  const s=i%2?-1:1,z=2-i*2.29
  for(let j=0;j<3;j++){
   const x=s*(5.82+j*.14)
   pipe(fixtures,j?steel:orange,[[x,0,z],[x,.74,z],[x+.27*s,1.04,z-.27],[x+.27*s,1.04,z-1.76]],.06)
  }
  bevel(fixtures,orange,s*5.84,.176,z,.53,.244,1.664)
  box(fixtures,amber,s*5.84,.309,z,.224,.022,.726)
 }
 flatten(fixtures)
 const beacon=at(g,0,1.34,-24.81)
 for(let i=0;i<4;i++)box(beacon,edge,0,.12*i,0,1.73,.039,.068)
 return {g,core,ducts,show(t,active,seal,cleared,fade,reveal=1){
  service?.(t,seal,fade);surface(t);rotor.rotation.y=t*.77;drops.position.y=-t*4%1.4
  spray.opacity=.23+.05*Math.cos(37*t);beacon.visible=cleared&&!final
  lamps[1].intensity=33+16*Math.cos(5*t)+6*Math.cos(27*t)
  walls.forEach((w,i)=>{w.scale.y=1.15*(1-S(fade,i*.13,i*.13+.39));w.visible=w.scale.y>.03})
  core?.animate(t,active,seal,reveal)
 }}
}

import {walker} from './evac36'
function lab52(g){
 const shell=at(g,0,0,0),glass=new T.MeshPhysicalMaterial({color:0x82d8fe,roughness:.15,metalness:.2,transparent:true,opacity:.144,depthWrite:false})
 for(const side of [-1,1]){
  const bay=at(shell,side*6.47,0,-2,-side*P/2)
  bevel(bay,ceramic,0,.19,0,7.41,.36,1.85)
  bevel(bay,enamel,0,2.87,0,7.41,.67,1.85)
  box(bay,ice,0,2.526,0,6.3,.08,.24)
  box(bay,glass,0,1.47,.91,7.21,2.31,.04)
  print(bay,side<0?'09     /     QUARANTINE     •     SEALED':'02    /    CLEAN RETURN',0,2.87,.94,5.3,.414,ice,'#091d2c')
  for(let i=-3;i<=3;i++){
   const x=i*1.16
   bevel(bay,alloy,x,.66,.798,1.14,.62,.345)
   box(bay,black,x,.72,.99,1.01,.35,.042)
   for(let j=0;j<6;j++)box(bay,j===1?amber:ice,x-.39+j*.1,.71,1.025,.066,.042,.045)
   const b=at(bay,x,1.03,.64);b.rotation.x=-.82
   bevel(b,black,0,0,0,.97,.416,.075)
   for(let j=0;j<14;j++){
    const h=.041+Math.sin(i+j*.47)**2*.195
    box(b,j%6?ice:amber,-.394+j*.06,-.139+h/2,-.044,.038,h,.016)
   }
  }
  for(let i of [-3.56,-1.81,1.81,3.56])bevel(bay,enamel,i,1.63,.932,.129,2.95,.19)
  const loft=at(shell,side*6.49,4.86,-9,-side*P/2)
  for(let i=-4;i<=4;i++){
   const x=i*3.04
   bevel(loft,ceramic,x,0,0,2.98,2.27,1.46)
   bevel(loft,enamel,x,0,.69,2.74,1.98,.244)
   for(let j=0;j<8;j++)box(loft,steel,x-.96+j*.278,0,.826,.138,1.44,.057).rotation.z=-.22
   box(loft,ice,x,-.96,.86,2.16,.067,.041)
  }
 }
 flatten(shell)
 const team=[8,1,3].map((id,i)=>{
  const a=walker(g,id)
  a.root.position.set(-6.61,.37,-2+[0,-1.21,1.21][i]);a.root.rotation.y=P/2+.16*(1-i)
  return a
 })
 lamp(g,0xbfefff,-5.7,2.28,-2,6,4)
 return (t,seal,fade)=>team.forEach((a,i)=>a.pose(t+.52*i,0))
}

function duct52(g,s,z,id){
 const bay=at(g,6.05*s,0,z,-s*P/2),frame=at(bay,0,0,0)
 bevel(frame,alloy,0,1.32,-.157,1.96,2.66,.8)
 bevel(frame,enamel,0,1.58,.21,1.78,1.87,.22)
 bevel(frame,black,0,2.335,.557,1.47,.242,.569,.027)
 print(frame,id,0,2.335,.845,1.4,.212,ice,'#071229')
 for(let i=0;i<4;i++)tube(frame,[steel,orange,alloy,black][i],0,1.45,.34+.055*i,1.318-i*.081,.09,1.318-i*.081).rotation.x=P/2
 const valve=at(bay,0,1.45,.558)
 for(let i=0;i<10;i++){
  const v=at(valve,0,0,0);v.rotation.z=i*P/5
  bevel(v,steel,0,.285,0,.205,.46,.039).rotation.y=.61
  box(v,orange,0,.494,.029,.113,.041,.064)
 }
 tube(valve,black,0,0,.04,.43,.16,.43).rotation.x=P/2
 for(const j of [-1,1]){
  box(frame,ice,.823*j,1.41,.325,.033,1.21,.046)
  for(let k=0;k<4;k++)pipe(frame,k===1?orange:black,[[j*.31,0,.41+k*.043],[j*.31,.457,.42+k*.043],[j*.61,.639,.17]],.026)
 }
 const scab=at(bay,0,1.435,.645)
 for(let i=0;i<9;i++){
  const a=at(scab,0,0,0);a.rotation.z=i*2.399
  spine(a,i%2?muscle:wet,[[0,0,0],[.142,.219,.04],[-.089,.47,.11],[.062,.83,0]],.066)
 }
 flatten(scab);flatten(frame);flatten(valve)
 const flare=glow(bay,0xff4610,0,1.42,.82,1.3,1.3,.4)
 const lamp=orb(bay,edge,0,1.45,.709,.25,.25,.099)
 const close=shutter60(bay,id)
 return {x:s*4.13,z,update(t,open,dead,scan,clock=-1){
  const k=close(t,open||scan,dead,clock)
  flare.visible=(open||scan)&&k<.8;flare.material.opacity=(1-k)*(.47+.31*Math.cos(7*t))
  lamp.visible=scan&&k<.86;scab.visible=k<.94
  valve.rotation.z=scan?t-Math.max(0,clock-4.1):0
  scab.scale.setScalar((1+.078*Math.sin(5*t))*(1-.94*S(k,0,.88)))
 }}
}
