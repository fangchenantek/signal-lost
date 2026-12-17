
import * as T from 'three'
import {V,box,tube,glow,texture} from './art'
import {finish} from './materials'
import {at,bevel,face,print,pipe,flatten,ao,steel,black,ice,amber,brass,lamp} from './atelier'
import {ship} from './skiff38'
import {strut} from './skiff35'
const P=Math.PI
const trim=finish(0xde541e,'paint'),metal=finish(0x384658),rubber=finish(0x131b29),floor=finish(0x475c70,'deck')
const white='#f0fffd'
function recorder(g){
 const panel=at(g,-2.86,1.374,7.309,P-.24)
 bevel(panel,metal,0,0,0,1.971,1.313,.163,.072)
 bevel(panel,rubber,0,0,.051,1.892,1.227,.099,.042)
 for(let s of [-1,1]){
  bevel(panel,steel,.617*s,-.859,0,.129,1.023,.114)
  box(panel,ice,.897*s,.278,.103,.012,.394,.01)
 }
 const screen=texture(1280,800,(c,w,h)=>{
  c.fillStyle='#06141f';c.fillRect(0,0,w,h)
  const text=(x,y,t,n,col='#dcf2ff')=>{c.font='bold '+n+'px "Microsoft YaHei"';c.fillStyle=col;c.fillText(t,x,y)}
  text(48,78,'S-02    /    流浪号',46)
  text(841,75,'独立供电    ●   在线',34,'#78fdda')
  const line=(x,y,w,h,c1)=>{c.fillStyle=c1;c.fillRect(x,y,w,h)}
  line(48,116,1184,2,'#548293')
  for(const [i,n] of ['07    休眠单元','应急转运井','S-02    自动装载'].entries()){
   const x=52+i*425
   line(x,156,318,151,'#112e42')
   text(x+37,277,n,32,'#a7e6fa')
   for(let j=0;j<8;j++)line(x+56+j*27,183,17,39,j===7?'#ffb970':'#37bfc7')
   if(i<2)text(x+333,247,'→',60,'#ffbc6a')
  }
  for(const [i,[a,b,d]] of [
   ['03:19','独立电池接入   /   应急复温启动','佳佳'],
   ['03:22','07 号床自动撤离测试通过','佳佳'],
   ['03:33','救生舱 01 登舱完成','9 人'],
   ['当前','已自主离床   /   切换手动驾驶','老方']
  ].entries()){
   const y=389+i*88
   text(52,y,a,37,'#79cfe9');text(259,y,b,37);text(1041,y,d,38,i<2?'#ffc274':'#90e8d3')
   line(48,y+26,1184,2,'#1a3a48')
  }
  text(52,757,'自动触发    /    休眠区失压   ·   舰体解体风险   ·   一级弃舰令',32,'#92adbf')
 })
 face(panel,new T.MeshBasicMaterial({map:screen}),0,0,.108,1.741,1.088)
}
export function hangar(lower){
 const g=at(lower,0,0,0),p=at(g,0,0,0),craft=ship(g)
 const doors=[]
 for(const s of [-1,1]){
  const leaf=at(g,.461*s,1.338,3.594)
  bevel(leaf,steel,0,0,0,.925,2.612,.122)
  bevel(leaf,black,0,.021,-.053,.793,2.273,.071)
  for(let j=-3;j<=3;j++)bevel(leaf,metal,0,.306*j,-.097,.736,.284,.024)
  box(leaf,ice,-s*.389,.064,-.108,.017,.71,.016)
  box(leaf,amber,-s*.389,.48,-.108,.017,.054,.016)
  print(leaf,s===1?'S-02':'转运坞',0,.206,-.125,.623,.154,white,'',P)
  flatten(leaf);doors.push([s,leaf])
  bevel(p,black,s*.997,1.321,3.718,.212,2.681,.851,.048)
  box(p,ice,s*.89,1.22,3.44,.018,1.94,.031)
  box(p,metal,s*3.791,2.664,4.106,5.764,5.361,.227)
  box(p,rubber,s*6.576,2.557,10.07,.212,5.15,12.128)
  for(let j=0;j<9;j++){
   const z=4.81+j*1.315
   const rib=at(p,6.408*s,0,z,-s*P/2)
   bevel(rib,metal,0,2.41,0,1.284,4.84,.165,.054)
   bevel(rib,black,0,2.54,.08,1.014,2.83,.141)
   for(let k=0;k<9;k++){
    const y=1.142+.313*k
    bevel(rib,k===2||k===6?steel:black,0,y,.18,.866,.261,.081)
    box(rib,k===6?ice:metal,0,y,.231,.65,.03,.01)
   }
   bevel(rib,steel,.584,2.442,.111,.148,4.97,.241,.034)
   bevel(rib,metal,.588,4.532,.538,.249,1.4,.331).rotation.x=-.81
   box(rib,white,.589,2.351,.257,.032,1.761,.017)
   box(rib,trim,.584,.764,.257,.104,.273,.035)
   for(let y of [.29,.54,4.112,4.313])tube(rib,y===.54?brass:steel,0,y,.269,.122,1.303,.122).rotation.z=P/2
  }
  for(let j=0;j<7;j++){
   const x=s*(j+.5)*.907
   bevel(p,metal,x,2.5,16,.888,5,.244)
   box(p,steel,x,2.48,15.842,.746,3.67,.062)
   for(let k=0;k<2;k++)box(p,ice,x+.277*(2*k-1),2.524,15.79,.021,3.1,.021)
   for(let k=0;k<4;k++)bevel(p,k%2?black:metal,x,.467+k*1.286,15.66,.909,.131,.308)
  }
  for(const x of [1.74,4.41]){
   for(let j=0;j<6;j++){
    const z=5.11+j*1.92
    bevel(p,steel,x*s,4.96,z,.473,.263,1.832)
    box(p,white,x*s,4.822,z,.314,.053,1.649)
    glow(p,0x91d7ff,x*s,4.758,z,1,1.47,.38)
   }
  }
  // Independent bed lift and recessed lock tracks.
  for(let j=0;j<2;j++){
   const x=s*(.397+.159*j)
   box(p,rubber,x,.003,6.231,.136,.018,4.574)
   box(p,steel,x,.018,6.231,.076,.017,4.574)
  }
  for(let j=0;j<21;j++)box(p,j%4?steel:amber,s*.474,.019,4.116+.214*j,.092,.021,.04)
  for(const z of [8.627,13.72]){
   box(p,black,2.9*s,.007,z,5.782,.012,.153)
   for(let i=0;i<24;i++)box(p,trim,s*(.14+.24*i),.016,z,.111,.009,.15).rotation.y=.46
  }
  for(let j=0;j<5;j++){
   const z=5+j*2.32
   box(p,ice,5.66*s,.016,z,.058,.013,2.151)
   lamp(p,j===1?0xffac6a:0x9adeff,s*3.68,4.064,z,12,7.9)
  }
 }
 box(p,black,0,4.046,4.076,2.266,2.83,.196)
 bevel(p,black,0,2.728,3.694,2.1,.284,.874)
 box(p,white,0,2.571,3.741,1.816,.031,.118)
 print(p,'03   /   私人舱',0,2.796,4.241,1.59,.21,white)
 box(p,floor,0,-.078,9.848,13.245,.142,12.37)
 box(p,black,0,5.216,10,13.254,.211,12.4)
 for(let i=-5;i<=5;i++)for(let j=0;j<10;j++){
  const x=i*1.173,z=4.55+1.19*j
  bevel(p,floor,x,-.048,z,1.163,.089,1.174,.011)
  for(const a of [-1,1])box(p,black,x+a*.473,.001,z-.524,.108,.008,.038)
  if(i===0)box(p,amber,x,.006,z,.139,.01,.024)
 }
 for(let j=0;j<9;j++){
  const z=4.682+j*1.318
  bevel(p,metal,0,5.025,z,12.886,.181,.316)
  for(let s of [-1,1])tube(p,steel,.282*s,4.864,z,.122,1.334,.122).rotation.x=P/2
 }
 print(p,'0 2',0,3.47,15.271,2.812,1.41,white,'',P)
 print(p,'ENGINEERING    /    SERVICE  BAY',0,2.56,15.236,3.562,.296,ice,'',P)

 print(p,'07    /    转运平台',0,.036,6.127,.691,.109,white).rotation.set(-P/2,P,0,'YXZ')
 bevel(p,black,0,.107,8.269,1.214,.191,.392)
 for(let s of [-1,1])bevel(p,trim,.43*s,.2,8.249,.281,.098,.261)
 recorder(p)
 const stair=at(g,0,0,0)
 // Stair and motorized canopy access.
 for(let i=0;i<6;i++){
  const z=8.036+i*.264,y=.079+i*.224
  bevel(stair,metal,1.34,y,z,1.031,.153,.295)
  box(stair,i===5?amber:steel,1.34,y+.081,z-.105,.94,.017,.044)
 }
 for(let s of [-1,1]){
  strut(stair,steel,[1.34+s*.38,.064,7.97],[1.34+s*.38,1.18,9.47],.114)
  strut(stair,metal,[1.34+s*.38,1.18,9.47],[1.34+s*.38,1.18,10.081],.094)
  for(let i=0;i<5;i++)bevel(stair,steel,1.34+s*.494,.077+i*.224,8.036+i*.264,.061,.121,.184)
 }
 bevel(stair,metal,1.34,1.184,9.81,1.028,.128,.689)
 for(let i=0;i<7;i++)bevel(stair,black,1.34,1.257,9.56+.082*i,.958,.021,.03,.007)

 flatten(stair)
 // Service arm, jaw and routed cables.
 const arm=at(p,-3.92,0,12.974)
 tube(arm,black,0,.246,0,.847,.492,.847)
 for(let i=0;i<7;i++)tube(arm,i===3?trim:steel,0,.32+i*.056,0,.821,.032,.821)
 for(const [a,b] of [[[0,.58,0],[-.37,2.86,0]],[[-.37,2.86,0],[1.2,3.14,-.894]]]){
  strut(arm,trim,a,b,.35);strut(arm,black,a,b.map((v,i)=>v+(i===2?.19:0)),.12)
  tube(arm,metal,...b,.491,.49,.491).rotation.x=P/2
 }
 pipe(arm,black,[[0,.36,-.25],[-.68,2.94,-.23],[.043,3.363,-.399],[1.25,3.315,-.902]],.05)
 strut(arm,steel,[1.2,3.14,-.894],[1.2,2.32,-1.31],.183)
 ao(p,0,0,11.2,10.6,5.634);ao(p,0,.001,11.2,6.48,4.28)
 lamp(p,0xcdefff,0,3.56,8.491,17,7)
 lamp(p,0xffa467,2.1,1.97,11.11,.69,2.37)
 flatten(p)
 const preview=transferPreview(g)
 return (t,aperture,fold,v,renderer=null,archive=false,voice=0)=>{
  stair.scale.y=v<0?.585:1-.415*T.MathUtils.smoothstep(v,6.46,7.19)*(1-T.MathUtils.smoothstep(v,10.22,11.58))
  preview(archive?v:99)
  for(let [s,d] of doors)d.position.x=s*(.461+.933*aperture)
  craft(t,fold,archive?99:v,renderer,voice)
 }
}

