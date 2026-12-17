import {crossSection} from './drivePanel33'
import {cryostat,head,scanPose,alloy,enamel,ceramic} from './optics322'
import * as T from 'three'
import {at,bevel,black,steel,brass,dark,cream,amber,ice,face,pipe,print,lamp,ao,rand,flatten} from './atelier'
import {box,tube,orb,glow,texture,V} from './art'
import {finish} from './materials'
import {vaultTrim} from './transit321'
import {bloom} from './bloom32'
import {transmission} from './drive32'
const P=Math.PI,S=T.MathUtils.smoothstep
const oxide=enamel,pearl=ceramic,slate=enamel,nickel=alloy
const cold='#86eaff',hot='#ffab50'
const ring=(g,m,x,y,z,r,w,n=92)=>box(g,m,x,y,z,1,1,1,new T.TorusGeometry(r,w,7,n)).rotateX(P/2)
export const rise=6.86,OX=17.55,OZ=-8.15
function rail(g,x,y,z,len,a){
 const p=at(g,x,y,z,a)
 const n=Math.max(1,Math.ceil(len/1.21))
 for(let j=0;j<=n;j++){
  let b=at(p,len*(j/n-.5),0,0)
  bevel(b,alloy,0,.061,0,.172,.122,.181)
  tube(b,nickel,0,.536,0,.079,1.038,.079)
  for(let k of [.24,.55,.991])tube(b,k>.9?oxide:black,0,k,0,.105,.089,.105)
 }
 for(let [k,d,m] of [[.246,.04,steel],[.55,.042,steel],[1.033,.087,brass]] as any)tube(p,m===brass?alloy:m,0,k,0,d,len+.051,d).rotation.z=P/2
 box(p,black,0,.079,0,len,.14,.033)
 for(let j=0;j<n;j++)box(p,hot,len*((j+.5)/n-.5),.084,.018,len/n*.78,.011,.004)
}
function partition(g){
 const wall=at(g,0,0,4.351)
 box(wall,enamel,0,6.27,0,11.4,6.61,.29)
 box(wall,black,-4.14,1.5,0,3.18,3,.29)
 box(wall,black,4.21,1.5,0,3,3,.29)
 for(let y of [.314,2.836]){
  bevel(wall,alloy,-.622,y,0,3.83,.627,.359,.067)
  for(let k of [-1,1]){
   box(wall,dark,-.622,y,.192*k,3.631,.477,.037)
   box(wall,cold,-.622,y+(y<1?.21:-.21),.221*k,3.484,.014,.01)
  }
 }
 for(let x of [-2.612,1.233,2.818]){
  bevel(wall,alloy,x,1.52,0,.202,3.062,.503,.027)
  for(let s of [-1,1]){box(wall,black,x,1.51,.263*s,.123,2.279,.043);box(wall,cold,x,1.613,.289*s,.018,1.628,.009)}
 }
 const port=at(wall,2.026,0,0)
 bevel(port,steel,0,2.752,0,1.678,.653,.466,.042)
 bevel(port,black,0,2.719,.239,1.385,.331,.044)
 print(port,'C 07    /    低温扫描厅',0,2.72,.266,1.27,.161,ice)
 print(port,'04   /   实验室',0,2.731,-.244,1.23,.158,ice,'',P)
 const glass=new T.MeshPhysicalMaterial({color:0xc7f8ff,roughness:.097,transparent:true,opacity:.088,depthWrite:false,side:T.DoubleSide,metalness:.63})
 face(wall,glass,-.636,1.588,.031,3.607,1.955)
 const leaf=at(port,0,0,0)
 bevel(leaf,black,0,1.239,0,1.44,2.481,.234,.061)
 for(let k of [1,-1]){
  let a=at(leaf,0,0,0,k>0?0:P)
  bevel(a,pearl,0,1.223,.126,1.359,2.325,.076,.051)
  for(let s of [-1,1]){
   bevel(a,slate,.543*s,1.234,.17,.198,1.941,.071,.029)
   box(a,amber,.542*s,1.451,.206,.017,1.096,.011)
   for(let i=0;i<8;i++)box(a,steel,.541*s,.433+i*.05,.211,.113,.019,.024)
  }
  bevel(a,black,0,1.507,.174,.881,1.047,.043)
  print(a,'❄',0,1.688,.198,.742,.582,cold)
  print(a,'− 38 °C',0,1.322,.199,.759,.163,ice)
  print(a,'PRESSURE SEAL',0,1.13,.198,.739,.078,amber)
  for(let i=-5;i<=5;i++)box(a,i%2?black:oxide,.107*i,.194,.179,.104,.079,.014).rotation.z=.47
 }
 flatten(leaf)
 const outside=at(g,0,0,0);outside.attach(leaf)
 const led=glow(g,0x77ecff,2.03,2.483,4.053,1.181,.62,.41)
 // The animated panel is detached before the fixed bulkhead is batched.
 return {wall,leaf,led}
}
function panels(f){
 const floor=texture(768,768,(c,w,h)=>{
  c.fillStyle='#8395a1';c.fillRect(0,0,w,h)
  for(let i=0;i<19000;i++){
   c.fillStyle=i%2?'#24282e18':'#e7fcff12';c.fillRect(rand()*w,rand()*h,2+rand()*6,1+rand()*2)
  }
  for(let x of [35,733])for(let z of [40,728]){
   c.fillStyle='#34404a';c.beginPath();c.arc(x,z,11,0,P*2);c.fill()
   c.fillStyle='#aab4bb';c.fillRect(x-6,z-2,12,4)
  }
  for(let j=0;j<6;j++){
   c.fillStyle='#354351';c.fillRect(237+j*51,52,29,9)
   c.fillStyle='#a0a8ad';c.fillRect(237+j*51,61,29,3)
  }
  for(let k=0;k<700;k++){c.fillStyle='#101a2021';c.fillRect(rand()*w,rand()*h,rand()*107,rand()*1.5)}
 })
 const paint=new T.MeshStandardMaterial({map:floor,bumpMap:floor,bumpScale:.006,metalness:.56,roughness:.345,color:0x82909c})
 box(f,black,0,-.163,-.57,11.44,.258,10.03)
 for(let i=-5;i<=5;i++)for(let j=-5;j<=4;j++)bevel(f,paint,i*1.028,-.038,j*.98-.074,1.022,.072,.972,.013)
 for(let i of [-1,1]){
  let a=at(f,i*5.618,0,-.55,-i*P/2)
  if(i<0)box(a,slate,0,4.7,0,10.33,9.44,.207)
  else {
   box(a,enamel,0,6.145,0,10.33,6.77,.207)
   for(let s of [-1,1])box(a,enamel,3.164*s,1.36,0,4.005,2.88,.207)
  }
  for(let j=-3;j<=3;j++){
   if(i>0&&Math.abs(j)<=1)continue
   const m=at(a,j*1.441,0,.105)
   bevel(m,alloy,0,4.468,.023,1.375,8.815,.136,.043)
   for(let h of [1.42,4.32,7.35]){
    bevel(m,black,0,h,.114,1.044,2.353,.114,.056)
    for(let r of [-1,1]){
     tube(m,r>0?slate:steel,.204*r,h,.179,.309,2.199,.309)
     for(let k of [-1,1])tube(m,nickel,.204*r,h+k*.886,.179,.342,.075,.342)
    }
    bevel(m,pearl,0,h+.341,.312,.941,.206,.093,.016)
    for(let k=0;k<5;k++)box(m,black,.29-.038*k,h+.34,.36,.015,.114,.013).rotation.z=.45
   }
   for(let x of [-.659,.659]){
    bevel(m,slate,x,4.526,.144,.136,9.024,.233)
    for(let y of [1.3,4.269,7.48])box(m,j%3?cold:hot,x,y,.266,.017,2.124,.018)
   }
  }
 }
 box(f,slate,0,4.726,-5.405,11.312,9.596,.234)
 for(let i=-5;i<=5;i++){
  let a=at(f,i*.971,0,-5.289)
  for(let y of [1.536,4.642,7.746]){
   bevel(a,black,0,y,.061,.951,3.031,.158,.023)
   for(let k=0;k<23;k++)box(a,steel,0,y+(k-11)*.104,.153,.775,.062,.101).rotation.x=-.348
  }
  if(i%2===0){
   bevel(a,slate,0,4.661,.312,.483,9.242,.466,.065)
   for(let k=0;k<8;k++)box(a,cold,0,.602+k*1.166,.549,.054,.934,.014)
  }
 }
 for(let x of [-3.16,3.16]){
  bevel(f,slate,x,5.13,-4.573,2.081,1.966,.119,.032)
  print(f,x>0?'07':'❄',x,5.318,-4.508,1.53,1.306,ice)
  print(f,x>0?'CRYO    /    SCAN':'LOW    TEMPERATURE',x,4.528,-4.508,1.83,.159,amber)
 }
 for(let y of [2.918,6.044,8.836]){
  box(f,black,0,y,-4.953,10.78,.272,.344)
  box(f,amber,0,y,-4.772,9.845,.023,.012)
 }
 box(f,black,0,9.397,-.522,11.6,.277,10.14)
 for(let j=-5;j<=5;j++){
  bevel(f,steel,j,9.13,-.516,.88,.21,9.48)
  for(let k of [-1,1])box(f,ice,j,9.019,k*3.011,.074,.017,2.112)
 }
 for(let r of [2.56,4.17])ring(f,cold,0,8.927,0,r,.024)
 for(let k of [-1,1]){
  const a=at(f,0,0,0,k>0?0:P/2)
  for(let x of [-1.051,1.051]){
   box(a,black,x,8.851,0,.189,.367,10.455)
   for(let y of [8.681,8.979])box(a,steel,x,y,0,.29,.061,10.455)
  }
 }
}
function foundation(g){
 cryostat(g)
 for(let x of [-3.91,3.91])for(let j=-3;j<=3;j++){
  for(let k=0;k<13;k++)box(g,black,x,.003,j+.059*k-.32,.318,.009,.037)
 }
}
const chrome=new T.MeshStandardMaterial({color:0xdaedf5,metalness:.87,roughness:.201})


