import {graphics} from './graphics58'
import {stations} from './station22'
import {additions} from './incident'
import {transit,balustrade} from './transit'
import {form} from './morphology'
import * as T from 'three'
import {frameDetails,service} from './service'
import {weather} from './wreck'
import {mat,box,orb,tube,group,glow,label,batch,metal,sky,V,rnd} from './art'
import {rooms,within,bridges,ramps,gates,blocks,crates,pods,beds,permitted} from './layout'
import {raft} from './liferaft'
import {lab,containment,dock} from './clinical'
import {habitat} from './habitat'
import {concourse} from './concourse'
import {casting,freight} from './industry'
import {finish,reflections} from './materials'
import {plasma} from './plasma'
import {colonies} from './roots'
import {infestation} from './atmosphere'

export async function shipyard(scene,phase){
 const skybox=sky(scene);skybox.rotation.y=Math.PI/2
 // Draw the vista on the outer face of the observation window, hiding out-of-room geometry.
 const windowMat=skybox.material.clone()
 windowMat.depthWrite=true;windowMat.side=T.DoubleSide
 windowMat.vertexShader=windowMat.vertexShader.replace('v=position;', 'vec3 d=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;v=vec3(-d.z,d.y,d.x);')
 const viewport=new T.Mesh(new T.PlaneGeometry(12,10),windowMat)
 viewport.position.set(44.97,5,72);viewport.rotation.y=Math.PI/2;scene.add(viewport)
 const forward=skybox.material.clone()
 forward.depthWrite=true;forward.side=T.DoubleSide
 forward.vertexShader=forward.vertexShader.replace('v=position;', 'vec3 d=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;v=vec3(d.x-.56*d.z,d.y-.008*d.z,d.z);')
 const bridgeWindow=new T.Mesh(new T.PlaneGeometry(27,8),forward)
 bridgeWindow.position.set(19.5,4,3.984);scene.add(bridgeWindow)
 scene.fog=new T.FogExp2(0x0b1929,.027)
 scene.add(new T.HemisphereLight(0xd4e9ff,0x566980,.49))
 const deck=group(scene),hull=group(deck),rail=group(deck)
 const steel=finish(0x708798),ivory=finish(0xc1d0cd,'paint'),dark=metal(0x172333),floor=finish(0x6a7c89,'deck'),rust=metal(0xd95719)
 reflections(scene)
 const blue='#54efff',snow='#e6faff',amber='#ff8634',red='#ff4031'
 const colors=[blue,blue,amber,'#70ffbb',blue,amber,blue,amber,'#70ffbb',amber,amber,amber,amber,red,amber,amber,blue,blue]
 const lights=[],groups=[],cargo=[],doors=[],floating=[]
 function lamp(x,y,z,c,k=26){lights.push({x,y,z,c,k})}
 const lamps=Array.from({length:7},()=>{let l=new T.PointLight(0xffffff,0,15);scene.add(l);return l})
 // Subtract adjoining room openings from each wall, preserving a solid sill under the upper exit.
 rooms.forEach(([l,n,r,b,name,en],i)=>{
  const g=group(deck),accent=colors[i],cx=(l+r)/2,cz=(n+b)/2,H=i<6?10:8,base=i===13?4:0
  groups.push({g,l,n,r,b})
  for(let x=l;x<r;x+=4)for(let z=n;z<b;z+=4){
   let w=Math.min(4,r-x),d=Math.min(4,b-z)
   if(i!==13)box(g,floor,x+w/2,-.108,z+d/2,w,.21,d)
   box(g,dark,x+w/2,H+.09,z+d/2,w,.18,d)
   if(i!==0&&i!==2&&i<6&&(x-l)%8===0&&(z-n)%8===0){
    box(g,steel,x+w/2,H-.18,z+d/2,.93,.49,d)
    box(g,i===3?accent:snow,x+w/2,H-.435,z+d/2,.39,.026,d*.78)
    lamp(x+w/2,H-3,z+d/2,i===2?0xffb274:i===3?0x88ffd3:0xafe1ff,57)
   }
  }
  for(let side=0;side<4;side++){
   const vertical=side<2,u=vertical?n:l,v=vertical?b:r,p=[l,r,n,b][side],s=side%2?-1:1
   function wall(mat,a,y,depth,w,h,d){
    return vertical?box(g,mat,p+depth*s,y,a,d,h,w):box(g,mat,a,y,p+depth*s,w,h,d)
   }
   for(let a=u;a<v;a++){
    let adj=rooms.findIndex(o=>vertical?within(o,p-s*.1,a+.5):within(o,a+.5,p-s*.1))
    if(adj>=0){
     if(adj===13)wall(dark,a+.5,1.91,0,1,3.82,.32)
     if(H>8&&adj>=6)wall(steel,a+.5,9,0,1,2,.26)
     continue
    }
    const window=i===16&&side===2||i===0&&side===0||i===5&&side===1||i===1&&side===2&&(a<51||a>60)
    if(!window){
     wall(steel,a+.5,H/2,-.12,1,H,.24)
     for(let y=base+1;y<H;y+=2){
      const plain=i===3?ivory:y===base+1?dark:steel
      const mark=(a+side*5+i*3)%7
      const damaged=mark<2&&y===base+1||mark===2&&y===base+3
      wall(damaged?weather(plain,mark===1?(i===3?3:2):(a+side)%2):plain,a+.5,y,.041,.989,1.97,.09)
     }
     wall(dark,a+.5,base+1.48,.095,1,.29,.087)
     wall(accent,a+.5,base+1.46,.151,.97,.032,.05)
     if((a-u)%3===1)for(let j=0;j<6;j++)wall(dark,a+.5,base+2.33+j*.082,.122,.7,.036,.05)
    }else{
     wall(dark,a+.5,.34,.05,1,.68,.45)
     wall(blue,a+.5,.69,.14,.98,.03,.16)
    }
    if((a-u)%3===0&&!(window&&i===5&&a>=6&&a<17)){
     wall(dark,a+.23,H/2,.11,.43,H,.48)
     wall(steel,a+.23,H/2,.36,.22,H,.06)
     if(!window)wall(accent,a+.23,base+2.4,.404,.082,2.38,.04)
     for(let y of [base+.53,H-.55]){
      let beam=wall(dark,a+.23,y,.68,.38,1.72,.37)
      beam.rotation[vertical?'z':'x']=(vertical?-1:1)*s*(y>H/2?-1:1)*.68
     }
    }
   }
  }
  // Recessed floor rails, directional studs and transverse overhead ribs.
  const long=r-l>b-n
  const len=long?r-l:b-n
  for(let s of [-1,1]){
   for(let j=0;j<len;j+=2){
    const q=Math.min(2,len-j),a=j+q*.5-len*.5
    function strip(mat,off,y,w,h,d){return long?box(g,mat,cx+a,y,cz+s*off,d,h,w):box(g,mat,cx+s*off,y,cz+a,w,h,d)}
    strip(dark,1.55,base+.002,.23,.012,q)
    strip(accent,1.55,base+.012,.046,.014,q*.87)
    strip(rust,1.33,base+.008,.057,.02,q*.95)
    if(j%4===0&&i!==2&&i!==0&&i!==1&&i<6){
     strip(dark,1.54,H-.48,.81,.63,q*1.84)
     strip(snow,1.54,H-.81,.32,.03,q*1.47)
    }
   }
  }
  if(i<6){
   for(let z=n+2;z<b;z+=5)box(g,steel,cx,H-.23,z,r-l,.6,.42)
   let signX=i===0?62:i===1?64:i===3?93:cx
   if(i!==1&&i!==0&&i!==2&&!within([53,24,59,31],signX,n)){
    label(g,en,signX,5.84,n+.51,Math.min(8,(r-l)*.48),1.05,accent)
    label(g,'0'+(i+1)+'    /    '+name,signX,4.77,n+.5,4.5,.49)
   }
  }
  batch(g)
 })
 // Upper gallery and six double-width inclined stairways
 for(let [l,n,r,b] of bridges){
  const nx=Math.ceil((r-l)/2.4),nz=Math.ceil((b-n)/2.4),w=(r-l)/nx,d=(b-n)/nz
  box(rail,dark,(l+r)/2,3.81,(b+n)/2,r-l,.16,b-n)
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
   const x=l+w*(i+.5),z=n+d*(j+.5)
   box(rail,floor,x,3.94,z,w-.019,.12,d-.019)
   box(rail,steel,x,3.693,z,.145,.15,d)
   if(j===0&&i%2===0)box(rail,blue,x,3.61,z,.09,.022,d*.58)
  }
  for(let x=l;x<r;x++)for(let z=n;z<b;z++){
   for(let [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){
    let a=x+.5+dx,h=z+.5+dz
    if([...bridges,...ramps].some(r=>within(r,a,h)))continue
    const xx=a-dx*.5,zz=h-dz*.5
    if(dx===0&&x%3===0){
     box(rail,ivory,xx,4.94,zz,.079,.095,.079)
     box(rail,rust,xx,4.008,zz-dz*.29,.93,.013,.056)
     box(rail,dark,xx,4.13,zz,.146,.26,.15)
     box(rail,'#ffcd82',xx,4.17,zz-dz*.083,.097,.046,.017)
    }
    balustrade(rail,xx,zz,dx,dz)
   }
  }
 }
 for(let [l,n,r,b,sign] of ramps){
  for(let j=0;j<24;j++){
   let z=n+(b-n)*(j+.5)/24,y=sign>0?(j+.5)/6:4-(j+.5)/6
   box(rail,steel,(l+r)/2,y-.105,z,4,.21,(b-n)/24)
   box(rail,j%4?dark:amber,(l+r)/2,y+.005,z-(b-n)*sign/54,3.92,.024,.044)
   if(j%3===0)for(let x of [l,r])tube(rail,steel,x,y+.44,z,.096,1.17,.096)
  }
  for(let x of [l,r]){
   for(let [y,m,w] of [[3,steel,.111],[2.94,blue,.026],[2.24,dark,.055]])tube(rail,m,x,y,(n+b)/2,w,Math.hypot(4,b-n),w).rotation.x=sign*Math.atan((b-n)/4)
   box(rail,new T.MeshPhysicalMaterial({transparent:true,opacity:.21,color:0x64bed1,depthWrite:false}),x,2.54,(n+b)/2,.027,.67,Math.hypot(4,b-n)).rotation.x=-sign*Math.atan(4/(b-n))
  }
  label(rail,'↑  02', (l+r)/2,3.51,(n+b)/2-sign*3,1.37,.43,amber,sign>0?Math.PI:0)
 }
 batch(rail)
 for(let r of gates){
  if(r[5]==='suppression')continue
  const [l,n,e,b,y,key]=r,wide=e-l>b-n,w=wide?e-l:b-n
  let frame=group(deck);frame.position.set((e+l)/2,y,(n+b)/2);frame.rotation.y=wide?0:Math.PI/2
  let door=group(frame)
  const h=key==='access'||key==='both'?4:8
  for(let s of [-1,1]){
   box(door,dark,s*w*.25,h*.5,0,w*.5,h,.42)
   box(door,steel,s*w*.25,2,0,w*.5-.19,3.65,.54)
   box(door,rust,s*w*.25,1.3,0,w*.5-.13,.19,.59)
   box(door,red,s*.12,2,0,.045,3.4,.6)
   const width=w*.5-.71
   for(let f of [-1,1]){
    const cx=s*(w*.25-.04)
    casting(door,dark,cx,1.88,f*.283,width,1.64,.076)
    casting(door,steel,cx,1.88,f*.32,width-.11,1.55,.095)
    for(let dy of [-1,1]){
     const a=1.88+dy*.85
     box(door,dark,cx,a,f*.294,width-.45,.043,.046)
     for(let j of [-1,1]){
      const x=cx+j*(width/2-.102)
      box(door,dark,x,a-.122*dy,f*.37,.097,.39,.04).rotation.z=-dy*j*.77
      tube(door,ivory,x-.126*j,a-.194*dy,f*.369,.05,.025,.05).rotation.x=1.57
     }
    }
    casting(door,dark,cx,.59,f*.276,width,.53,.088)
    for(let j=0;j<5;j++)box(door,steel,cx,.44+.075*j,f*.327,width-.16,.04,.046)
    casting(door,dark,.26*s,1.84,f*.338,.174,2.48,.158)
    for(let j=0;j<3;j++){
     casting(door,steel,.274*s,1.1+.72*j,f*.412,.25,.285,.091)
     box(door,rust,.274*s,1.1+.72*j,f*.461,.16,.055,.01)
    }
    box(door,dark,cx,2.008,f*.375,width*.74,.134,.02)
    for(let i=-3;i<=3;i++)box(door,i<0?rust:amber,cx+i*width*.085,2.008,f*.388,width*.054,.058,.011).rotation.z=-.42
    if(w>4&&f===1)label(door,s<0?'AIRLOCK':'P   /   07',cx,1.61,.38,1.02,.18,'#bac6c6')
   }
   box(frame,dark,s*(w/2-.14),h/2,0,.28,h,1.1)
   box(frame,amber,s*(w/2-.14),1.82,0,.058,3.41,1.15)
  }
  if(key!=='awake')label(door,({awake:'01   /   TRANSIT',both:'核心隔离',side:'旁路锁定',access:'医疗授权',cold:'导航锁定',pilot:'导航联锁'})[key],0,3.1,.33,w*.62,.49)
  frameDetails(door,w,key)
  batch(door);doors.push({door,key,frame})
 }
 // Return beacon and orbital projection above the central concourse
 await phase(4,9,'校准气密门与生活区终端')
 const controls=stations(deck)
 const incident=additions(deck,lamp),locks=transit(deck),cabinets=service(deck)
 const hall=concourse(deck,lamp),interior=habitat(deck,lamp)
 label(hull,'↑   核心舱   /   02',56,7.39,30.61,4.26,.64)
 box(hull,dark,56,7.34,30.46,5.6,1.2,.24)
 for(let s of [-1,1]){
  casting(hull,steel,56+s*2.67,7.65,30.48,.18,1.59,.33)
  box(hull,blue,56+s*2.48,7.34,30.61,.052,.92,.042)
 }
 for(let x of pods){
  box(hull,dark,x,1.6,76,1.94,3.2,1.6)
  orb(hull,0x13506a,x,1.77,75.36,1.55,2.62,.73)
  for(let s of [-1,1])box(hull,blue,x+s*.78,1.6,75.11,.066,2.38,.08)
 }
 function crate(g,x,y,z,w,h,d,i){
  let color=[rust,steel,ivory,dark][i%4]
  box(g,color,x,y+h*.5,z,w,h,d)
  for(let s of [-1,1]){
   for(let j=.22;j<w;j+=.42)box(g,color,x-w/2+j,y+h*.5,z+s*d*.5,.16,h-.3,.12)
   for(let j=.22;j<d;j+=.42)box(g,color,x+w*.5*s,y+h*.5,z-d/2+j,.12,h-.3,.16)
   for(let v of [.12,h-.12])box(g,dark,x,y+v,z+s*d/2,w+.09,.23,.17)
   for(let a of [-1,1])box(g,dark,x+w*.5*s,y+h*.5,z+d*.5*a,.18,h,.18)
  }
 }
 await phase(5,9,'装配货舱与聚变核心')
 const loading=freight(deck,lamp)
 blocks.slice(-4).forEach(([l,n,r,b],i)=>crate(hull,(l+r)/2,0,(n+b)/2,r-l,2.54,b-n,i))
 for(let i=0;i<14;i++){
  let g=group(deck);g.position.set(6+rnd()*25,6+rnd()*2,28+rnd()*23)
  crate(g,0,0,0,1,.85,1,i);batch(g);floating.push(g)
 }
 
 const ward=lab(deck,lamp),reactor=containment(deck,lamp),hangar=dock(deck,lamp)
 const core=group(deck);core.position.set(56,4.68,12);core.scale.setScalar(1.38)
 let rings=[]
 for(let y of [-3.1,3.1])tube(core,dark,0,y,0,5,.63,5)
 for(let i=0;i<3;i++){
  let ring=group(core)
  for(let j=0;j<36;j++){
   let a=j*Math.PI/18,r=1.64+i*.36
   for(let k of [0,.131])box(ring,k?(i===1?amber:blue):steel,Math.cos(a)*(r+k),Math.sin(a)*(r+k),0,k?.035:.24,.16*r,k?.08:.3).rotation.z=a
  }
  batch(ring);rings.push(ring)
 }
 const animateCore=plasma(core)
 lamp(56,4,16,0xff8447,24);lamp(56,3,70,0x7bcaff,50);lamp(15,3,33,0xff6322,53)
 const cyst=group(deck);cyst.position.set(93,0,64)
 await phase(6,9,'生成感染区与救援设施')
 const growth=await colonies(scene),infection=infestation(cyst)
 const capsule=group(scene);capsule.position.set(118,3.7,11)
 const release=raft(scene,capsule)
 for(let i=0;i<16;i++){
  let x=16+i*5.3
  for(let s of [-1,1]){
   if(x>51&&x<61)continue
   let z=60+s*2.55
   for(let k=0;k<3;k++)tube(hull,k===2?rust:dark,x,4.75+k*.47,z,.38,5.32,.38).rotation.z=Math.PI/2
   box(hull,steel,x,5.13,z,.32,1.59,.65)
  }
  box(hull,dark,x,6.03,60,.46,.36,6)
  box(hull,amber,x,5.82,60,.19,.055,2.42)
 }
 for(let s of [-1,1]){
  for(let z of [54.55,58,62,65.5]){
   box(hull,steel,56+s*2.64,3.7,z,.52,7.4,.36)
   box(hull,blue,56+s*2.37,2,z,.038,2,.12)
   box(hull,dark,56+s*2.29,.51,z,.22,1.52,.37).rotation.z=-s*.72
  }
  for(let z of [31,33,35,37]){
   let x=56+s*9
   box(hull,dark,x,.13,z,3,.26,.18)
   box(hull,amber,x,.272,z,2.76,.02,.064)
  }
 }
 batch(hull)
 const dust=new T.Points(new T.BufferGeometry().setFromPoints(Array.from({length:2000},()=>new V(rnd()*32-16,rnd()*9,rnd()*36-18))),new T.PointsMaterial({size:.018,color:0xe4f5ff,transparent:true,opacity:.5}));scene.add(dust)
 deck.traverse(o=>{if(o.isMesh&&o.material.isMeshStandardMaterial){
  o.receiveShadow=true;o.castShadow=!groups.some(a=>a.g===o.parent)
 }})
 const key=new T.SpotLight(0xffddbb,400,24,1.02,.68)
 key.castShadow=true;key.shadow.mapSize.set(1536,1536);key.shadow.radius=2;key.shadow.normalBias=.026;key.shadow.bias=-.00028
 key.shadow.camera.near=.45
 scene.add(key,key.target)
 const sweep=new T.SpotLight(0xff3616,0,14,.34,.75)
 scene.add(sweep,sweep.target)
 // Door colliders must follow the same clock as hits and movement. Some
 // updates can run without a rendered frame at low frame rates.
 function stepGates(t,q,restore=false){
  for(let item of doors){
   const open=!!permitted(item.key,q)
   if(open&&!item.open)item.start=restore?t-1:item.key==='awake'?q.awakeAt??t:t
   item.open=open
   const u=open?Math.min(1,Math.max(0,t-item.start)*1.65):0
   if(item.last===u)continue
   item.last=u
   item.door.position.y=u*u*(3-2*u)*4.3
   item.door.visible=u<1
   if(u<1)item.door.updateWorldMatrix(true,true)
  }
 }
 return {stations:controls,locks,capsule,deck,skybox,doors,stepGates,update(v,t,q,elapsed,ending,quality){
  const [x,z,tx,tz,tint,power]=[
   [13,37,20,42,0xa8deff,630],[52,47,56,40,0xffe4bb,450],
   [48,71,56,73,0xd8f3ff,265],[101,30,94,37,0x8bffe6,448],
   [52,6,57,12,0xffac74,580],[100,15,104,8,0xffc597,400]
  ].sort((a,b)=>Math.hypot(v.x-a[0],v.z-a[1])-Math.hypot(v.x-b[0],v.z-b[1]))
  const warning=(v.z<56&&v.z>26)||(v.z<24&&v.x<76)
  const bx=v.z<24?56:v.x<37?20:v.x>74?94:56,bz=v.z<24?12:42
  sweep.position.set(bx,5.3,bz)
  sweep.target.position.set(bx+Math.sin(t*2.25)*8,1,bz+Math.cos(t*2.25)*8)
  sweep.intensity=warning&&graphics.volume>0&&!q.cold?225:0
  key.position.set(x,9.31,z);key.target.position.set(tx,0,tz)
  key.color.set(tint)
  key.intensity=power*T.MathUtils.smoothstep(13-Math.hypot(v.x-x,v.z-z),0,7)
  // Turning off the map must not change the lighting program's interface.
  key.shadow.intensity=+graphics.shadow
  key.shadow.autoUpdate=graphics.shadow&&key.intensity>0
  forward.uniforms.orbitTime.value=t;bridgeWindow.visible=v.x<44&&v.z<30
  skybox.material.uniforms.orbitTime.value=t;windowMat.uniforms.orbitTime.value=t
  skybox.position.copy(v);dust.position.set(v.x,.4*Math.sin(t*.45),v.z)
  skybox.rotation.y=v.x>76?-Math.PI/2:Math.PI/2
  for(let o of groups)o.g.visible=v.x>o.l-42&&v.x<o.r+42&&v.z>o.n-42&&v.z<o.b+42
  incident(v,t,q);locks.display(v,t);cabinets(v);interior(v);hall(v,t);ward(v,t);reactor(v);hangar(v)
  for(let [j,o] of rings.entries()){o.rotation.y=j+t*.43*(j+1);o.rotation.x=j+t*.71}
  core.scale.setScalar(q.slain?1.02:.53);core.visible=!!q.slain;animateCore(t);infection(t,q.cold?3:0);growth(v,t,q.cold)
  let lift=q.hoist?Math.min(1,elapsed/2):0
  loading(t,lift,v.x<64&&v.z>13,v,quality)
  floating.forEach((o,i)=>{o.visible=v.x<56&&v.z>9;if(!o.visible)return;o.position.set(5.28+(i%7)*4.37, .08+(i>6?.84:0)+lift*(5.95+Math.sin(t+i)*.61),i<7?51.93:28.05);o.rotation.z=lift*Math.sin(i+t*.41)})
  stepGates(t,q)
  for(let l of lights)l.dist=(v.x-l.x)**2+(v.z-l.z)**2
  lights.sort((a,b)=>a.dist-b.dist)
  lamps.forEach((a,i)=>{
   let l=lights[i];a.position.set(l.x,l.y,l.z)
   let darkWard=l.x>=78&&l.z>=28&&!q.cargo,alarm=q.cargo&&q.med&&l.z>=30&&l.x>43&&l.x<69
   a.color.set(alarm?0xff4a21:l.c)
   a.intensity=l.k*(darkWard?.14:alarm?.65+.32*Math.sin(t*5):q.cold?.48:1)*Math.max(0,1-l.dist/217)
  })
  release(ending,v)
  const flight=Math.max(0,ending-1.31)
  capsule.position.x=118+flight*flight*1.11;capsule.position.y=3.7+flight
  if(capsule.visible&&v.x>90&&v.z<24){
   const lights=[[0xffe3b4,-4.9,5.6,4.1,216],[0x66cfff,-3.1,-3.3,-5.3,96],[0x90dcff,2.1,3.5,-3.1,148]]
   lights.forEach(([c,x,y,z,power],i)=>{
    const light=lamps[6-i]
    light.color.set(c);light.position.copy(capsule.position).add(new V(x,y,z));light.intensity=power
   })
  }
 }}
}