// A replay of the independent interlock test, projected over the real transfer rails.
function transferPreview(g){
 const bed=at(g,0,0,0),frame=at(g,0,0,0)
 const cyan=new T.MeshBasicMaterial({color:0x6cffee,transparent:true,opacity:.81,depthWrite:false,blending:T.AdditiveBlending})
 const haze=new T.MeshBasicMaterial({color:0x1bc9ee,transparent:true,opacity:.19,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide})
 const rails=at(frame,0,0,0)
 for(const s of [-1,1]){
  box(rails,cyan,s*.41,.047,7.12,.019,.015,4.576)
  for(let j=0;j<22;j++)box(rails,haze,.414*s,.123+j*.05,8.12,.037,.021,2.412)
  for(let j=0;j<6;j++)box(bed,cyan,.491*s,.032,(j-2.5)*.32,.04,.058,.244)
  box(bed,cyan,.47*s,.158,0,.017,.019,2.04)
  box(bed,cyan,.48*s,-.067,0,.021,.011,2.04)
 }
 for(let j=-8;j<=8;j++){
  const line=Array.from({length:17},(_,i)=>[.478*Math.cos(i*P/16),.152+.418*Math.sin(i*P/16),j*.128])
  pipe(bed,j%4===0?cyan:haze,line,j%4===0?.012:.005)
 }
 bevel(bed,haze,0,.036,0,.971,.241,2.082,.093)
 for(let y of [.156,.574])box(bed,cyan,0,y,0,.017,.019,2.05)
 print(bed,'07',.501,.051,0,.36,.211,ice,'#113449',P/2)
 print(frame,'03:22     /     07   自动装载模拟',-.283,2.602,8.757,2.387,.266,ice,'#091e2b',P-.53)
 flatten(bed);flatten(rails)
 return v=>{
  bed.visible=frame.visible=v>=6.75&&v<10.38
  if(!bed.visible)return
  const S=T.MathUtils.smoothstep,f=S(v,8.05,9.49),load=S(v,9.25,10.31)
  bed.position.set(-.65*f,.196+S(v,7.31,8.69)*1.202,5.811+2.344*S(v,6.75,8.574)+2.951*load)
  bed.rotation.y=f*P/2
  cyan.opacity=.84*(1-.42*load)
  rails.scale.y=.09+S(v,7.31,8.69)
 }
}