function platform(g,f){
 const car=at(g,-4.222,0,.053)
 for(let i of [-1,1]){
  bevel(f,black,-4.873,3.55,i*.909,.266,7.114,.244)
  tube(f,chrome,-4.673,3.55,i*.909,.104,7.11,.104)
  for(let j=0;j<64;j++)box(f,steel,-4.724,.075+j*.106,i*.909,.177,.032,.18)
  box(f,amber,-4.863,3.503,i*1.061,.041,6.99,.017)
  bevel(car,steel,-.516,.198,i*.846,.442,.498,.311,.03)
  rail(car,0,.011,.79*i,1.412,0)
  rail(f,-2.538,rise,.784*i,1.794,0)
 }
 rail(car,-.728,.019,0,1.53,P/2)
 bevel(car,steel,0,-.119,0,1.651,.274,1.687)
 for(let j=-3;j<=3;j++)bevel(car,slate,j*.211,.022,0,.203,.05,1.579,.011)
 face(car,new T.MeshBasicMaterial({color:0x253340}),0,.052,0,.781,.672).rotation.x=-P/2
 print(car,'↑     05',0,.058,0,.693,.353,hot).rotation.x=-P/2
 for(let j=-4;j<=4;j++)box(car,j%2?black:hot,.726,.051,.149*j,.118,.01,.112).rotation.y=-.372
 const board=at(car,-.664,1.274,0,P/2)
 bevel(board,black,0,0,0,1.338,.52,.083)
 print(board,'检修升降台',0,.068,.052,1.19,.208,ice)
 print(board,'04    ↑↓    05      /     SERVICE',0,-.132,.052,1.22,.115,amber)
 for(let j=0;j<9;j++){
  let x=-3.323+.193*j
  bevel(f,steel,x,rise-.071,0,.181,.143,1.658,.012)
  for(let i of [-1,1])box(f,black,x,rise+.003,.453*i,.058,.007,.411)
 }
 for(let x of [-3.431,-1.641])box(f,hot,x,rise-.055,0,.037,.041,1.534)
 bevel(f,slate,-2.501,rise-.22,0,1.935,.165,1.614)
 for(let i of [-1,1])pipe(f,black,[[-2.85,rise-.24,.607*i],[-2.596,7.32,.901*i],[-2.189,8.387,.619*i]],.035)
 // Floor guidance tags projected on the metal inlays.
 for(let [x,z,r,s] of [[1.06,3.528,0,'←     检修升降台     05'],[-3.604,2.012,0,'↑    05'],[3.83,-1.486,P,'05     ›'] ] as any){
  const a=at(f,x,.008,z,r);print(a,s,0,0,0,s.length>10?2.834:1.242,.339,amber).rotation.x=-P/2
 }
 flatten(car)
 return car
}
function boom(g,f,line){
 const rotor=at(g,0,0,0),drive=at(g,0,7.08,0,P)
 drive.scale.setScalar(1.443)
 const gear=transmission(drive);line.drive=drive
 for(let k of [-1,1]){
  pipe(f,slate,[[.22,7.28,k*.421],[.84,7.59,k*.428],[1.11,8.51,k*.631]],.132)
  pipe(f,steel,[[0,7.375,k*.694],[0,7.835,k*1.057],[0,8.564,k*1.437]],.066)
  for(let h of [7.449,8.224])tube(f,brass,.139,h,k*.78,.141,.097,.141)
 }
 for(let y of [6.33,6.505,6.67,6.814,6.98,7.117,7.239])tube(rotor,y<6.6?slate:steel,0,y,0,.918,.189,.918)
 ring(rotor,cold,0,6.457,0,.429,.021)
 for(let i of [-1,1]){
  const b=at(rotor,i*.209,6.174,.579)
  bevel(b,nickel,0,0,0,.121,.284,3.856,.029)
  box(b,black,0,0,0,.15,.122,3.828)
  box(b,cold,0,-.113,.61,.147,.013,2.438)
  pipe(b,i<0?brass:steel,[[0,.243,-1.82],[0,.282,-1.215],[0,.241,.657],[0,.211,1.661],[0,-.071,1.833],[0,-.863,1.793]],.039)
 }
 for(let j=0;j<17;j++)box(rotor,slate,0,6.157,-1.166+j*.212,.069,.137,.527).rotation.y=j%2?.434:-.434
 bevel(rotor,enamel,0,6.147,-1.291,.739,.51,.52,.04)
 for(let j=0;j<8;j++)bevel(rotor,steel,0,6.144,-1.673+j*.067,.751,.442,.041,.011)
 let cradle=at(rotor,0,0,2.352)
 bevel(cradle,black,0,6.11,0,.671,.493,.673,.071)
 for(let s of [-1,1]){
  tube(cradle,chrome,.164*s,3.478,0,.096,5.144,.096)
  for(let y of [1.031,2.67,4.72,5.558])tube(cradle,slate,.164*s,y,0,.129,.159,.129)
 }
 flatten(rotor)
 const sled=at(cradle,0,3,0)
 const cables=head(cradle,sled)
 const grid=at(sled,0,0,-1.134)
 const shader=new T.ShaderMaterial({uniforms:{time:{value:0},alarm:{value:0}},side:T.DoubleSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:`varying vec2 v;void main(){v=uv;vec3 q=position;q.y*=.07+uv.x*.93;gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}`,
 fragmentShader:`varying vec2 v;uniform float time,alarm;void main(){float y=abs(v.y-.5)*2.;float a=.24*pow(1.-y,.78)+.07*pow(.5+.5*sin(v.y*97.+time*8.),5.)+.4*smoothstep(.94,1.,y)+.25*pow(.5+.5*cos(v.x*47.-time*12.),18.);gl_FragColor=vec4(mix(vec3(.03,.58,1.),vec3(1.,.39,.074),alarm),a);}`})
 const beam=box(grid,shader,0,0,0,1.53,2.72,1,new T.PlaneGeometry)
 beam.rotation.y=P/2;beam.renderOrder=4
 const spot=lamp(sled,0x40dcff,0,0,-.583,4.72,2.716)
 const arc=glow(sled,0x67dcff,0,0,-.401,.848,.827,.727)
 const track=at(cradle,0,0,-.011)
 for(let i=0;i<43;i++){
  const y=5.848-i*.111
  box(track,slate,-.28,y,.056,.094,.098,.117)
  tube(track,nickel,-.336,y,.064,.054,.028,.054).rotation.z=P/2
 }
 flatten(track)
 return (a,t,lock,inspect,scan)=>{
  const {theta,y}=scanPose(a,scan)
  gear(a,inspect);rotor.rotation.y=theta
  cables(y)
  line.value=scan>0&&scan<4.8?y:-100
  sled.position.y=y;spot.intensity=(lock?8:4.72)+.422*Math.sin(33*t)
  shader.uniforms.time.value=t;shader.uniforms.alarm.value=lock?1:0
  spot.color.setHex(lock?0xffb450:0x48dfff);arc.material.color.copy(spot.color)
 }
}


