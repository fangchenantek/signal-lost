import {T,V,P,at,bevel,box,tube,print,pipe,coat,silver,coal,rubber,copper,amber,cold,hot,link,texture} from './hull53'
import {ao} from './atelier'
import {porcelain54 as white,steel54 as steel,slate54 as slate,line54} from './service54'

// Moulded seat inserts. Transverse rolls curl around the torso, with a
// recessed centre and progressively smaller supports towards the shoulders.
const weave=texture(192,192,(c,w,h)=>{
 c.fillStyle='#969696';c.fillRect(0,0,w,h)
 for(let y=0;y<h;y+=3)for(let x=0;x<w;x+=6){
  c.fillStyle=(x+y)%2?'#656565':'#dedede';c.fillRect(x+((y/3)%2)*3,y,3,2)
 }
})
weave.wrapS=weave.wrapT=T.RepeatWrapping;weave.colorSpace=T.NoColorSpace
const pad=coat(0x344151,.045,.78),hide=coat(0x7a4433,.065,.61)
for(const m of [pad,hide]){m.bumpMap=weave;m.bumpScale=.0015;m.side=T.DoubleSide}
function roll(h,w,depth,n,lip){
 const pos=[],uv=[],ix=[],u=24,v=12*n
 for(let j=0;j<=v;j++)for(let i=0;i<=u;i++){
  const x=i/u*2-1,y=j/v,a=Math.sin(y*P),lobe=Math.abs(Math.sin(n*P*y))
  const z=depth+lip*x**4+.021*lobe**.55-.051*x**20-.034*(1-a)**9
  pos.push(x*w*(.91+.09*a**.42),y*h,z);uv.push(i/u*1.7,y*2)
  const k=j*(u+1)+i
  if(i&&j)ix.push(k-u-2,k-u-1,k,k-u-2,k,k-1)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals()
 return geo
}
const lumbar=roll(.716,.304,.144,6,.088),head=roll(.311,.246,.183,1,.079),pan=roll(.636,.331,.041,4,.054)
export function crashSeat(p,id,occupied=false){
 const b=at(p,0,0,0),num=String(id).padStart(2,'0')
 ao(b,0,.004,.07,1.17,1.18)
 bevel(b,slate,0,.079,.019,.644,.124,.672,.029)
 bevel(b,rubber,0,.239,.036,.524,.242,.472,.044)
 for(let i=0;i<4;i++)box(b,steel,0,.158+i*.047,.275,.371,.016,.022)
 bevel(b,slate,0,.371,.064,.736,.127,.789,.046)
 bevel(b,pad,0,.432,.053,.669,.097,.703,.046)
 box(b,pad,0,.439,.395,1,1,1,pan).rotation.x=-P/2
 const back=at(b,0,.333,-.291);back.rotation.x=-.098
 bevel(back,white,0,.601,-.014,.715,1.313,.142,.063)
 bevel(back,slate,0,.647,-.093,.595,1.093,.082,.04)
 bevel(back,rubber,0,.628,.064,.606,1.131,.096,.042)
 box(back,pad,0,.112,0,1,1,1,lumbar)
 box(back,hide,0,.861,0,1,1,1,head)
 for(let k=0;k<8;k++)box(back,steel,0,.219+k*.046,-.143,.439,.015,.022)
 bevel(back,coal,0,.792,-.139,.473,.247,.025)
 print(back,num,0,.793,-.155,.188,.112,cold,'',P)
 print(b,num,0,.364,.461,.164,.073,cold,'#162532')
 for(const s of [-1,1]){
  const x=.343*s
  link(b,silver,[x,.075,-.222],[x,.36,.211],.039)
  link(b,coal,[x,.074,.243],[x,.351,-.164],.048)
  link(b,copper,[x,.086,.227],[x,.183,.091],.056)
  bevel(back,steel,x,.467,.076,.068,.757,.213,.028)
  const wing=at(back,s*.29,1.013,.145,-s*.275)
  bevel(wing,slate,0,0,0,.109,.353,.283,.041)
  bevel(wing,hide,-s*.046,0,.033,.092,.297,.279,.042)
  box(wing,copper,0,.021,.148,.061,.197,.021)
  box(wing,hot,0,.059,.161,.019,.061,.008)
  const hinge=at(b,x,.654,-.243,s*P/2)
  for(let j=0;j<3;j++)tube(hinge,[rubber,silver,copper][j],0,0,.023*j,.161-j*.052,.043,.161-j*.052).rotation.x=P/2
  bevel(b,steel,x,.628,.043,.089,.091,.612,.033)
  bevel(b,rubber,x,.682,.065,.11,.072,.639,.027)
  bevel(b,slate,x,.721,.258,.088,.019,.204,.007)
  for(let k=0;k<3;k++)box(b,k?cold:amber,x,.733,.294-k*.039,.047,.006,.014)
  const strap=occupied?[[s*.171,1.173,-.188],[s*.175,1.197,.041],[s*.145,1.04,.185],[s*.097,.807,.213],[s*.048,.713,.206],[s*.29,.567,.083]]:
   [[s*.209,1.24,-.158],[s*.219,1.182,-.081],[s*.206,.85,-.107],[s*.129,.583,-.061],[s*.07,.526,.005],[s*.294,.522,.064]]
  for(let j=1;j<strap.length;j++){
   const a=new V(...strap[j-1]),d=new V(...strap[j]).sub(a),c=a.addScaledVector(d,.5)
   const o=bevel(b,coal,c.x,c.y,c.z,.059,d.length()+.018,.026,.005)
   o.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize())
  }
  bevel(b,steel,s*.192,occupied?.991:.931,occupied?.169:-.079,.076,.061,.039,.008)
 }
 const buckle=at(b,0,occupied?.72:.531,occupied?.222:.032)
 bevel(buckle,silver,0,0,0,.154,.089,.033,.012)
 box(buckle,copper,0,0,.019,.084,.044,.019)
}


