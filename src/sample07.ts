import {ceramic,alloy} from './optics322'
import {returnAir} from './circuit322'
import * as T from 'three'
import {at,bevel,brass,steel,cream,dark,ice,amber,black,pipe,lamp,ao,print,face,led,flatten} from './atelier'
import {box,tube,orb,texture,glow,V} from './art'
const P=Math.PI,blue='#7ae7ff',gold='#ffae63',white='#d6f3ff'
const chrome=new T.MeshStandardMaterial({color:0xc9d9df,metalness:.87,roughness:.245})
const clear=new T.MeshPhysicalMaterial({color:0xa8ebff,metalness:.12,transparent:true,opacity:.225,roughness:.129,clearcoat:1,depthWrite:false})
const fluid=[0x0e8594,0xaa430c,0x4e69ab,0x489872].map(color=>new T.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.18,roughness:.17}))
function vessel(g,m,x,y,z,points){
 return box(g,m,x,y,z,1,1,1,new T.LatheGeometry(points.map(([x,y])=>new T.Vector2(x,y)),36))
}
import {microscope,analyzer} from './instruments33'
export {microscope}
export function bottle(g,x,z,i,floating=false){
 const a=at(g,x,1.028,z,.3*Math.sin(i))
 let t=i%3===0,r=t?.084:.052,h=t?.244:.181+i%4*.029,d=t?.025:.034
 vessel(a,clear,0,0,0,[[0,0],[r,.005],[r,t?.046:h*.68],[d,h*.81],[d,h],[d+.004,h+.011],[d-.005,h+.011],[d-.005,h*.72]])
 vessel(a,fluid[i%4],0,.004,0,[[0,0],[r-.005,.003],[r-.005,.04],[t?.047:r-.005,h*.47],[0,h*.47]])
 for(let j=0;j<5;j++)box(a,white,-.01,h*(.24+j*.07),r+.001,j%2?.014:.028,.0014,.002)
 if(!t){
  tube(a,i%2?steel:brass,0,h+.012,0,.081,.049,.081)
  for(let j=0;j<4;j++)tube(a,black,0,h-.007+j*.009,0,.083,.002,.083)
  bevel(a,ceramic,0,.087,r,.074,.056,.006,.002)
  print(a,'07 · '+(i+1),0,.087,r+.004,.068,.024,'#102636')
 }else tube(a,chrome,0,h,0,.063,.007,.063)
 if(!floating)ao(a,0,-.001,0,r*3.74,r*3.74)
}
export function vials(g,x){
 const a=at(g,x,1.033,.274)
 for(let y of [.008,.078])bevel(a,alloy,0,y,0,.379,.013,.134,.004)
 for(let k of [-1,1])box(a,chrome,.177*k,.068,0,.009,.128,.123)
 for(let i=0;i<7;i++)for(let j of [-1,1]){
  const b=at(a,(i-3)*.049,0,.031*j)
  tube(b,clear,0,.103,0,.038,.164,.038)
  tube(b,fluid[(i+j+5)%4],0,.06,0,.033,.071+.022*Math.sin(i),.033)
  tube(b,ceramic,0,.121,0,.0385,.048,.0385)
  tube(b,j>0?steel:brass,0,.189,0,.042,.021,.042)
  box(b,black,0,.118,.019,.011,.021,.002)
 }
}
function server(p,z){
 const g=at(p,-2.55,0,z,P/2)
 bevel(g,black,0,1.318,0,1.03,2.552,.706,.043)
 for(let k of [-1,1]){
  bevel(g,steel,.454*k,1.363,.36,.071,2.43,.072,.012)
  for(let i=0;i<24;i++)box(g,dark,.451*k,.201+i*.097,.398,.026,.04,.008)
 }
 for(let i=0;i<13;i++){
  const y=.259+i*.131
  bevel(g,i%4?steel:black,0,y,.361,.803,.116,.079,.009)
  for(let j=0;j<6;j++){
   const x=(j-2.5)*.116
   box(g,dark,x,y,.402,.104,.082,.012)
   box(g,steel,x,y-.019,.414,.084,.016,.012)
   box(g,(i*5+j*11)%7===0?amber:ice,x-.034,y+.019,.412,.013,.009,.009)
  }
  for(let k of [-1,1])box(g,chrome,k*.378,y,.419,.013,.071,.052)
 }
 for(let j=0;j<12;j++){
  let x=(j-5.5)*.064
  for(let y of [1.977,2.196]){box(g,black,x,y,.409,.059,.063,.057);box(g,ice,x,y+.031,.435,.021,.007,.009)}
  pipe(g,j%3===0?brass:fluid[0],[[x,1.976,.442],[x,1.897,.537],[x+.075*Math.sin(j*1.2),2.086,.633],[x,2.197,.44]],.009)
 }
 print(g,'RACK 04    /    CRYO    ·    NAS',0,2.407,.376,.781,.103,ice,'#102837')
 for(let k of [-1,1])box(g,ice,k*.482,1.425,.413,.006,1.298,.005)
}


