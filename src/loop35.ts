import * as T from 'three'
import {finish} from './materials'
import {seep} from './seep35'
import {at,bevel,steel,black,amber,ice,pipe,print,lamp,flatten,brass} from './atelier'
import {steel54 as alloy,slate54 as enamel,porcelain54 as ceramic,collar54,track54,servicePanel} from './service54'
import {box,tube,orb,glow,V} from './art'
import {aftermath} from './wreck'
import {reef} from './morphology'
import {garden} from './abyss'
import {filament} from './mycelium34'
const P=Math.PI,fire='#ff6730',aqua='#58f6ff',orange=0xb64c1d
import {support56} from './fittings56'
export function lifeSupport(lab,kit){
 const root=at(lab,0,8,0),f=at(root,0,0,0),rotors=[],webs=[]
 const debris=aftermath(root,true),deck=finish(0x708495,'deck'),drip=seep(root)
 const local=p=>p.clone().sub(eye).add(kit.home.position)
 const sound={spark:p=>kit.sound.spark(local(p)),leak:(p,v)=>kit.sound.leak(local(p),v)}
 const base=at(f,0,0,0)
 function slab(x,z,w,d,h){
  box(base,black,x,-.155,z,w,.227,d)
  box(base,black,x,h+.111,z,w,.22,d)
  const n=Math.ceil(w/1.26),m=Math.ceil(d/1.26)
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   const u=x+w*((i+.5)/n-.5),v=z+d*((j+.5)/m-.5)
   box(base,(i+j)%6?deck:steel,u,-.035,v,w/n-.016,.07,d/m-.017)
   for(let k of [-1,1])box(base,black,u+k*w/n*.409,.001,v+d/m*.36,.041,.003,.104)
   if(i%2===0&&j%2===0)box(base,enamel,u,h-.038,v,2*w/n-.05,.078,2*d/m-.04)
  }
 }
 function wall(x,z,L,h,r=0){
  const a=at(base,x,0,z,r)
  box(a,black,0,h/2,-.143,L,h,.29)
  const n=Math.ceil(L/2.51),w=L/n
  for(let j=0;j<n;j++){
   const u=w*(j+.5)-L/2
   bevel(a,enamel,u,h/2,.023,w-.024,h-.14,.156,.043)
   box(a,alloy,u,1.618,.118,w-.1,2.72,.086)
   box(a,black,u,1.29,.171,w,.314,.073)
   box(a,j%4===3?amber:aqua,u,1.46,.236,w-.033,.038,.017)
   box(a,orange,u,1.35,.214,w,.063,.011)
   if(h>4&&(j%3===1||L<5.1))servicePanel(a,u,2.374,.177,j)
   for(let k=0;k<7;k++)box(a,black,u+(k-3)*.106,.558,.164,.056,.227,.032).rotation.z=-.35
   const rib=at(a,u-w/2+.106,0,.247)
   bevel(rib,steel,0,1.79,0,.23,3.58,.253)
   bevel(rib,black,0,1.692,.135,.181,2.417,.052)
   box(rib,j%3?ice:fire,0,1.982,.165,.042,1.246,.017)
   bevel(rib,alloy,0,3.691,.336,.219,1.178,.207).rotation.x=.75
   bevel(rib,black,0,.29,.109,.28,.718,.393).rotation.x=-.39
   box(a,j%2?amber:ice,u,.194,.226,w*.55,.035,.054)
   if(h>5){
    box(a,black,u,5.83,.139,w-.177,3.31,.16)
    for(let k=0;k<6;k++)box(a,steel,u,5.27+.196*k,.26,w-.35,.107,.174).rotation.x=.53
    box(a,ice,u,7.21,.224,w-.36,.054,.041)
   }
  }
  for(const y of [3.15,3.43])tube(a,y>3.2?steel:black,0,y,.292,.251,L,.251).rotation.z=P/2
 }
 slab(44.25,-8.7,4.1,3.36,3.25)
 for(const k of [-1,1])wall(44.35,-8.7+1.68*k,4.3,3.25,k>0?P:0)
 slab(58.8,-23.7,25,15,8.52)
 for(const k of [-1,1]){
  const x=58.8+10*k
  slab(x,-11.2,5,10,4.43)
  wall(x+2.5*k,-13.7,5,4.43,-k*P/2)
  wall(x-2.5*k,-11.2,10,4.43,k*P/2)
  wall(x,-6.2,5,4.43,P)
  wall(x+k*2.5,-23.7,15,8.52,-k*P/2)
  box(base,black,x,6.47,-16.2,5,4.12,.34)
  for(let j=0;j<6;j++){
   const v=-7.29-j*1.592
   box(base,alloy,x,4.064,v,4.56,.17,.404)
   box(base,j%3?ice:fire,x,3.968,v,2.77,.043,.211)
   for(let s of [-1,1])box(base,amber,x+1.41*s,.005,v,.027,.007,1.49)
  }
  const r=at(base,x,0,-16.21,k>0?P:0)
  print(r,k>0?'B-09    /    空气处理    →    主舰桥':'P-02    /    水循环大厅',0,4.9,.23,4.65,.674,ice,'#072133')
  if(k===1)for(let s of [-1,1])wall(76.67,-8.7+2.5*s,10.74,4.43,s>0?P:0)
 }
 for(let s of [-1,1])wall(46.3,-8.7+s*2.076,.858,4.43,P/2)
 wall(58.8,-31.2,25,8.52);wall(58.8,-16.2,15,8.52,P)
 slab(76.67,-8.7,10.74,5,4.43)
 for(let x of [48.8,68.8]){
  track54(base,x,-11.414,0,9.321,.018,1.531)
  for(let z of [-10.881,-15.803])collar54(base,x,z,0,4.593,3.918,z<-13?'P-02    /    WATER':'B-09    /    AIR')
 }
 for(let x of [71.78,75.907,80.746])collar54(base,x,-8.7,P/2,4.721,4.08,x<76?'B-09    /    AIR':'05   /   BRIDGE')
 track54(base,76.35,-8.7,P/2,10.18,.021)
 track54(base,44.313,-8.7,P/2,3.79,.019,1.12)
 for(let s of [-1,1]){
  const run=at(base,58.8,0,-23.7+s*6.56,s<0?0:P)
  box(run,black,0,4.31,0,25,.32,1.91)
  box(run,orange,0,4.29,.961,25,.117,.054)
  for(let j=0;j<17;j++){
   bevel(run,steel,(j-8)*1.515,4.966,.841,.103,1.12,.122)
   bevel(run,black,(j-8)*1.515,3.87,.329,.148,1.488,.149).rotation.x=.866
   if(j%3===1)box(run,aqua,(j-8)*1.515,4.11,.63,1.28,.084,.096)
  }
  for(let j=0;j<3;j++)tube(run,j===2?brass:steel,0,4.68+.44*j,.843,.068,24.78,.068).rotation.z=P/2
  print(run,s<0?'02     /     水 循 环     ·     WATER RECLAMATION':'B-09    ←    舰桥      /      样本转运    →   C08',0,2.484,-.32,8.4,.873,ice,'#102337')
 }
 for(let i=-2;i<=2;i++){
  const b=at(base,58.8+i*5,0,-23.7)
  box(b,alloy,0,7.92,0,.58,.94,14.98)
  for(let s of [-1,1]){
   bevel(b,black,0,7.355,s*4.6,.674,.335,4.28)
   box(b,ice,0,7.169,s*4.6,.47,.07,3.948)
   tube(b,steel,0,7.872,s*2.14,.446,5,.446).rotation.z=P/2
   box(b,amber,0,.006,s*5.62,4.83,.008,.03)
  }
 }
 const pool=new T.MeshPhysicalMaterial({color:0x087897,emissive:0x04475c,clearcoat:1,metalness:.24,roughness:.178,transparent:true,opacity:.51,depthWrite:false})
 bevel(base,black,58.8,.283,-23.7,10.45,.55,4.1,.13)
 for(let k of [-1,1]){
  const a=at(base,58.8+2.64*k,0,-23.7),col=k<0?aqua:fire
  tube(a,pool,0,3.978,0,3.34,5.62,3.34)
  tube(a,black,0,4,0,1.156,6.92,1.156)
  for(let j=0;j<25;j++)tube(a,j%3?steel:col,0,1.921+.159*j,0,1.6,.076,1.6)
  for(let i=0;i<10;i++){
   const p=at(a,0,0,0,P*i/5)
   bevel(p,alloy,0,3.97,1.69,.176,5.682,.159)
   box(p,col,0,4,1.783,.036,4.68,.019)
   for(let y of [1.18,6.36])bevel(p,steel,0,y,1.765,.395,.62,.161)
  }
  for(let j=0;j<6;j++)for(let y of [1.1,6.86]){
   const d=3.71+.18*Math.cos(j*1.7)
   tube(a,[steel,alloy,black,orange,black,steel][j],0,y+(y<3?1:-1)*(.15*j-.417),0,d,.171,d)
  }
  for(let s of [-1,1]){
   const p=at(a,0,0,0,s>0?0:P)
   pipe(p,steel,[[0,6.7,0],[0,7.32,0],[0,7.62,1.25],[0,7.72,4.61],[0,7.17,5.77],[0,4.61,6.82]],.236)
   bevel(p,black,0,2.298,1.845,2.401,.858,.167)
   print(p,k<0?'01  /  在线     91.4 %':'02  /  泵离线     0.0 %',0,2.31,1.945,2.137,.461,col,'#101823')
  }
  lamp(a,k<0?0x26bdff:0xff4318,0,3.34,0,26,6)
  const bubbles=at(root,a.position.x,0,-23.7)
  for(let j=0;j<99;j++){
   const r=1.16+.28*Math.sin(j*173),d=.03+.033*Math.cos(j)**2
   orb(bubbles,j%5?pool:ice,r*Math.sin(j*2.4),1.8+j%13*.259,r*Math.cos(j*2.4),d,d*1.43,d)
  }
  flatten(bubbles);rotors.push([bubbles,k<0?.38:.041])
 }

 for(let j=0;j<3;j++){
  const p=at(base,72.67+j*3.41,0,-6.589,P)
  tube(p,black,0,2.18,.018,2.673,.443,2.673).rotation.x=P/2
  const rotor=at(root,p.position.x,2.18,-6.874,P)
  for(let i=0;i<11;i++){
   const k=at(rotor,0,0,0);k.rotation.z=i*P*2/11
   bevel(k,steel,.144,.681,0,.39,1.016,.082).rotation.y=.5
  }
  tube(rotor,black,0,0,.014,.811,.268,.811).rotation.x=P/2
  flatten(rotor);rotors.push([rotor,j===2?0:1.54,true])
  for(let i=0;i<3;i++)p.add(Object.assign(new T.Mesh(new T.TorusGeometry(1.265+i*.06,.034,7,48),i===1?brass:steel),{name:'Filter'}))
  p.children.slice(-3).forEach(o=>o.position.set(0,2.18,.427))
  for(let i=-8;i<=8;i++)box(p,black,.143*i,2.18,.459,.029,2*Math.sqrt(1.56-(.143*i)**2),.036)
  print(p,['01   /   回风','02   /   负压隔离','03   /   滤芯堵塞'][j],0,.579,.284,2.14,.352,j?fire:ice,'#10202a')
  box(base,ice,p.position.x,4.06,-8.7,2.72,.064,.271)
 }
 const fil=at(root,79.46,2.11,-7.132,P)
 for(let j=0;j<13;j++){
  const a=P*2*j/13
  webs.push(filament(fil,Array.from({length:11},(_,i)=>[Math.sin(a)*i*.134+.114*Math.cos(i+j),Math.cos(a)*i*.134,.12+.094*Math.sin(i+j)]),.028+j%3*.016,'case',23+j))
 }
 for(const [x,z,r] of [[79.32,-7.18,P],[62,-30.6,0],[47.03,-14,P/2]]){
  const c=at(base,x,0,z,r),m=at(c,0,1.29,0)
  m.scale.set(1.55,1.32,.45);reef(m,1.252)
  for(let i=0;i<8;i++)garden(c,Math.sin(i*4)*1.36,1.224+.692*Math.cos(i),.325,.154+.05*(i%3),true)
 }
 for(const [x,z,r] of [[48.8,-9,0],[48.8,-15,0],[53,-18.7,-P/2],[58,-28.7,-P/2],[68.8,-18.7,P],[68.8,-11.7,P],[72,-8.7,-P/2],[77,-8.7,-P/2]]){
  const v=at(base,x,.014,z,r)
  for(let k of [-1,1])for(let j=0;j<2;j++)box(v,ice,k*.169,0,j*.228,.413,.006,.065).rotation.y=-k*.599
 }
 for(let k=0;k<3;k++){
  const x=52.7+6*k
  for(let z of [-27.63,-19.77]){
   box(base,black,x,.006,z,5.87,.01,.336)
   for(let j=0;j<43;j++)box(base,alloy,x+(j-21)*.132,.013,z,.064,.013,.327)
  }
 }
 for(const [x,z,s] of [[48.8,-12,0],[68.8,-14,0],[76.54,-8.7,-P/2]]){
  const a=at(base,x,0,z,s)
  for(let k of [-1,1])for(let j=0;j<4;j++){
   pipe(a,j===1?brass:steel,[[k*(1.26+j*.196),3.85,-2.17],[k*(1.26+j*.196),3.85,2.17]],.073)
   for(let y of [-1,1])tube(a,black,k*(1.26+j*.196),3.85,y,.192,.182,.192).rotation.x=P/2
  }
 }
 print(base,'←     P-02    /    水循环系统',50.96,2.157,-8.7,3.53,.639,amber,'#102539',-P/2)
 print(base,'←     B-09    /    主舰桥',68.8,2.28,-6.55,3.633,.572,ice,'#112639',P)
 for(const [x,z,y] of [[48,-10,3.3],[68.83,-12,3.37],[75,-8.7,3.51],[50,-23.7,5.9],[65,-27,5.1],[60,-19.6,6.06]])lamp(base,0x8de3ff,x,y,z,22,8)
 const frame=at(base,82.04,0,-8.7,-P/2),leaves=[]
 for(let s of [-1,1]){
  bevel(frame,alloy,s*2.079,2.18,0,1.055,4.462,.384)
  bevel(frame,ceramic,s*1.613,1.682,.176,.322,3.514,.338)
  const a=at(root,82.012,0,-8.7,-P/2)
  bevel(a,black,.774*s,1.541,0,1.555,3.154,.226)
  for(let k of [-1,1]){
   const leaf=at(a,0,0,0,k<0?P:0),d=k*s
   bevel(leaf,enamel,.794*d,1.519,.096,1.322,2.944,.137)
   for(let j=0;j<11;j++)bevel(leaf,j%2?alloy:orange,.176*d,.222+j*.262,.177,.284,.142,.035).rotation.z=-.48
   print(leaf,s<0?'B - 09':'隔 离',.843*d,1.619,.193,.944,.576,ice,'#0b1927')
   for(let i=0;i<4;i++)box(leaf,black,.843*d,.596+.104*i,.17,.866,.046,.04)
  }
  flatten(a);leaves.push(a)
 }
 bevel(frame,enamel,0,3.76,0,3.387,1.37,.43)
 print(frame,'舰桥    /    独立供气     + 35 Pa',0,3.484,.228,3.131,.342,ice,'#092333')
 const lamps=box(frame,fire,0,3.104,.224,2.37,.064,.057)
 lamps.material=lamps.material.clone();lamps.userData.keep=true
 support56(base)
 flatten(base)
 const eye=new V()
 return {root,f,draw(t,cam,gap,visible){
  root.visible=visible
  if(!visible)return
  lamps.material.color.setHex(gap>.9?0x43ffcd:0xff4721)
  leaves.forEach((a,i)=>a.position.z=-8.7+(i?1:-1)*1.6*gap)
  for(let [o,v,fan] of rotors)if(fan)o.rotation.z=t*v;else{o.rotation.y=t*v;o.position.y=Math.sin(t*v)*.295}
  for(const w of webs)w(1,t)
  drip(t);debris.draw(eye.copy(cam.position).sub(root.position),t,1,sound)
 }}
}
