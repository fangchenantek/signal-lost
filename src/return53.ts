import {iris61} from './iris61'
import {latches61,latch61} from './coupler61'
import {line54,deck54,servicePanel} from './service54'
import {exhaust} from './exhaust57'
import {thruster54} from './yard54'
import {crashSeat,cabinFit} from './cabin54'
import {T,V,P,D,at,bevel,box,orb,tube,glow,flatten,print,pipe,coat,white,silver,coal,rubber,copper,gold,amber,cold,hot,pane,tile,lifeboat,dark,stripe,skin,lathe,link,tag,rib,ring} from './hull53'
import {crewRig} from './eva'
import {jiajia} from './jia38'
const fabric=coat(0x484549,.07,.81),cushion=coat(0x826052,.08,.64)
const row=i=>-8.59+i*2.06
export const passengers=[1,2,5,7,8,11,14,17,20]
function passenger(g,id){
 const j=id===0,rig=j?jiajia(g):crewRig(g,id-1),scale=j?.895:.91+.025*Math.sin(id*3.6)
 rig.root.scale.multiplyScalar(scale)
 function adjust(a,t){
  a.pelvis.position.set(0,650,0);a.chest.rotation.set(-.082+.014*Math.sin(t*1.55),.01,0)
  a.head.rotation.set(.082+.084*Math.sin(.93*t),Math.sin(.64*t)*.22+(id%2?-.09:.09),0)
  for(const {s,upper,fore,glove,thigh,shin,boot} of a.limbs){
   a.reach(thigh,shin,boot,new V(s*175,-519,474),new V(s*.083,0,1),0,s*.058,0)
   a.reach(upper,fore,glove,new V(s*167,184,304),new V(s*.31,-1,-.51),-1.28,0,0)
  }
 }
 return t=>{if(j){rig.pose(t,'helm');adjust(rig,t)}else rig.pose(t,'helm',a=>adjust(a,t))}
}
function portFrame(g,x,s){
 const f=at(g,x,.04,s*2.84,s===1?0:P)
 // Open aperture through both inner liner and pressure shell.
 for(const [z,w,h,m] of [[-.167,1.653,1.237,white],[.083,1.676,1.23,coal],[.159,1.556,1.136,silver],[.185,1.512,1.089,rubber]]){
  const path=new T.Shape(),r=.253
  function round(p,w,h,r){
   w/=2;h/=2
   p.moveTo(-w+r,-h);p.lineTo(w-r,-h);p.quadraticCurveTo(w,-h,w,-h+r);p.lineTo(w,h-r);p.quadraticCurveTo(w,h,w-r,h);p.lineTo(-w+r,h);p.quadraticCurveTo(-w,h,-w,h-r);p.lineTo(-w,-h+r);p.quadraticCurveTo(-w,-h,-w+r,-h)
  }
  round(path,w,h,r)
  const hole=new T.Path();round(hole,1.39,.955,.183);path.holes.push(hole)
  box(f,m,0,0,z,1,1,1,new T.ExtrudeGeometry(path,{depth:z<0?.242:.055,bevelEnabled:true,bevelThickness:.014,bevelSize:.012,bevelSegments:2,curveSegments:5}))
 }
 box(f,pane,0,0,.134,1.47,1.021,.013)
 for(let d of [-1,1]){
  bevel(f,white,.879*d,0,-.067,.315,1.37,.325,.053)
  bevel(f,white,0,.646*d,-.075,1.64,.296,.316,.05)
  for(let k of [-1,1])tube(f,silver,.68*d,.473*k,.183,.031,.053,.031).rotation.x=P/2
 }
}
export function returnBoat(parent,exteriorOnly=false,distant=false,linkCam=false){
 const root=at(parent,0,0,0),outer=at(root,0,0,0),ceil=at(root,0,0,0),base=at(root,0,0,0)
 // Split at the actual pressure bulkhead. These groups still move together
 // during the initial rail launch. Reuse the two sets of meshes after rescue.
 const divided=exteriorOnly&&!distant
 const aft=divided?at(root,0,0,0):outer
 const back=divided?aft:base
 const backRoof=divided?at(aft,0,-1.39,0):null
 const floor=at(base,0,-1.39,0),roof=at(ceil,0,-1.39,0)
 const frames=[],people=at(root,0,-1.39,0),seatNodes=[],crew=[]
 for(let i=0;i<(distant?0:5);i++)for(let j=0;j<4;j++){
  const id=1+i*4+j,x=row(i),z=(j<2?-1:1)*[1.95,1.074,1.074,1.95][j]
  const p=at(floor,x,0,z,-P/2)
  crashSeat(p,id,passengers.includes(id));if(!j)cabinFit(at(roof,x,0,0,-P/2));seatNodes.push(p)
  if(passengers.includes(id)&&(!linkCam||id>1))crew.push(passenger(at(people,x,0,z,-P/2),passengers.indexOf(id)))
 }
 const m=.213
 // End pressure plate, filter housings and ceiling arch in the aft stores.
 bevel(back,coal,10.218,0,0,.133,3.18,4.83)
 for(let s of [-1,1]){
  for(let i=0;i<4;i++){
   const x=3.007+2.089*i
   bevel(backRoof||roof,dark,x,2.811,0,2.056,.157,4.671)
   box(backRoof||roof,hot,x,2.721,0,1.63,.031,.141)
   link(backRoof||roof,silver,[x-1.036,2.47,.672*s],[x+1.056,2.47,.672*s],.094)
   for(let j=0;j<4;j++)lathe(backRoof||roof,j===0?copper:coal,x+j*.116,2.47,.672*s,.112,.065)
  }
  for(let j=0;j<9;j++)bevel(back,silver,10.088,-1.134+j*.241,s*1.44,.153,.118,1.339)
 }
 print(back,'B-03   /   CARGO',10.102,.917,0,1.91,.302,amber,'#172530',-P/2)
 for(let a of [m,P+m])skin(outer,lifeboat,[[-10.99,0,0,3,3],[1.52,0,0,3,3]],1,a,a+P-2*m,1,5.8)
 for(const s of [-1,1]){
  for(let i=0;i<5;i++)portFrame(outer,row(i),s)
  for(const [x,w] of [[-10.32,1.38],[1.08,.826]])bevel(outer,white,x,0,2.845*s,w,1.54,.297,.07)
  for(let j=0;j<6;j++){
   const x=row(j)-1.03,o=at(outer,x,0,s*2.503)
   bevel(o,white,0,.083,0,.186,2.967,.214,.071)
   bevel(o,coal,0,.09,-s*.118,.089,2.837,.064)
   box(o,hot,0,.697,-s*.154,.029,.81,.018)
  }
  box(outer,white,-4.73,-.99,s*2.51,12.34,.812,.22)
  box(outer,coal,-4.73,.949,s*2.51,12.34,.651,.23)
  for(let i=0;i<5;i++){
   const o=at(outer,row(i),.987,s*2.344)
   bevel(o,white,0,0,0,1.953,.514,.35,.087)
   bevel(o,rubber,0,.009,-s*.178,1.437,.086,.048)
   box(o,amber,0,-.211,-s*.167,1.573,.018,.041)
  }
  const t=tag(outer,s,-4.23,1.115,s*2.82,3.854,.488,'LSV-09')
  t.x=-.389*s
  for(let i=0;i<11;i++)box(floor,i%2?coal:dark,-10.351+i*1.103,-.067,1.528*s,1.094,.123,1.841)
  for(let j=0;j<14;j++){
   const x=-10.43+.886*j
   rib(roof,white,x,2.93,1.197*s,.866,.151,2.39)
   bevel(roof,rubber,x,2.827,1.497*s,.812,.079,.172)
   box(roof,hot,x,2.783,1.497*s,.617,.014,.086)
  }
  box(floor,amber,-4.75,.007,.611*s,12.27,.012,.018)
 }
 for(let j=0;j<23;j++){
  const x=-10.566+j*.535
  rib(floor,coal,x,-.067,0,.526,.13,1.13)
  for(let k=0;k<6;k++)box(floor,silver,x-.191+k*.07,.001,0,.012,.003,.826)
 }
 for(let s of [-1,1]){
  const o=at(base,s<0?-10.85:1.41,0,0,-s*P/2)
  bevel(o,coal,0,.04,0,5.211,3.06,.137)
  for(let j of [-1,1]){
   bevel(o,white,1.796*j,.061,.1,1.552,2.822,.157,.077)
   const side=at(o,1.816*j,.121,.173)
   side.scale.set(.73,1.11,.68);servicePanel(side,0,0,0,1)
  }
  if(!distant)iris61(o,0,-.108,.178,1.038,'',0,true,s>0)
  print(o,s>0?'B-03   /   SEALED':'AIRLOCK   /   01',0,1.244,.302,1.678,.195,s>0?amber:cold,'#15202d')
 }
 for(let s of [-1,1]){
  for(let i=0;i<(exteriorOnly?0:6);i++){
   const x=2.393+i*1.48,p=at(floor,x,0,s*1.62,s>0?P:0)
   bevel(p,dark,0,1.061,0,1.445,2.114,1.253)
   for(let d of [-1,1]){
    bevel(p,coal,.679*d,1.073,.711,.054,2.091,.214)
    for(let j=0;j<6;j++)tube(p,silver,d*.677,.165+j*.35,.827,.033,.019,.033).rotation.x=P/2
    pipe(p,coal,[[.477*d,2.08,.113],[.483*d,2.291,.21],[.442*d,2.33,.623],[.417*d,2.53,.797]],.057)
    tube(p,copper,.417*d,2.504,.79,.132,.084,.132)
   }
   bevel(p,rubber,0,2.462,.249,1.416,.277,.701)
   for(let k=-5;k<=5;k++)box(p,silver,k*.109,2.45,.607,.051,.164,.06).rotation.z=.36
   box(p,cold,0,.042,.816,1.171,.021,.017)
   for(let k=0;k<4;k++){bevel(p,silver,-.536+k*.357,2.114,0,.112,.071,1.074);bevel(p,coal,-.536+k*.357,1.032,-.659,.061,1.813,.12)}
   box(p,amber,0,1.688,-.644,1.066,.034,.041)
   for(let j=0;j<3;j++){
    const id=i*3+j+(s<0?18:0)+(i===2&&s>0?(j===0?2:j===1?0:1):1)
    const odd=id===7
    bevel(p,odd?copper:silver,0,.37+.686*j,.632,1.359,.635,.283,.058)
    bevel(p,coal,0,.37+.686*j,.782,.976,.394,.063)
    for(let q of [-1,1]){
     bevel(p,rubber,.537*q,.37+.686*j,.798,.097,.478,.052)
     bevel(p,silver,.537*q,.365+.686*j,.839,.071,.175,.041)
     for(const d of [-1,1])box(p,odd?amber:rubber,.38*q,.37+.686*j+d*.24,.781,.26,.032,.025)
    }
    for(const d of [-1,1]){
     const y=.37+.686*j
     for(const k of [-1,1])tube(p,coal,d*.618,y+k*.228,.778,.033,.038,.033).rotation.x=P/2
     pipe(p,silver,[[d*.534,y-.164,.834],[d*.534,y-.126,.907],[d*.534,y+.126,.907],[d*.534,y+.164,.834]],.021)
     bevel(p,coal,d*.534,y,.899,.053,.178,.053,.015)
    }
    line54(p,.082,.122+.686*j,.783,.339,.039)
    const part=['O₂','H₂O','KIT','EVA','RAD','PWR'][Math.floor((id-1)/3)%6]
    print(p,String(id).padStart(2,'0')+'   /   '+(odd?'MED':part),-.104,.362+.686*j,.822,.571,.128,odd?amber:'#c1d2d3','#1d2931')
    for(let k=0;k<18;k++)box(p,odd?hot:silver,.235+.011*k,.369+.686*j,.819,.004+.002*((k*id)%4),.133,.004)
    box(p,odd?amber:(i+j)%3?cold:gold,-.312,.5+.686*j,.823,.138,.019,.004)
    box(p,odd?rubber:gold,.268,.606+.686*j,.786,.188,.027,.017)
   }
  }
 }
 box(divided?backRoof:floor,deck54,6.07,-.095,0,9.36,.181,4.88)
 for(let i=0;i<(exteriorOnly?0:12);i++){
  const x=1.901+i*.716
  bevel(floor,coal,x,.002,0,.694,.022,1.348,.008)
  for(let k=-4;k<=4;k++)box(floor,silver,x+k*.071,.018,0,.03,.012,.932)
  for(const d of [-1,1])box(floor,i%3?cold:amber,x,.017,d*.581,.499,.009,.019)
 }
 if(!exteriorOnly){
  const shut=at(base,10.109,-.099,0,-P/2);servicePanel(shut,0,0,0,1)
 }
 skin(aft,lifeboat,[[1.46,0,0,3,3],[9.26,0,0,2.982,2.982],[10.74,0,0,2.617,2.617]],1,0,D,4,6.5)
 for(let s of [-1,1]){
  const o=at(aft,5.349,0,s*2.98,s<0?P:0)
  bevel(o,coal,0,0,0,5.47,1.69,.14,.069)
  bevel(o,white,0,0,.087,5.25,1.49,.081,.039)
  print(o,'B-03    /    EQUIPMENT',0,.08,.133,3.85,.346,'#192435')
  for(let i=0;i<20;i++)box(o,i%5?rubber:copper,-1.74+.181*i,-.38,.138,.078,.172,.018).rotation.z=-.44
 }
 skin(outer,lifeboat,[[-13.32,0,0,1.19,1.19],[-13.07,0,0,1.819,1.819],[-12.4,0,0,2.514,2.514],[-11.4,0,0,2.958,2.958],[-10.92,0,0,2.997,2.997]],1,0,D,5,4)
 for(const [x,r,w,c] of [[-13.267,1.36,.16,coal],[-12.7,2.342,.324,copper],[-11.16,3,.11,silver],[-10.898,3.051,.273,coal],[.975,3.03,.559,copper],[1.48,3.068,.24,silver],[9.81,2.958,.34,coal],[11.41,2.73,2.094,dark],[12.5,2.45,.55,silver],[12.962,2.217,.33,rubber],[13.21,1.881,.271,coal]]){
  if(x>=10||x<=-12.9)lathe(x>1.51?aft:outer,c,x,0,0,r,w)
  else skin(x>1.51?aft:outer,c,[[x-w/2,0,0,r,r],[x+w/2,0,0,r,r]],1,0,D,1,5)
 }
 for(const x of [-13.34,13.327]){
  const s=Math.sign(x)
  for(let i=0;i<4;i++)ring(x>0?aft:outer,i===2?amber:silver,x,0,0,.79+.146*i,.045)
  lathe(x>0?aft:outer,dark,x,0,0,.732,.081)
  if(s<0)iris61(outer,x-.078,0,0,.625,'',-P/2,true)
  else for(const k of [-1,1])bevel(x>0?aft:outer,copper,x+s*.049,0,k*.059,.021,1.225,.032)
  for(let j=0;j<16;j++){
   const unit=at(x>0?aft:outer,x,0,0)
   unit.rotation.x=j*P/8
   bevel(unit,j%4?coal:silver,0,1.186,0,.211,.291,.284)
   box(unit,j%4?gold:hot,s*.111,1.186,0,.016,.132,.068)
   if(s>0){
    bevel(unit,silver,0,1.57,0,.132,.336,.251)
    for(let k=0;k<4;k++)box(unit,coal,.082,1.46+.061*k,0,.062,.029,.168)
   }
  }
  if(s>0)print(aft,'E9',x+s*.067,.15,0,.466,.236,cold,'#14232c',s*P/2)
  if(s>0)print(aft,'SERVICE',x+s*.067,-.092,0,.519,.091,hot,'#14232c',s*P/2)
 }
 // K-07 housings are a visual identifier even on the initial release.
 // Bake a shut ring into models that never visibly separate.
 if(!divided)for(let i=0;i<latches61;i++)latch61(outer,i,false)
 const hood=at(aft,0,0,0)
 for(let i=0;i<4;i++){
  const b=at(hood,0,0,0);b.rotation.x=P/4+i*P/2
  bevel(b,coal,5.265,3.012,0,6.33,.47,1.87,.116)
  bevel(b,copper,5.221,3.301,0,5.969,.318,1.668,.129)
  bevel(b,white,5.242,3.485,0,5.49,.061,1.215,.05)
  const placard=at(b,4.46,3.536,0);placard.rotation.x=-P/2
  print(placard,'K–07',0,.045,.003,2.52,.931,'#112035','#e8eced')
  for(const d of [-1,1]){
   link(b,silver,[2.172,3.258,d*.853],[8.035,3.258,d*.853],.098)
   for(let j=0;j<6;j++)box(b,j%2?cold:rubber,2.929+j*.119,3.506,d*.68,.056,.059,.107)
  }
  bevel(b,coal,2.25,3.056,0,.706,.633,1.936,.118)
  for(let j=-3;j<=3;j++)box(b,j%2?silver:cold,2.246,3.391,j*.221,.421,.029,.11)
 }
 flatten(hood)
 const plumes=at(root,0,0,0),drives=[]
 plumes.visible=false
 for(let s of [-1,1])for(let y of [-1,1]){
  const h=2.197*y,z=2.137*s
  thruster54(at(aft,0,h,z))
  for(const [x,r,w,c,q] of [[6.42,.475,.73,coal,.8],[7.637,.823,1.75,tile,.929],[8.777,.94,.53,copper,.94],[10.11,.966,2.1,tile,.866],[11.65,.845,1.04,dark,.712],[12.34,.753,.56,silver,.688],[12.833,.671,.53,coal,.742],[13.12,.581,.086,rubber,.581]])lathe(aft,c,x,h,z,r,w,q)
  for(let j=0;j<9;j++)ring(aft,j===6?cold:silver,11.285+.11*j,h,z,.82-j*.01,.025)
  for(let i=0;i<4;i++)ring(aft,i===2?cold:coal,13.166,h,z,.159+.1*i,.039)
  drives.push(exhaust(at(plumes,13.21,h,z),.552,6.8,h*2+z))
  link(aft,silver,[6,h,z],[9,h*.56,z*.56],.246)
 }
 for(const s of [-1,1]){
  for(let i=0;i<3;i++)pipe(outer,i?silver:coal,[[-10.48,2.398,s*(1.54+i*.086)],[-9.994,2.559,s*(1.54+i*.086)],[-1.28,2.559,s*(1.54+i*.086)],[-.382,2.311,s*(1.54+i*.086)]],.043)
  for(let i=0;i<7;i++){
   const pt=at(outer,-9.47+i*1.527,2.489,s*1.612)
   pt.rotation.x=s*.57;bevel(pt,coal,0,0,0,.133,.241,.511,.044)
  }
  for(let x of [-8,5.76]){bevel(x>0?aft:outer,rubber,x,s*2.977,0,1.859,.26,1.478);bevel(x>0?aft:outer,silver,x,s*3.139,0,1.411,.131,1.083)}
 }
 if(divided)flatten(aft)
 flatten(outer);flatten(ceil);flatten(base)
 let last=-2
 function thrust(t,power){for(const run of drives)run(t,power)}
 function draw(t,cutaway,near){
  if(plumes.visible)thrust(t,1)
  outer.visible=ceil.visible=!cutaway
  if(!near||t-last<1/27&&t>=last)return
  crew.forEach((p,i)=>p(t+i*2.45));last=t
 }
 draw(0,false,true)
 return {root,outer,people,draw,plumes,thrust,
  split:()=>{
   if(!divided)throw Error('No separate aft module')
   const forward=new T.Group()
   forward.add(outer.clone(),base.clone(),ceil.clone())
   return {forward,stern:aft.clone()}
  }}
}