// Tissue section and telemetry share the coordinate system used on the two bench monitors.
function display(kind,step=0){
 return texture(1200,600,(c,w,h)=>{
  const text=(s,x,y,n=26,col=blue)=>{c.font='600 '+n+'px Consolas,Microsoft YaHei';c.fillStyle=col;c.fillText(s,x,y)}
  c.fillStyle='#03121f';c.fillRect(0,0,w,h)
  c.fillStyle='#0e3048';c.fillRect(0,0,w,65)
  text(['NE   /   CRYOGENICS    +    热历史','E9    /    显微层析       × 480','NE   /   COLD CHAIN    +    回气监测','样本档案   /   07       夏天明','控制台   /   事件重建'][kind],27,45,31,white)
  text('04  ·  07',1009,44,32,gold)
  c.strokeStyle='#163244'
  for(let j=0;j<30;j++){c.strokeRect(j*40,78,40,511);c.strokeRect(0,78+j*30,w,30)}
  if(kind===1||kind===3){
   c.save();c.translate(468,330)
   const v=c.createRadialGradient(0,0,0,0,0,397);v.addColorStop(0,'#42888d');v.addColorStop(.66,'#0c475d');v.addColorStop(1,'#021524')
   c.fillStyle=v;c.fillRect(-456,-246,885,491)
   for(let j=0;j<1430;j++){
    c.fillStyle=j%3?'#98ffed39':'#d6ffff60';c.beginPath();c.arc(Math.sin(853.8*j)*437,Math.cos(199*j)*232,.51+j%11*.28,0,2*P);c.fill()
   }
   c.strokeStyle='#9cffff';c.lineWidth=2;c.setLineDash([3,9])
   for(let r of [152,204,217]){c.beginPath();c.arc(0,0,r,0,2*P);c.stroke()}
   c.setLineDash([])
   for(let i=36;i>=0;i--){
    let a=i*.102-1.23
    c.save();c.translate(154*Math.sin(a),133*Math.cos(a));c.rotate(-a)
    const r=9+32*(1-i/39)**.64
    c.strokeStyle='#92eeeac9';c.fillStyle='#193d50';c.beginPath();c.ellipse(0,0,21,r,0,0,P*2);c.fill();c.stroke()
    for(let k of [-1,1]){
     c.beginPath();c.moveTo(1,k*r);c.quadraticCurveTo(18,k*r*1.5,19,k*r*1.81);c.stroke()
    }
    c.fillStyle='#ffd396';c.beginPath();c.ellipse(0,0,13,r*.3,0,0,2*P);c.fill()
    c.restore()
   }
   c.restore()
   text('07-A',938,169,58);text('冰下包体',939,226,39,white)
   text('03:16:41',938,299,38,gold);text('LENGTH',939,389);text('6.3 mm',939,438,41,white)
   text('100 µm   ━━━━━',47,536,24)
  }else if(kind===0){
   text('03:17:06    /    辅助供电中断',63,164,39,gold)
   text('− 86.0 °C',65,259,58,white);text('→     + 4.1 °C',638,259,58,gold)
   for(let j=0;j<3;j++){
    c.lineWidth=4;c.strokeStyle=[blue,gold,'#5df5bd'][j];c.beginPath()
    for(let x=0;x<1090;x++)c.lineTo(x+59,443+48*j-133*T.MathUtils.smoothstep(x,373+j*29,684+j*41)+5*Math.sin(x*.073+j)+3*Math.sin(1.64*x))
    c.stroke()
   }
   c.fillStyle='#ef874a33';c.fillRect(439,284,319,282)
  }else if(kind===2&&step===0){
   text('回气管线    /    远端数据离线',54,151,42,white)
   for(let j=0;j<3;j++){
    const x=217+375*j
    c.lineWidth=22;c.strokeStyle='#163850';c.beginPath();c.arc(x,342,118,.75*P,2.25*P);c.stroke()
    c.strokeStyle=[blue,'#53ffce',gold][j];c.beginPath();c.arc(x,342,118,.75*P,[2.11,1.715,1.055][j]*P);c.stroke()
    text(['0.82','0.63','0.17'][j],x-73,368,63,white)
    text(['V1 / MPa','V2 / MPa','V3 / MPa'][j],x-76,534,36)
   }
  }else{
   text(step>0?'本地记录    /    断电期间':'比对天明的原始照片',53,182,52,white)
   text(step>0?'03:16:41    冰样编号 07    包体 × 1':'07-A    /   现场图像',53,286,38)
   text(step>0?'03:17:06    冷藏失效，样本开始融化':'03:16:41    ·    显微摄影',53,382,38,gold)
   text(step>0?'03:20:11    检出第二组脉搏':step<0?'等待现场观察数据…':'[ E ]   复核记录',53,516,41,step>0?gold:blue)
  }
 })
}
export function instruments(s,p,g){
 server(p,-1.831);server(p,1.773)
 const status=new T.MeshBasicMaterial({map:display(2,0)}),original=status.map,route=returnAir()
 for(let i=0;i<3;i++){
  let a=at(g,(i-1)*1.742,2.194,-.183,(1-i)*.124)
  bevel(a,black,0,0,0,1.747,.949,.092,.04)
  face(a,i===2?status:new T.MeshBasicMaterial({map:display(i)}),0,0,.052,1.685,.848)
  for(let k of [-1,1])box(a,i===2?amber:ice,k*.847,0,.049,.008,.743,.012)
  for(let j=0;j<11;j++)box(a,steel,(j-5)*.042,-.448,.051,.033,.009,.011)
 }
 let maps=[0,1,-1].map(j=>display(4,j)),screen=new T.MeshBasicMaterial({map:maps[0]})
 for(let i of [-1,1]){
  const b=at(g,i*.515,1.035,.025,-i*.129)
  bevel(b,black,0,0,0,.404,.044,.28,.022)
  bevel(b,steel,0,.199,-.019,.075,.389,.082,.014)
  let f=at(b,0,.382,0);f.rotation.x=-.087
  bevel(f,steel,0,0,0,1.023,.565,.068,.021)
  bevel(f,black,0,0,.029,1.013,.551,.034,.014)
  face(f,i<0?new T.MeshBasicMaterial({map:display(3)}):screen,0,.007,.05,.977,.488)
  box(f,ice,0,-.256,.046,.139,.006,.004)
  pipe(b,black,[[0,.352,-.06],[.123,.206,-.193],[.178,.024,-.219],[.45,.013,-.236]],.008)
 }
 const k=at(g,.417,1.048,.282,.049)
 bevel(k,steel,0,0,0,.563,.033,.179,.012)
 for(let i=0;i<5;i++)for(let j=0;j<17;j++){
  if(i===4&&j>3&&j<11)continue
  bevel(k,j===16?brass:black,(j-8)*.031,.021,(i-2)*.033,.028,.018,.029,.003)
  box(k,ice,(j-8)*.031,.031,(i-2)*.033,.006,.001,.003)
 }
 bevel(k,black,-.031,.021,.066,.212,.018,.029,.003)
 orb(g,steel,.839,1.051,.261,.092,.073,.137)
 microscope(g,-1.491,.276);microscope(g,1.171,-.15)
 analyzer(g);vials(g,-.648);vials(g,-2.388)
 for(let i=0;i<12;i++)bottle(g,i<8?-2.457+i%4*.164:2.41+(i%2)*.133,-.129+Math.floor(i%8/4)*.207+(i>=10?.173:0),i)
 for(let j=0;j<5;j++){
  tube(g,clear,-.212,1.045+j*.032,.231,.167,.03,.167)
  tube(g,fluid[j%4],-.212,1.043+j*.032,.231,.157,.01,.157)
 }
 for(let i of [-1,1]){
  led(g,i*1.342,1.697,-.099,2.54,ice)
  lamp(g,0xc3f4ff,i*1.546,1.776,.346,1.188,2.278)
  for(let j=0;j<4;j++)box(g,steel,i*1.305,1.085+j*.141,-.344,2.563,.028,.04)
 }
 const line=glow(s,0x48ffdb,17.026,9.429,3.75,1.44,.75,.13)
 return (u,t,seen,done)=>{
  const alarm=done||u>=5.43
  const map=alarm?route(done?1:T.MathUtils.smoothstep(u,5.43,9.11)):null
  status.map=map||original
  const m=map||maps[u>=1.47?1:seen?0:2]
  if(m!==screen.map){screen.map=m;screen.needsUpdate=true}
  line.visible=seen&&!done&&u<0;line.material.opacity=.1+.094*Math.sin(t*4)
 }
}