function console32(g,f,drive){
 const a=at(f,-1.699,rise,.006,-P/2)
 for(let i of [-1,1]){
  bevel(a,slate,i*.51,.519,0,.112,1.036,.17)
  bevel(a,nickel,i*.51,.112,0,.193,.224,.318)
  for(let k=0;k<10;k++)tube(a,steel,i*.51,.214+k*.049,0,.172,.027,.172)
 }
 const table=at(a,0,1.026,0);table.rotation.x=-.651
 bevel(table,slate,0,0,0,1.411,.684,.194,.041)
 bevel(table,steel,0,0,.099,1.362,.636,.048,.022)
 for(let i of [-1,1])for(let j of [-1,1])tube(table,chrome,i*.647,j*.265,.128,.036,.014,.036).rotation.x=P/2
 bevel(table,dark,-.141,0,.128,.913,.55,.044)
 const plate=texture(1024,576,()=>{})
 const dial=face(table,new T.MeshBasicMaterial({map:plate}),-.141,0,.155,.872,.51)
 // Animated display must remain outside static geometry.
 dial.userData.keep=true
 const diagram=crossSection(table,drive)
 bevel(table,black,.46,-.022,.137,.117,.462,.044)
 for(let j=-3;j<=3;j++)box(table,amber,.56,-.021+j*.056,.133,.043,.009,.015)
 print(table,'REV    /    FWD',.464,.255,.128,.252,.056,ice,'#162a39')
 const lever=at(g,-1.699,rise+1.026,.006,-P/2)
 const pivot=at(lever,0,0,0)
 tube(pivot,nickel,.465,0,.21,.041,.348,.041).rotation.x=P/2
 const grip=at(pivot,.465,0,.391)
 tube(grip,oxide,0,0,0,.091,.214,.091).rotation.z=P/2
 for(let i of [-1,1])tube(grip,chrome,i*.109,0,0,.101,.024,.101).rotation.z=P/2
 for(let r=0;r<7;r++)tube(grip,slate,(r-3)*.02,0,0,.094,.009,.094).rotation.z=P/2
 flatten(grip)
 let prev=''
 function draw(a,mode,jog,hands,u,t,renderer,load){
  let delta=Math.atan2(Math.sin(a),Math.cos(a)),ready=Math.abs(delta)<.142
  const tag=[Math.round(delta*68),mode,jog,Math.floor(u*20),load.gear,Math.floor(load.rev*40)].join('/')
  pivot.rotation.x=-.653+jog*.407
  if((mode==='jog'||mode==='repair'||mode==='crack')&&u>.57){
   const hand=hands[1],r=hand.root
   r.visible=true;r.rotation.set(.461,-1.771,-.24,'YXZ')
   const pos=grip.localToWorld(new V(-.024,.01,.02))
   r.position.copy(pos).add(new V(-.071,.019,.043));r.position.y-=.468*(1-S(u,.57,1.25))
   hand.joints.forEach((list,i)=>list.forEach((b,j)=>b.rotation.x=i===4?-.697:-.64-(j===0?-.31:.308)*S(u,.77,1.235)))
  }
  if(tag===prev)return
  prev=tag
  const c=plate.image.getContext('2d')
  c.fillStyle='#081625';c.fillRect(0,0,1024,576)
  const title=(s,x,y,n,col)=>{c.font='bold '+n+'px Consolas, Microsoft YaHei';c.fillStyle=col;c.fillText(s,x,y)}
  if(diagram(renderer,a,mode,t,u,load,c,title)){plate.needsUpdate=true;return}
  const tint=ready?'#7effbd':'#ffb258'
  title('CRYO  /  07    ·    回转监测',46,73,41,ice)
  title(mode==='auto'?'AUTO':mode==='jog'?'JOG':'LOCK',847,76,49,tint)
  for(let j=-36;j<=36;j++){
   let h=j%6?25:53
   c.fillStyle=j===0?'#bdfdee':'#5c93a8';c.fillRect(509+j*12,249-h,4,h)
  }
  c.fillStyle='#42ffbb5c';c.fillRect(492,161,40,114)
  let x=511+delta*432/P
  c.fillStyle=tint;c.fillRect(x-5,128,10,147)
  title('−180',46,311,35,ice);title('0°',493,311,35,ice);title('+180',899,311,35,ice)
  title((delta>0?'+':'')+(delta*180/P).toFixed(1)+'°',55,426,93,tint)
  title(mode==='lock'?'透射锁定':ready?'异响峰值':jog<0?'反向点动':jog>0?'正向点动':'相位偏差',558,420,68,tint)
  title('15 : 93    /    RING   B   ·   05',52,532,32,'#87a1ad')
  plate.needsUpdate=true
 }
 return draw
}
function growth(g,f){
 const ivory=new T.MeshStandardMaterial({color:0xd2f4e8,emissive:0x384b4c,roughness:.278,metalness:.27})
 const fibers=at(g,0,0,0)
 // Return intake and a flexible cable carrier leaving the bearing housing.
 let duct=at(f,-.19,7.442,-2.984)
 bevel(duct,slate,0,.856,-.36,1.602,2.308,1.154,.073)
 bevel(duct,black,0,.065,.234,1.464,1.067,.182)
 for(let i=-5;i<=5;i++)box(duct,steel,0,i*.081+.068,.344,1.285,.047,.168).rotation.x=i===0?1.489:.32
 print(duct,'R-07    /    回风',0,.738,.257,1.173,.201,amber,'#122236')
 for(let s of [-1,1]){
  pipe(f,black,[[-.35,7.464,-.578],[-.298+s*.077,7.237,-1.182],[-.217+s*.086,7.338,-1.97],[-.23+s*.109,7.496,-2.712]],.049)
  for(let j=0;j<15;j++){
   let x=j/14
   bevel(f,slate,-.328+.102*x+s*.137,7.244+.236*x*x,-.799-j*.119,.076,.145,.111,.011)
   tube(f,nickel,-.328+.102*x+s*.182,7.244+.236*x*x,-.799-j*.119,.064,.016,.064).rotation.z=P/2
  }
 }
 const bio=new T.MeshPhysicalMaterial({color:0x9bbbae,roughness:.23,metalness:.12,clearcoat:.37,emissive:0x276251})
 const pearl=new T.MeshPhysicalMaterial({color:0xf2d494,roughness:.11,metalness:.17,clearcoat:.6,emissive:0x5f3916})
 const pulsePath=[]
 function strand(path,m,r,end=0.06){
  const curve=new T.CatmullRomCurve3(path)
  const geo=new T.TubeGeometry(curve,path.length*3,r,7)
  const pos=geo.attributes.position,n=geo.attributes.normal
  for(let i=0;i<pos.count;i++){
   const t=geo.attributes.uv.getX(i),u=.76+.21*Math.cos(53*t)+.07*Math.cos(137*t)
   const b=r*(u*(1-t*(1-end))-1)
   pos.setXYZ(i,pos.getX(i)+n.getX(i)*b,pos.getY(i)+n.getY(i)*b,pos.getZ(i)+n.getZ(i)*b)
  }
  geo.computeVertexNormals();fibers.add(new T.Mesh(geo,m));return curve
 }
 for(let j=0;j<13;j++){
  const path=[],base=j*2.41
  for(let k=0;k<38;k++){
   const v=k/37,a=base+v*12.4+.4*Math.sin(v*9+j),r=(.041+(j%5)*.026)*(.78+.22*Math.cos(v*23))
   let x=-.666+.445*S(v,0,.58)+r*Math.sin(a),y=7.422-.058*Math.sin(v*P)+r*Math.cos(a)+v**4*.167,z=-.151-2.669*v
   if(k<4){x+=.193*(4-k)/4;y-=.032}
   if(k>30){y+=(7.575-y)*S(k,30,36);x+=(j-6)*.009}
   path.push(new V(x,y,z))
  }
  const c=strand(path,j%4?ivory:bio,j%3?.014:.033,.662)
  if(j===2)pulsePath.push(c)
  for(let k=0;k<6;k++){
   let t=.073+rand()*.835,a=c.getPoint(t),b=c.getPoint(Math.min(.98,t+.069+.047*rand())),d=a.clone().lerp(b,.43)
   d.y+=.016+rand()*.053;d.x-=rand()*.067
   strand([a,d,b],j%2?bio:ivory,.004+rand()*.006)
   if(k%3===0){
    const r=.009+rand()*.033
    orb(fibers,bio,d.x,d.y,d.z,r,r,r*2.07)
    orb(fibers,pearl,d.x-r*.32,d.y+r*.19,d.z,r*.61,r*.65,r)
   }
  }
 }
 // Fans of rootlets adhere to the shaft collar and the bent slats.
 for(let j=0;j<34;j++){
  const end=j%2
  let a=end?new V(-.212,7.582,-2.41):new V(-.62,7.456,-.333)
  let b=end?new V(-.21+.578*Math.sin(j*17),7.448+.319*Math.cos(j*14),-2.673):new V(-.793*Math.cos((j-17)*.064),7.456+.073*Math.sin(j*3),-.793*Math.sin((j-17)*.064))
  let d=a.clone().lerp(b,.55)
  if(end)d.z+=.09;else d.x-=.093
  strand([a,d,b],ivory,.009+rand()*.018)
 }
 const pulse=glow(g,0xc7ffe8,0,0,0,.283,.283,.62)

 const sheen=lamp(fibers,0x98ffdb,-.718,7.717,-1.577,1,1.88)
 // Tendrils embedded in the comet ice, with the visible root emerging at the hub.
 const root=at(g,0,0,0)
 for(let i=0;i<29;i++){
  const q=[],a=i*2.4
  for(let j=0;j<=25;j++){
   const t=j/25,r=(.062+.59*(1-t))*(.61+.347*Math.cos(i*.9))
   const x=-.33-.69*Math.sin(t*3.64)+r*Math.sin(a+t*6.1)
   const z=.222+.37*Math.cos(t*3.69)+r*Math.cos(a+t*5.12)
   q.push([x,1.209+5.367*t,z])
  }
  pipe(root,i%3?dark:ivory,q,.011+rand()*.021)
 }
 flatten(fibers);flatten(root)
 return (t,locked,angle,scan)=>{
  pulse.visible=locked
  pulse.position.copy(pulsePath[0].getPoint((t*.29)%1))
  pulse.position.x-=.094
  bio.emissiveIntensity=locked?.91+.24*Math.sin(4*t):.13
  root.scale.x=1+.025*Math.sin(3*t)-(locked?.218*Math.exp(-2.04*(scan-2.07)**2):.09*Math.exp(-24*Math.abs(Math.sin(.5*angle))))
  sheen.intensity=locked?1.43+.337*Math.sin(t*4):.037
  ivory.emissiveIntensity=locked?.76+.147*Math.cos(t*4):.118
 }
}