// One repeat between pressure frames, common to the flight and rescue views.
export function cabinFit(g,rescue=false){
 bevel(g,slate,0,2.821,0,1.069,.147,2.053,.046)
 for(let k=-1;k<=1;k++){
  const z=k*.644
  bevel(g,steel,0,2.741,z,.636,.056,.593,.019)
  for(let i=-4;i<=4;i++)box(g,rubber,0,2.709,z+.054*i,.463,.009,.027)
 }
 for(const s of [-1,1]){
  bevel(g,steel,.711*s,2.789,0,.396,.164,2.045,.037)
  bevel(g,rubber,.711*s,2.693,0,.311,.041,1.972,.014)
  for(const d of [-1,1]){
   box(g,hot,.712*s,2.669,d*.477,.16,.019,.869)
   box(g,cold,.594*s,2.669,d*.477,.021,.019,.869)
  }
  const stow=at(g,s*1.687,2.512,0)
  stow.rotation.z=-s*.39
  bevel(stow,slate,0,.085,0,1.646,.266,2.042,.057)
  bevel(stow,white,0,-.013,0,1.469,.171,1.967,.078)
  bevel(stow,steel,0,-.091,0,.925,.051,1.699,.021)
  bevel(stow,coal,-.29*s,-.117,0,.176,.046,.559,.022)
  link(stow,silver,[-.29*s,-.147,-.212],[-.29*s,-.147,.212],.022)
  box(stow,cold,-.595*s,-.107,0,.044,.016,1.482)
  for(const d of [-1,1]){
   box(stow,copper,.256*s,-.119,.661*d,.231,.018,.073)
   box(stow,slate,.256*s,-.129,.661*d,.088,.013,.038)
  }
  const wall=at(g,s*2.438,0,0,-s*P/2)
  bevel(wall,slate,0,.422,0,2.04,.828,.147,.043)
  bevel(wall,white,0,.489,.059,1.76,.613,.132,.048)
  bevel(wall,steel,0,.46,.114,1.347,.389,.073,.032)
  for(let k=-6;k<=6;k++)box(wall,coal,k*.087,.452,.151,.041,.271,.013).rotation.z=.24
  box(wall,cold,0,.809,.069,1.808,.025,.061)
  bevel(wall,slate,-.985,1.377,.015,.133,2.68,.15)
  pipe(wall,silver,[[-.955,.825,.036],[-.955,.973,.177],[-.955,1.812,.177],[-.955,1.959,.013]],.031)
  for(let y of [1.012,1.772])tube(wall,copper,-.955,y,.185,.078,.122,.078)
  for(let k=0;k<4;k++)box(wall,k===0?amber:steel,-.944,.497+k*.055,.099,.063,.025,.026)
  if(rescue){
   const track=at(g,s*1.066,.003,0)
   bevel(track,rubber,0,0,0,.763,.009,1.761,.003)
   bevel(track,steel,0,.005,0,.701,.01,1.692,.004)
   for(let d of [-1,1]){
    box(track,slate,d*.306,.013,0,.043,.008,1.61)
    box(track,cold,d*.306,.019,.634,.021,.006,.203)
   }
   for(let i=-5;i<=5;i++)box(track,slate,0,.014,i*.081,.428,.005,.022)
   const label=print(track,'STOWED',0,.019,.598,.381,.109,cold,'#0d1c29')
   label.rotation.x=-P/2
  }
 }
}
const view=new T.MeshBasicMaterial({map:texture(512,320,(c,w,h)=>{
 const a=c.createLinearGradient(0,0,60,h)
 a.addColorStop(0,'#172636');a.addColorStop(.42,'#081523');a.addColorStop(.86,'#304755');a.addColorStop(1,'#15222f')
 c.fillStyle=a;c.fillRect(0,0,w,h)
 for(let i=0;i<139;i++){
  c.fillStyle='rgba(184,227,255,'+(.65+.33*Math.cos(i))+')'
  c.fillRect((i*719.31)%w,Math.abs(Math.sin(259*i))*h,1+i%3*.41,1+i%2)
 }
 c.transform(1,0,-.56,1,0,0);c.fillStyle='#addef714'
 for(let i of [221,346,368,475])c.fillRect(i,0,i%2?47:9,h)
})})
export function porthole(g){
 for(const [i,m] of [white,slate,silver,rubber,view].entries()){
  bevel(g,m,0,1.415,.203+.044*i,1.79-i*.108,1.211-i*.09,.09,.042)
 }
 for(const a of [-1,1])for(const d of [-1,1])tube(g,steel,a*.786,1.421+d*.47,.305,.051,.066,.051).rotation.x=P/2
}

