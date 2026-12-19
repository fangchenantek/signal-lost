import {graphics} from './graphics58'
import {journals} from './kiosk'
import * as T from 'three'
import {emblem} from './brand'
import {V,group,box,tube,orb,glow,texture,batch,label} from './art'
import {casting,pipe,strut} from './industry'
import {finish} from './materials'
import {createBug} from './actors'
import {eva} from './eva'
import {salvage} from './salvage'
import {rooms,bridges,ramps,within} from './layout'

// Scars are part of the actual opaque cladding material, including its lighting and occlusion.
const marked=new Map()
export function weather(panel,kind){
 const id=panel.uuid+kind
 if(marked.has(id))return marked.get(id)
 let seed=23419+kind*1913
 const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const m=panel.clone()
 m.map=texture(512,1024,c=>{
  if(panel.map)c.drawImage(panel.map.image,0,0,512,1024)
  else {c.fillStyle='#ddd';c.fillRect(0,0,512,1024)}
  if(kind<2){
   if(kind){c.translate(512,0);c.scale(-1,1)}
   for(let i=0;i<4;i++){
    const x=10+i*57,y=662+i*24+r()*33
    for(let [w,col] of [[29,'#170d0966'],[17,'#b9b3a2'],[14,'#170e0b'],[4,'#050608']]){
     c.strokeStyle=String(col);c.lineWidth=Number(w)
     c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+75,y-326,x+302,y-522+r()*21);c.stroke()
    }
   }
  }else{
   const green=kind===3
   for(let k=0;k<470;k++){
    let a=r()*6.283,d=r()**2,x=249+Math.cos(a)*d*231,y=570+Math.sin(a)*d*405,b=(1-d)*r()**4*31+.64
    c.fillStyle=green?'#91bb24c0':'#8a0805dc'
    c.beginPath();c.ellipse(x,y,b,b*(.7+r()),a,0,7);c.fill()
    if(k%9===0)c.fillRect(x,y,1+r()*4,r()*182)
   }
  }
 })
 m.bumpMap=m.map;m.bumpScale=.008
 marked.set(id,m);return m
}
export function aftermath(scene,annex=false){
 let seed=117
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const ink=finish(0x19212a),steel=finish(0x82909a),ivory=finish(0xd5d1be,'paint'),orange=finish(0xe56721),red=finish(0x7a1710),bone=finish(0xbc9e72),shell=finish(0x393036),black=0x090909
 const plane=new T.PlaneGeometry
 function flat(g,m,x,y,z,w,d,a=0){
  const o=box(g,m,x,y,z,w,d,1,plane);o.rotation.set(-Math.PI/2,a,0,'YXZ');return o
 }
 function sheet(w,h,paint,options={}){
  return new T.MeshBasicMaterial({map:texture(w,h,paint),transparent:true,depthWrite:false,...options})
 }
 function spill(acid,drag=false){
  return sheet(768,768,c=>{
   const colors=acid?['#214316','#4c7218','#b5d939','#698927']:['#160609','#380609','#7c241a','#440d0e']
   function dot(x,y,r,s,f){
    c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,s,rand()*.24-.12,0,7);c.fill()
   }
   for(let j=0;j<3;j++){
    let x=drag?320+rand()*120:274+j*97,y=drag?180:390+(rand()-.5)*135
    for(let i=0;i<210;i++){
     const a=rand()*6.28,b=rand()**2*(drag?91:157),r=(1-b/175)*(15+rand()*38)
     dot(x+b*Math.sin(a),y+b*Math.cos(a),r,r*.74,colors[i%9?1:3])
    }
    for(let i=0;i<110;i++){
     let X=x+rand()*242-121,Y=y+rand()*70-35
     c.strokeStyle=drag?colors[i%4]+'ae':colors[i%2]+'2c';c.lineWidth=rand()**3*(drag?9:2)+.7
     c.beginPath();c.moveTo(X,Y);c.quadraticCurveTo(X-69,Y+194,X+(drag?85:20),Y+(drag?510:190)*rand());c.stroke()
    }
   }
   if(!drag){
    const tint=c.createRadialGradient(356,357,24,376,387,210)
    tint.addColorStop(0,acid?'#26390efe':'#1d0404fe')
    tint.addColorStop(.8,acid?'#3656059e':'#3906109e')
    tint.addColorStop(1,'#01010000');c.fillStyle=tint;c.fillRect(0,0,768,768)
   }
   for(let i=0;i<850;i++){
    let a=rand()*6.28,r=rand()*366,b=.7+rand()**8*9
    dot(384+Math.cos(a)*r,384+Math.sin(a)*r,b,b*(1+rand()),colors[i%6===0?2:1]+'de')
   }
   for(let i=0;i<850;i++)dot(130+rand()*508,130+rand()*508,rand()*4,1,'#fafdaa33')
  })
 }
 const acid=spill(true),blood=spill(false),trail=spill(false,true)
 const grime=sheet(512,512,c=>{
  for(let i=0;i<1150;i++){
   const a=rand()*6.28,r=rand()*210,x=256+Math.cos(a)*r,y=256+Math.sin(a)*r
   c.fillStyle=i%7?'#08060322':'#562f160d';c.beginPath();c.ellipse(x,y,rand()*42,rand()*11,.32,0,7);c.fill()
  }
 })
 const scars=sheet(512,512,c=>{
  for(let i=0;i<4;i++){
   let x=31+i*54,y=440+i*14
   for(let j=0;j<4;j++){
    c.strokeStyle=['#0a0403bb','#a89f8b','#140a06','#060406'][j];c.lineWidth=[19,10,8,3][j]
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+65,y-288,x+234,y-373+rand()*14);c.stroke()
   }
  }
 })
 // Restrict high-level spills to real bridge footprints.
 const clip=bridges.map(([x,z,u,v])=>'((wp.x>='+x+'. && wp.x<='+u+'.)&&(wp.z>='+z+'. && wp.z<='+v+'.))').join('||')
 for(const m of [grime,scars,blood,trail,acid]){
  m.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 wp;\n'+shader.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n wp=(modelMatrix*vec4(position,1.)).xyz;')
   shader.fragmentShader='varying vec3 wp;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n if(wp.y>3.92&&!('+clip+')) discard;')
  }
 }
 const doc=sheet(256,348,c=>{
  c.fillStyle='#d1c9b3';c.fillRect(0,0,256,348);c.fillStyle='#2d3743';c.font='bold 22px sans-serif';emblem(c,9,9,34,false);c.fillText('E9   易玖智能科技',50,35,199)
  for(let i=0;i<23;i++)c.fillRect(16,60+i*11,80+rand()*140,3)
  c.fillStyle='#8a120b';c.font='bold 28px sans-serif';c.rotate(-.23);c.fillText('保 密',92,321)
 },{transparent:false,depthWrite:true})
 const broken=sheet(512,288,c=>{
  c.fillStyle='#02121c';c.fillRect(0,0,512,288)
  for(let i=0;i<53;i++){c.fillStyle=i%3?'#41cde785':'#ff5c2977';c.fillRect(rand()*392,rand()*288,rand()*154,rand()*5)}
  c.font='bold 47px monospace';c.fillStyle='#ffaa6c';c.fillText('LINK LOST',114,162)
  for(let i=0;i<22;i++){
   let a=rand()*6.28;c.strokeStyle='#eefbffba';c.lineWidth=rand()*2.4;c.beginPath();c.moveTo(170,182)
   for(let j=0;j<9;j++)c.lineTo(170+Math.cos(a)*j*31+rand()*13,182+Math.sin(a)*j*31+rand()*12)
   c.stroke()
  }
 })
 function at(g,x,y,z,a=0){let p=group(g);p.position.set(x,y,z);p.rotation.y=a;return p}
 // Bake prop transforms, leaving only one draw per material per visible compartment.
 function bake(g){
  g.updateWorldMatrix(true,true)
  const inverse=g.matrixWorld.clone().invert(),list=[]
  g.traverse(o=>{if(o.isMesh)list.push(o)})
  for(let o of list){const m=inverse.clone().multiply(o.matrixWorld);m.decompose(o.position,o.quaternion,o.scale);g.add(o)}
  for(let o of [...g.children])if(o.isGroup)g.remove(o)
  batch(g)
 }
 function casualty(g,x,z,a,loose=false){
  const p=at(g,x,0,z,a)
  flat(p,blood,0,.023,.04,2.55,1.94,.25)
  flat(p,trail,.13,.021,1.88,1.59,5.3,-.09)
  const body=eva(p,a<0?'down1':'down2')
  body.rotation.set(Math.PI/2,Math.PI,0,'YXZ')
  body.position.set(0,.201,-.533)

  if(loose)flat(p,blood,-.51,.023,-.3,.92,.72)
 }
 // Freeze the playable rig with folded shins. Bake each pose once.
 function fallen(pose){
  const rig=new T.Group(),bug=createBug(rig,0,0,false)
  const {g,body,shell,legs,eyes}=bug
  eyes.removeFromParent()
  g.scale.setScalar(1)
  for(const child of [...body.children])if(child.isMesh)child.removeFromParent()
  const cut=pose===1
  for(const {leg,shin,s,j} of legs){
   if(cut&&j===2){leg.removeFromParent();continue}
   leg.rotation.order='YXZ'
   leg.rotation.z=-s*(.87+.19*j+.14*Math.sin(3*j+s+pose))
   leg.rotation.y=s*((j-1)*.92+.19*Math.cos(j+pose))
   shin.rotation.z=-s*(.27+.23*j)
   shin.rotation.x=s*.32*(1-j)
  }
  const deadEye=new T.MeshStandardMaterial({color:0x491e0e,roughness:.86})
  for(const part of [shell,...legs.flatMap(({leg,shin})=>[leg,shin])]){
   for(const obj of part.children)if(obj.isMesh)obj.clear()
  }
  body.traverse(o=>{
   if(!o.isMesh)return

   if(o.material.isMeshBasicMaterial)o.material=deadEye
   if(o.parent===shell&&cut){
    const v=o.geometry.attributes.position
    for(let i=0;i<v.count;i++){
     const edge=-.05+.072*Math.sin(v.getX(i)*28+v.getY(i)*11)
     if(v.getZ(i)<edge)v.setZ(i,edge)
    }
    o.geometry.computeVertexNormals()
   }
  })
  if(cut){
   orb(shell,0x628723,0,.676,-.089,.726,.655,.185)
   for(let j=0;j<9;j++)pipe(shell,j%2?0x688f17:0x3c5516,[[.23*Math.sin(j),.73,-.13],[.18*Math.cos(j),.95,-.32],[.23*Math.sin(j),1.1,-.39-.058*j]],.028)
  }
  body.rotation.set(.12*(pose-1),0,Math.PI+.25*(pose-1))
  bake(rig)
  for(const o of rig.children){
   const v=o.geometry.attributes.position
   for(let i=0;i<v.count;i++){
    let y=v.getY(i)+1.08
    v.setY(i,y<.08?.008+.072*Math.exp((y-.08)*8):y)
   }
   o.geometry.computeVertexNormals()
  }
  return rig
 }
 const corpses=[fallen(0),fallen(1),fallen(2)]
 let order=0
 function husk(p,id=order++%3){
  const copy=corpses[id].clone()
  copy.scale.setScalar(.83);p.add(copy)
  flat(p,acid,0,.018,id===1?-.43:0,2.55,id===1?3.67:2.46,.22)
  flat(p,grime,0,.012,0,1.73,2.54)
  if(id===1){
   flat(p,acid,-.22,.019,-1.17,1.62,1.84,-1.24)
   for(let i=0;i<6;i++)orb(p,i%2?bone:shell,.32+.06*i,.065,-1.13-.14*Math.sin(i),.139,.154,.273)
  }
 }
 function prop(g,x,z,type,a,y=0){
  const p=at(g,x,y,z,a)
  flat(p,grime,0,.012,0,.87,.82)
  switch(type){
   case 0:case 1:{ // flight case, medic satchel
    const m=type?ivory:orange
    casting(p,ink,0,.147,0,.64,.27,.412)
    casting(p,m,0,.167,0,.579,.253,.431)
    for(let s of [-1,1]){
     casting(p,ink,s*.196,.168,0,.042,.28,.45)
     box(p,steel,s*.196,.213,.232,.063,.084,.02)
    }
    if(type){for(let j=0;j<2;j++)box(p,red,0,.296,0,j?.162:.046,.009,j?.046:.162)}
    else for(let j=0;j<6;j++)box(p,ink,0,.295,-.123+.045*j,.26,.009,.012)
    break
   }
   case 2:case 3:{ // pressure flask
    const r=type===2?.195:.096
    for(let [z,h,w,m] of [[0,3.5,1,steel],[1.61,.38,.92,orange],[1.9,.24,.49,ink],[2.08,.23,.29,ivory],[-1.54,.29,1.04,ink],[.78,.4,1.04,ivory],[.49,.12,1.04,ink]])
     tube(p,m,0,r*.52,z*r*.5,w*r,h*r*.5,w*r).rotation.x=1.57
    break
   }
   case 4:casting(p,ink,0,.032,0,.451,.064,.272,.014);flat(p,broken,0,.066,0,.419,.244);break
   case 5:for(let j=0;j<5;j++)tube(p,j%2?ink:steel,0,.015+j*.029,0,.47-j*.024,.029,.47-j*.024)
    pipe(p,ink,[[.15,.11,0],[.27,.016,.29],[.42,.016,.31],[.78,.016,-.09]],.016);break
   case 6:casting(p,steel,0,.03,0,.727,.05,.433)
    for(let j=0;j<11;j++)box(p,ink,-.26+j*.051,.056,0,.028,.009,.31);break
   case 7:orb(p,ivory,0,.165,0,.38,.352,.37);orb(p,ink,.116,.212,.03,.261,.263,.32);tube(p,orange,-.01,.158,.179,.169,.044,.169).rotation.x=1.57;break
   case 8:for(let j=0;j<4;j++){
    let m=at(p,rand()*.41,.032,rand()*.41,rand()*6)
    box(m,steel,0,0,0,.035,.034,.274)
    casting(m,j%2?orange:ink,0,0,.117,.067,.063,.2,.01)
   }break
   case 9:casting(p,ink,0,.071,0,.281,.12,.195)
    for(let j=0;j<5;j++)box(p,j%2?orange:steel,-.09+j*.045,.134,0,.021,.012,.139);break
   default:flat(p,doc,0,.024+rand()*.009,0,.247,.321)
  }
 }
 function rack(g,x,z,a){
  const p=at(g,x,0,z,a)
  for(let s of [-1,1])for(let d of [-1,1]){
   tube(p,ink,s*.564,.119,d*.291,.199,.088,.199).rotation.z=1.57
   tube(p,steel,s*.61,.119,d*.291,.119,.018,.119).rotation.z=1.57
   box(p,steel,s*.536,.596,d*.28,.045,.84,.045)
  }
  for(let h of [.26,.66,.98]){
   casting(p,ink,0,h,0,1.2,.073,.694)
   box(p,orange,0,h,.348,1.17,.034,.006)
  }
  prop(p,-.21,0,1,0,.298);prop(p,.22,0,2,0,.7)
  casting(p,steel,0,1.266,-.235,.128,.528,.089)
  casting(p,ink,0,1.486,-.204,1.01,.592,.107)
  box(p,broken,0,1.486,-.146,.944,.52,1,plane)
  pipe(p,ink,[[.28,1.34,-.27],[.67,.82,-.29],[.74,.033,-.07],[1.29,.024,.41]],.024)
  label(p,'E9     /     LOG',0,.812,.302,.41,.086)
 }
 const zones=[],faults=[]
 const logs=journals.map(([x,z,r,title,line],i)=>[x,z,title,line,'log'+i])
 const smoke=texture(128,128,c=>{
  for(let i=0;i<170;i++){
   let a=rand()*6.28,r=rand()*42,x=64+Math.cos(a)*r,y=64+Math.sin(a)*r
   const grad=c.createRadialGradient(x,y,0,x,y,18)
   grad.addColorStop(0,'#ffffff3a');grad.addColorStop(1,'#ffffff00');c.fillStyle=grad;c.fillRect(x-18,y-18,36,36)
  }
 })
 const sparks=new T.LineBasicMaterial({color:0xffb25b,transparent:true,blending:T.AdditiveBlending})
 function fault(g,x,z,y,a){
  let p=at(g,x,y,z,a)
  for(let s of [-1,1]){
   pipe(p,steel,[[s*1.83,2.74,-.62],[s*1.81,.4,-.51],[s*1.47,0,-.39],[s*.78,0,-.16],[s*.4,-.18,0]],.098)
   for(let i=0;i<4;i++)tube(p,[ink,orange,steel,ink][i],s*(.45+i*.073),-.16+i*.034,-i*.028,.227,.066,.227).rotation.z=-s*1.12
  }
  for(let j=0;j<5;j++){
   const end=.31+j*.147
   pipe(p,j===2?orange:ink,[[-.67+j*.12,3.5,-.46],[-.87+j*.17,1.76,-.45],[-.69+j*.15,.54,-.28],[end-.23,.43,.11],[end,.16-j*.18,.23]],.024)
   tube(p,copper,end,.11-j*.18,.23,.029,.093,.029)
  }
  const ceiling=z>54&&z<66?8:10
  casting(p,ink,0,2.79,-.57,3.98,.35,.59)
  for(let s of [-1,1])strut(p,steel,[s*1.64,2.83,-.58],[s*1.64,ceiling-y,-.58],.151)
  casting(p,steel,0,3.46,-.46,1.63,.31,.26)
  strut(p,ink,[0,3.46,-.46],[0,2.76,-.46],.24)
  const rig=at(scene,x,y,z,a),tip=new V(.9,-.63,.23)
  const flash=glow(rig,0xffaa36,...tip.toArray(),1.73,1.7,1)
  const geo=new T.BufferGeometry(),v=new T.BufferAttribute(new Float32Array(6*26),3)
  geo.setAttribute('position',v)
  const lines=new T.LineSegments(geo,sparks);lines.frustumCulled=false;rig.add(lines)
  const mist=Array.from({length:12},()=>{const s=new T.Sprite(new T.SpriteMaterial({map:smoke,color:0xc6efff,transparent:true,depthWrite:false}));rig.add(s);return s})
  faults.push({rig,tip,flash,lines,v,mist,offset:rand()*4,hot:false,hiss:0})
 }
 const copper=0xb77129
 const bodies=[[51.34,69.15,-.85],[57.92,59.32,.2],[52.3,48,1.02],[24.2,42.6,-.26],[91.22,43.74,-.92],[97.2,31.57,.83],[60,18,.63],[96,14,-1.7]]
 const bugs=[[53.74,70.62,.7],[54.96,61.25,2],[58.4,49.7,.9],[53.3,44.3,2],[16,43,.7],[82.5,41.86,.1],[90,48,.8],[49,16,2],[99,12,1],[38,42,1]]
 const leaks=[[50.78,68.5,2.77,.38],[54.35,57.31,3.26,1.55],[60.26,45.1,3.21,-1.56],[18,39.32,3.6,0],[85.2,38.3,3.36,.24],[62.3,16,3.7,0],[95,8.1,3.27,0],[31,58.37,3.2,0]]
 const inside=(x,z,r)=>x>r[0]&&x<r[2]&&z>r[1]&&z<r[3]
 if(annex){
  const g=group(scene)
  for(const [x,z,a] of [[47.52,-12.93,.12],[54,-26.66,-1.06],[65,-18.22,1.91],[78.2,-9.94,1.52]]){
   casualty(g,x,z,a)
   for(let i=0;i<17;i++)prop(g,x+rand()*3-1.5,z+rand()*2.44-1.22,(i+3)%14,rand()*6)
  }
  for(const [x,z,a] of [[49.56,-17.97,1.2],[60,-29.67,2.91],[68.56,-11.42,.47],[73,-7.63,2.711]])husk(at(g,x,0,z,a))
  fault(g,50.28,-20,2.31,-1.57)
  fault(g,58.93,-30.01,2.04,0)
  fault(g,74.7,-10.19,2.01,0)
  bake(g)
 }else for(let [i,r] of rooms.entries()){
  const [l,n,e,b]=r,h=i===13?4:0,g=group(scene);zones.push({g,r})
  for(let [x,z,a] of bodies)if(inside(x,z,r))casualty(g,x,z,a,i===1||i===3)
  for(let [x,z,a] of bugs)if(inside(x,z,r))husk(at(g,x,0,z,a))
  for(let [x,z,y,a] of leaks)if(inside(x,z,r))fault(g,x,z,y,a)
  for(let [x,z,a] of journals)if(inside(x,z,r))rack(g,x,z,a)
  const area=(e-l)*(b-n)
  for(let j=0;j<area/17+2;j++){
   const x=l+1+rand()*(e-l-2),z=n+1+rand()*(b-n-2)
   flat(g,grime,x,h+.011,z,2+rand()*5,1+rand()*2,rand()*6)
   if(j%4===1)flat(g,scars,x,h+.018,z,1.56,2.7,rand()*6)
   if(j%6===0)flat(g,j%12?acid:blood,x,h+.019,z,1+rand()*1.5,1+rand(),rand()*6)
   for(let k=0;k<4;k++){
    let q=at(g,x+rand()*1.6-.8,h,z+rand()*1.6-.8,rand()*6.28)
    box(q,k%2?steel:ink,0,.023,0,.023+rand()*.064,.035,.04+rand()*.25).rotation.z=rand()*.23
   }
   if(j%2===0)prop(g,x,z,Math.floor(rand()*12),rand()*6,h)
  }
  for(let [x,z,y=0] of [[52,70.5],[54.7,68.7],[57.37,62],[54,50],[56,40,4],[22,40,4],[17,49],[83,42],[91,40.6,4],[88,45],[97,33],[56,27,4],[94,12],[101,10]])if(inside(x,z,r)){
   for(let j=0;j<14;j++)prop(g,x+rand()*2.86-1.43,z+rand()*2-1,j<8?(j+i*3+Math.floor(z))%10:10,rand()*6,y)
   flat(g,trail,x,y+.017,z,2.52,4.6,rand()*6)
  }
  salvage(g,i)
  bake(g)
 }

 const light=new T.PointLight(0xff8b32,0,5);scene.add(light)
 return {
 log(v){return v.y<1&&logs.find(([x,z])=>Math.hypot(v.x-x,v.z-z)<2.55)},
 reset(){for(let f of faults)f.hiss=0},
 draw(v,t,quality,sound){
  light.intensity=0
  for(let {g,r} of zones)g.visible=v.x>=r[0]-17&&v.x<=r[2]+17&&v.z>=r[1]-17&&v.z<=r[3]+17
  for(let f of faults){
   const {rig,tip,flash,lines,mist,offset}=f,dist=rig.position.distanceTo(v)
   rig.visible=dist<24
   if(!rig.visible)continue
   const phase=(t+offset)%2.89,u=phase%.285
   const hot=phase<.63&&u<.233
   flash.visible=lines.visible=hot
   if(hot){
    flash.material.opacity=.5+Math.abs(Math.sin(94*t))
    const p=rig.localToWorld(tip.clone())
    if(dist<12){light.position.copy(p);light.intensity=flash.material.opacity*5}
    if(!f.hot&&dist<14)sound?.spark(p)
    for(let j=0;j<26;j++){
     let a=j*2.398,s=1+j%8*.62
     for(let k=0;k<2;k++){
      const q=Math.max(0,u-k*.027)
      f.v.setXYZ(j*2+k,tip.x+Math.cos(a)*q*s,tip.y+q*(Math.sin(a)*s-2)-q*q*15,tip.z+q*(j%5))
     }
    }
    f.v.needsUpdate=true
   }
   f.hot=hot
   const pressure=.19+.81*Math.max(0,Math.cos(phase*2.175))
   if(sound&&dist<13&&t>=f.hiss){sound.leak(rig.position,pressure);f.hiss=t+.39}
   for(let [j,o] of mist.entries()){
    o.visible=graphics.particles||j%2===0
    let b=(t*1.29+j/12)%1
    o.position.set(-.41+1.5*b,-.19-b*.7+b*b*1.37,b*1.07+.06*Math.sin(j))
    o.scale.setScalar(.21+1.4*b)
    o.material.rotation=j+t*.84;o.material.opacity=pressure*(1-b)*.44
   }
  }
 }
 }
}