function haze(g){
 // Depth-tested noise cards on the deck. Keep the central sight line clear.
 const cloud=texture(256,256,c=>{
  for(let i=0;i<450;i++){
   let a=rand()*P*2,r=rand()*88,x=128+r*Math.cos(a),y=128+r*Math.sin(a)
   let b=c.createRadialGradient(x,y,0,x,y,24+rand()*16);b.addColorStop(0,'#ceeeff24');b.addColorStop(1,'#81b5d000');c.fillStyle=b;c.fillRect(x-42,y-42,84,84)
  }
 })
 const mist=Array.from({length:22},(_,i)=>{
  const a=new T.Sprite(new T.SpriteMaterial({map:cloud,transparent:true,depthWrite:false,opacity:.146,blending:T.AdditiveBlending}))
  a.scale.set(2.899+rand(),.671+rand()*.29,1);g.add(a);return a
 })
 const icefall=new T.BufferGeometry(),pts=new Float32Array(480*3)
 for(let i=0;i<pts.length;i++)pts[i]=(rand()-.5)*(i%3===1?6.3:5.6)
 icefall.setAttribute('position',new T.BufferAttribute(pts,3))
 let snow=new T.Points(icefall,new T.PointsMaterial({color:0xc3fcff,size:.012,opacity:.54,transparent:true,depthWrite:false}))
 g.add(snow)
 return (t,open)=>{
  snow.position.y=3.18;snow.rotation.y=-.063*t
  mist.forEach((o,i)=>{
   const k=t*.164+i*1.77
   if(i<6){
    let j=(t*.46+i*.182)%1
    o.position.set(2+.26*Math.cos(i+j*5),.16+j*.163,4.17+j*2.191)
    o.material.opacity=open*.29*Math.sin(j*P)
   }else{
    const d=2.49+.943*Math.sin(.572*t+i)
    o.position.set(Math.sin(k)*d,.228+.098*Math.cos(i*5+t),Math.cos(k)*d)
   }
  })
 }
}
export function chamber(s){
 const g=at(s,OX,8,OZ),f=at(g,0,0,0)
 const {wall,leaf,led}=partition(g)
 flatten(wall)
 panels(f);foundation(f);vaultTrim(f)
 const infection=at(g,0,0,0)
 const line={value:-100},lift=platform(g,f),sweep=boom(g,f,line),read=console32(g,f,line.drive),tissue=growth(infection,f),fog=haze(g),colony=bloom(infection,f)
 for(let k of [-1,1]){
  lamp(f,k>0?0x95cbff:0x7fcbea,k*3.263,4.573,1.55,9.4,7.76)
  lamp(f,k>0?0xffaa63:0x449dee,k*2.751,2.368,-3.817,5.27,4.59)
  glow(f,0x87caff,k*2.168,.787,-2.495,2.653,2.317,.249)
 }
 lamp(f,0xffc089,-1.335,8.18,-.724,2.53,3)
 lamp(f,0x96d6ff,-2.082,8.49,.442,1.845,3)
 // The far side of the observation bulkhead carries the insulated supply manifold.
 const jacket=at(f,0,0,4.108,P)
 for(let j=-4;j<=4;j++){
  let b=at(jacket,j*1.213,4.622,0)
  bevel(b,slate,0,1.534,0,1.161,5.918,.211,.047)
  for(let s of [-1,1])tube(b,nickel,.499*s,1.487,.141,.052,5.854,.052)
  for(let i=-1;i<=1;i++){
   const k=at(b,0,i*1.687+1.371,.154)
   bevel(k,black,0,0,0,.829,1.501,.128)
   for(let x of [-.203,0,.203])tube(k,steel,x,0,.057,.184,1.32,.184)
   for(let y of [-.418,.418])bevel(k,pearl,0,y,.123,.899,.113,.104)
  }
 }
 for(let y of [3.376,6.733,8.5]){
  tube(jacket,black,0,y,.392,.134,10.688,.134).rotation.z=P/2
  for(let k=-6;k<=6;k++)tube(jacket,brass,.842*k,y,.392,.17,.049,.17).rotation.z=P/2
 }
 for(let s of [-1,1]){
  let e=at(jacket,4.077*s,1.5,0)
  bevel(e,slate,0,0,0,2.124,3.057,.241)
  for(let j=0;j<12;j++){
   box(e,steel,0,(j-5)*.195,.187,1.75,.133,.129)
   box(e,j%3===0?cold:dark,-.622,(j-5)*.195,.256,.279,.02,.009)
  }
 }
 flatten(f)
 const lamp32=lamp(g,0xffe2ac,-.642,7.991,.241,0,1.919)
 return {g,line,infection,draw(t,open,h,a,mode,jog,hands,u,inspect,scan,renderer,load){
  lamp32.intensity=inspect?1.591:0
  leaf.position.y=open*2.51;led.material.opacity=open*.53
  lift.position.y=Math.max(0,h-8)
  sweep(a,t,scan>0,inspect,scan);if(h>11)read(a,mode,jog,hands,u,t,renderer,load)
  colony(t,mode==='run',scan);tissue(t,mode==='run',a,scan);fog(t,open)
 }}
}


