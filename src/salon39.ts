import * as T from 'three'
import {box,tube,texture,glow,orb} from './art'
import {at,face,bevel,flatten,pipe,print,amber,ice} from './atelier'
import {strut} from './skiff35'
import {beverage} from './cola'
const P=Math.PI,S=T.MathUtils.smoothstep
const metal=(color,metalness=.68,roughness=.28)=>new T.MeshStandardMaterial({color,metalness,roughness})
export const graphite=metal(0x192229,.51,.31),ebony=metal(0x080e14,.16,.38),champagne=metal(0xd9a769,.87,.23),inlay=metal(0x99613d),titanium=metal(0x909daa),piano=metal(0x101e2c,.68,.18)
const grain=texture(512,512,c=>{
 const data=c.createImageData(512,512)
 let seed=153
 for(let i=0;i<data.data.length;i+=4){seed=seed*16807%2147483647;let v=seed%31+220;data.data.set([v,v,v,255],i)}
 c.putImageData(data,0,0)
 for(let i=0;i<42;i++)for(let j=0;j<44;j++){c.fillStyle='#422c2099';c.beginPath();c.arc(i*12+6*(j%2),j*12,1.7,0,7);c.fill()}
})
const hide=color=>new T.MeshStandardMaterial({color,map:grain,bumpMap:grain,bumpScale:.00068,metalness:.047,roughness:.49})
const leather=hide(0xa95128),bolster=hide(0x502517)
const arc=(p,m,x,y,z,r,w)=>box(p,m,x,y,z,1,1,1,new T.TorusGeometry(r,w,8,56))
const disc=(p,m,x,y,z,r,d)=>{let a=tube(p,m,x,y,z,r*2,d,r*2);a.rotation.x=P/2;return a}
const panel=(p,x,y,z,w,h,draw,W=512,H=512)=>{
 const tex=texture(W,H,draw)
 return face(p,new T.MeshBasicMaterial({map:tex,toneMapped:false}),x,y,z,w,h)
}
function throne(g){
 const seat=at(g,0,-.082,.745),back=at(seat,0,.005,-.045)
 back.rotation.x=-.338
 bevel(seat,graphite,0,-.154,.138,.801,.233,.696,.074)
 bevel(seat,leather,0,-.071,.173,.662,.14,.628,.064)
 for(let j=0;j<4;j++)bevel(seat,leather,0,-.004,.102+j*.095,.456,.059,.094,.029)
 bevel(back,graphite,0,.443,-.102,.749,.962,.164,.071)
 bevel(back,bolster,0,.436,-.032,.643,.891,.167,.076)
 for(let i=0;i<7;i++){
  const y=.109+i*.083
  bevel(back,leather,0,y,.033,.458+.052*Math.cos(i*.94),.086,.1,.042)
  for(let s of [-1,1])bevel(back,bolster,.174*s,y,.082,.002,.061,.003,.001).rotation.z=-.13*s
 }
 for(let s of [-1,1]){
  bevel(seat,bolster,s*.304,-.031,.187,.151,.168,.575,.069)
  bevel(back,leather,s*.292,.36,.045,.139,.684,.186,.067).rotation.z=-s*.082
  for(let j of [0,1])pipe(back,j?inlay:champagne,[[s*(.251-.011*j),.047,.118],[s*(.287-.011*j),.365,.14],[s*(.301-.011*j),.562,.132],[s*(.307-.011*j),.649,.124]],.0025)
  bevel(back,graphite,s*.344,.759,.054,.127,.208,.251,.057).rotation.y=-s*.26
  bevel(back,bolster,s*.32,.761,.121,.105,.173,.198,.045).rotation.y=-s*.26
  box(back,amber,s*.374,.736,.188,.008,.09,.01)
  for(let i=0;i<6;i++)box(back,ebony,s*.409,.701+i*.02,.056,.009,.009,.086)
  const reel=at(back,s*.375,.325,-.041,s*P/2)
  disc(reel,graphite,0,0,0,.105,.077);arc(reel,champagne,0,0,.041,.088,.006)
  disc(reel,ebony,0,0,.047,.066,.017)
  for(let j=0;j<10;j++)disc(reel,titanium,.078*Math.sin(j*P/5),.078*Math.cos(j*P/5),.05,.004,.009)
  bevel(back,ebony,s*.198,.624,.104,.069,.124,.023,.011)
  bevel(back,champagne,s*.198,.654,.116,.057,.026,.008,.003)
 }
 bevel(back,bolster,0,.768,.011,.47,.258,.161,.066)
 bevel(back,leather,0,.771,.081,.421,.217,.105,.052)
 print(back,'S     /     0 2',0,.779,.137,.172,.038,'#ecc08c')
 flatten(seat)
}
const teal='#66e5fa',gold='#ffbf75',line='#305364'
function crt(c,W,H){
 const f=c.createLinearGradient(0,0,W,H);f.addColorStop(0,'#162a37');f.addColorStop(.7,'#061016');f.addColorStop(1,'#102531')
 c.fillStyle=f;c.fillRect(0,0,W,H)
 const text=(a,x,y,n=26,col=teal)=>{c.fillStyle=col;c.font='bold '+n+'px Consolas,sans-serif';c.textAlign='center';c.fillText(a,x,y)}
 const path=(x,y,r,a,b,color,w)=>{c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.arc(x,y,r,a,b);c.stroke()}
 const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
 return {text,path,rect}
}
function wing(g,s){
 const pod=at(g,.616*s,.233,1.633,P+s*.613)
 pod.rotation.order='YXZ';pod.rotation.x=-.154
 bevel(pod,graphite,0,0,-.053,.374,.556,.149,.049)
 bevel(pod,champagne,0,0,.019,.323,.511,.017,.008)
 bevel(pod,piano,0,0,.026,.314,.502,.015,.007)
 panel(pod,0,-.088,.036,.28,.276,(c,w,h)=>{
  const {text,path,rect}=crt(c,w,h)
  text(s>0?'PROPULSION    /    01':'LIFE SUPPORT    /    02',256,42,26,gold)
  for(let j=0;j<2;j++){
   const x=137+j*238
   path(x,194,95,2.31,7.12,line,15);path(x,194,95,2.31,j?6.1:6.76,j?teal:gold,9)
   text(s>0?['96.4','88.6'][j]:['21.1','101'][j],x,210,51,'#e7faff')
   text(s>0?['CORE','FUEL'][j]:['O₂','KPA'][j],x,256,25)
  }
  for(let j=0;j<8;j++){
   rect(25,322+j*23,461,1,line)
   for(let k=0;k<2;k++)rect(37+j*57,318+k*81,1,78,line)
  }
  for(let i=0;i<225;i++){
   const x=i*2+31
   rect(x,373+21*Math.sin(i*.08+s)+11*Math.sin(i*.27),3,3,gold)
   rect(x,452+14*Math.cos(i*.082)+6*Math.cos(i*.39),3,3,teal)
  }
 })
 disc(pod,ebony,0,.141,.038,.125,.03)
 arc(pod,champagne,0,.141,.054,.114,.009);arc(pod,inlay,0,.141,.063,.103,.003)
 const map=texture(512,512,(c,w,h)=>{
  const {text,path,rect}=crt(c,w,h)
  c.translate(256,256)
  for(let j=0;j<61;j++){
   const a=(j-30)*.081
   c.save();c.rotate(a);rect(-2,-234,j%5?2:5,j%5?10:24,j<47?'#ffe1af':gold);c.restore()
   if(j%5===0)text(''+j*2,181*Math.sin(a),-181*Math.cos(a)+10,29,'#eedbc2')
  }
  path(0,0,143,-4,.79,line,2)
  text(s>0?'THRUST':'CABIN',0,-52,31,gold)
  text(s>0?'kN':'kPa',0,81,27,'#fdf4e2')
  text(s>0?'ENG  01':'ENV  02',0,159,22)
 })
 box(pod,new T.MeshBasicMaterial({map}),0,.141,.058,1,1,1,new T.CircleGeometry(.101,64))
 const hub=at(pod,0,.141,.062);hub.rotation.z=s>0?-.47:-1.66
 bevel(hub,'#ff7132',0,.026,0,.004,.114,.003,.001)
 disc(hub,champagne,0,0,.004,.014,.009)
 for(let j of [-1,1]){disc(pod,titanium,.135*j,.211,.046,.017,.029);disc(pod,ebony,.135*j,.211,.061,.011,.005)}
}
function side(g,s){
 const a=at(g,.649*s,-.083,1.124,P)
 bevel(a,graphite,0,-.102,0,.41,.411,1.367,.068)
 bevel(a,bolster,0,.079,.377,.362,.138,.54,.062)
 bevel(a,piano,0,.082,-.267,.391,.132,.79,.045)
 for(let k of [-1,1]){
  bevel(a,champagne,k*.167,.136,-.265,.011,.018,.748,.004)
  bevel(a,amber,k*.198,.031,.011,.006,.006,1.09,.002)
 }
 const desk=at(a,0,.154,-.256);desk.rotation.x=-P/2
 panel(desk,-s*.048,.161,.003,.207,.28,(c,w,h)=>{
  const {rect,text}=crt(c,w,h)
  text(s>0?'TRIM   /   A':'COM   /   B',256,54,41,gold)
  for(let i=0;i<5;i++){
   text((s>0?['PITCH','YAW','ROLL','LIM','AUX']:['UHF','NAV','DATA','RAD','IFF'])[i],92,139+i*74,34,'#e3eaf4')
   for(let j=0;j<17;j++)rect(171+j*18,113+i*74,13,24,j<9+i?teal:line)
  }
 })
 for(let k=0;k<3;k++){
  const z=.268-k*.115
  disc(desk,ebony,s*.109,z,.014,.038,.021)
  disc(desk,k===0?champagne:titanium,s*.109,z,.031,.028,.023)
  disc(desk,graphite,s*.109,z,.044,.022,.005)
  box(desk,k===1?ice:amber,.109*s+.006,z+.006,.048,.003,.016,.003).rotation.z=-.65
 }
 for(let i=0;i<6;i++){
  const x=-.129+i*.052
  bevel(desk,ebony,x,-.039,.006,.046,.057,.017,.006)
  bevel(desk,i%3?ice:amber,x,-.046,.016,.025,.004,.003,.001)
 }
 // Control grips & chrome gimbals
 const joy=at(a,.162*s,.148,-.012)
 for(let j=0;j<5;j++)tube(joy,j===1?champagne:ebony,0,.014*j,0,.137-.014*j,.017,.137-.014*j)
 strut(joy,titanium,[0,.058,0],[0,.149,.028],.044)
 bevel(joy,bolster,0,.155,.023,.084,.181,.086,.032).rotation.x=.21
 bevel(joy,graphite,0,.244,.038,.104,.072,.091,.024).rotation.x=-.33
 disc(joy,'#ff6735',s*.021,.251,.085,.015,.008)
 disc(joy,ebony,-s*.019,.248,.088,.018,.009)
 for(let i=0;i<4;i++)box(joy,champagne,0,.108+i*.028,.067,.044,.003,.003)
 if(s===-1){
  tube(a,ebony,-.056,.177,-.19,.119,.073,.119)
  tube(a,champagne,-.056,.211,-.19,.117,.007,.117)
  tube(a,ebony,-.056,.215,-.19,.106,.01,.106);beverage(a,-.056,.22,-.19)
 }
}
function globe(g){
 const stand=at(g,0,.492,1.965)
 for(let i=0;i<4;i++)tube(stand,[graphite,champagne,ebony,ice][i],0,.018*i,0,.241-.041*i,.023,.241-.041*i)
 const display=at(stand,0,.196,0)
 const orbital=at(display,0,0,0)
 const blue=new T.MeshBasicMaterial({color:0x48cbfa,transparent:true,opacity:.45,depthWrite:false,blending:T.AdditiveBlending})
 box(orbital,new T.MeshBasicMaterial({color:0x166689,transparent:true,opacity:.48,depthWrite:false}),0,0,0,1,1,1,new T.SphereGeometry(.086,48,32))
 box(orbital,blue,0,0,0,1,1,1,new T.SphereGeometry(.087,27,15)).material.wireframe=true
 for(let i=0;i<3;i++){
  const a=at(display,0,0,0,i*.357);a.rotation.x=P*.49+i*.11;a.rotation.z=.2
  const r=.108+.025*i
  arc(a,i===1?amber:'#5eb2cd',0,0,0,r,.00089)
  orb(a,ice,r,0,0,.009,.009,.009)
 }
 // Pilot-only glass projection. Keep the centre and the message replay unobstructed.
 const hud=at(stand,0,.217,-.042,P)
 for(let s of [-1,1]){
  const tex=texture(768,384,(c,w,h)=>{
   const {text,path,rect}=crt(c,w,h);c.clearRect(0,0,w,h)
   c.shadowColor='#092431';c.shadowBlur=5
   text(s>0?'HDG   078.4°':'ALT    402.9 KM',384,77,42,'#c6f9ff')
   text(s>0?'DOCK   /   LOCK':'REL    0.00 M/S',384,307,31,gold)
   for(let j=0;j<41;j++){
    const x=64+16*j
    rect(x,158,j%5?2:4,j%5?15:31,'#b0fbff')
    if(j%10===0)text(''+(j+(s>0?58:383)),x,138,25,teal)
   }
   rect(333,193,102,4,gold)
   c.fillStyle=gold;c.beginPath();c.moveTo(384,200);c.lineTo(403,229);c.lineTo(365,229);c.fill()
   for(let j=0;j<2;j++){rect(114+518*j,296,24,3,teal);rect(114+518*j,277,2,21,teal)}
  })
  face(hud,new T.MeshBasicMaterial({map:tex,transparent:true,opacity:.86,depthWrite:false}),s*.382,0,0,.365,.182,-s*.24)
 }
 const halo=glow(display,0x28cafe,0,0,0,.56,.56,.39)
 return (v,t)=>{
  hud.visible=display.visible=v<4.63||v===99||v>30
  orbital.rotation.y=t*.15+v*.32
  display.rotation.z=-.26;display.rotation.y=t*.033+v*.24
  halo.material.opacity=.35+.08*Math.sin(v*4+t*3)
 }
}
export function avionics(g){
 const h=at(g,0,0,0)
 throne(g)
 // The instrument sun hood continues into the port and starboard trim.
 bevel(h,graphite,0,.023,2.023,1.416,.554,.547,.123)
 bevel(h,piano,0,.179,2.037,1.327,.612,.413,.116)
 bevel(h,graphite,0,.148,1.881,1.04,.577,.218,.052)
 bevel(h,bolster,0,.433,1.982,1.022,.086,.29,.041)
 bevel(h,champagne,0,.435,1.836,.917,.011,.011,.005)
 const plinth=at(h,0,-.058,1.663,P);plinth.rotation.order='YXZ';plinth.rotation.x=-.729
 bevel(plinth,graphite,0,0,0,.844,.237,.136,.025)
 bevel(plinth,champagne,0,0,.064,.806,.186,.015,.006)
 bevel(plinth,piano,0,0,.072,.793,.175,.013,.004)
 panel(plinth,0,0,.081,.506,.136,(c,w,h)=>{
  const {rect,text}=crt(c,w,h)
  for(let j=0;j<5;j++){
   const x=82+j*158
   rect(x-73,11,145,h-22,j===2?'#875738':'#183743')
   text(['航线','推进','总览','通讯','维生'][j],x,92,40,'#fff3d8')
   text(['ROUTE','THR','HOME','COM','LIFE'][j],x,154,26,j===2?gold:teal)
  }
 },800,208)
 for(let s of [-1,1]){
  wing(h,s);side(h,s)
  for(let j=0;j<4;j++)disc(plinth,[ebony,titanium,champagne,ebony][j],s*.323,0,.09+j*.013,.063-j*.005,.017)
  for(let j=0;j<16;j++)disc(plinth,amber,s*.323+.054*Math.cos(j*.3927),.054*Math.sin(j*.3927),.133,.002,.007)
  disc(plinth,ice,s*.321,.035,.14,.005,.005)
  // Deep sculpted valance behind the primary flight display.
  const foot=at(h,s*.193,-.305,1.554,P)
  foot.rotation.order='YXZ';foot.rotation.x=-.496
  bevel(foot,ebony,0,0,0,.278,.316,.09,.035)
  bevel(foot,graphite,0,0,.049,.251,.286,.018,.009)
  for(let i=0;i<6;i++)bevel(foot,ebony,0,-.102+i*.042,.064,.202,.022,.016,.007)
  bevel(h,graphite,s*.174,-.189,1.702,.123,.292,.197,.044)
  bevel(h,titanium,s*.174,-.217,1.601,.074,.204,.008,.004)
  const hood=at(h,s*.584,.203,1.926,P+.59*s)
  bevel(hood,graphite,0,0,0,.423,.636,.382,.1)
  bevel(hood,graphite,0,.322,.012,.348,.053,.262,.026)
  bevel(hood,champagne,0,.337,.144,.336,.006,.008,.003)
  for(let i of [0,1,2]){
   const y=.373+.026*i
   pipe(h,[graphite,champagne,bolster][i],[[0,y+.063,2.218],[s*.41,y+.064,2.105],[s*.59,y+.043,1.932],[s*.708,y,1.658],[s*.768,y-.083,1.39],[s*.777,y-.222,1.08],[s*.78,y-.246,.413]],i===1?.008:.021)
  }
  for(let i=0;i<12;i++){
   const z=.29+i*.111
   bevel(h,graphite,s*.82,.021,z,.115,.423,.114,.035)
  }
  bevel(h,bolster,s*.80,.168,.92,.129,.098,1.46,.048)
  bevel(h,champagne,s*.739,.171,.92,.011,.011,1.39,.004)
  bevel(h,amber,s*.743,.14,.91,.01,.006,1.26,.003)
  for(let i=0;i<8;i++)bevel(h,inlay,s*.813,.219,.364+.152*i,.052,.014,.013,.003)
  // Hide behind the seat, with a pressure door and two illuminated oxygen rails.
  bevel(h,ebony,s*.572,.272,.161,.353,.743,.154,.078)
  bevel(h,champagne,s*.556,.432,.248,.122,.394,.043,.021)
  bevel(h,graphite,s*.556,.432,.272,.108,.365,.038,.019)
  for(let i=0;i<11;i++)bevel(h,i%4?amber:inlay,s*.556,.289+i*.028,.291,.078,.009,.012,.003)
  pipe(h,champagne,[[s*.707,.125,.413],[s*.668,.301,.266],[s*.593,.627,.208],[s*.442,.762,.18],[s*.248,.849,.148],[0,.881,.157]],.015)
 }
 flatten(h)
 return globe(g)
}
export function chart(c){
 c.save()
 const rect=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)}
 const text=(a,x,y,n,col)=>{c.fillStyle=col;c.font='600 '+n+'px Consolas,sans-serif';c.textAlign='center';c.fillText(a,x,y)}
 const f=c.createRadialGradient(366,332,28,366,332,396)
 f.addColorStop(0,'#0b6683');f.addColorStop(.55,'#0a2538');f.addColorStop(1,'#091827')
 rect(32,99,725,506,f)
 c.beginPath();c.rect(32,99,725,506);c.clip()
 for(let i=0;i<880;i++)rect(38+(i*771)%717,108+i*i%491,i%7===0?3:1,1+i%3,i%4?'#97d7ff7a':'#eed5bb91')
 c.translate(391,353)
 for(let i=1;i<6;i++){
  c.strokeStyle='#89def951';c.lineWidth=1.3;c.beginPath();c.arc(0,0,57*i,0,7);c.stroke()
 }
 for(let i=0;i<120;i++){c.rotate(P/60);rect(-1,222,2,i%5?6:15,i%5?line:teal)}
 c.rotate(-.37)
 for(let j=0;j<5;j++){
  c.strokeStyle=j===3?gold:'#66dfff9c';c.lineWidth=j===3?3:1.6;c.beginPath();c.ellipse(0,0,114+j*74,42+j*26,0,0,7);c.stroke()
 }
 const sun=c.createRadialGradient(-30,-30,0,0,0,85)
 sun.addColorStop(0,'#a6ffff');sun.addColorStop(.26,'#227db0');sun.addColorStop(.84,'#0f263d');sun.addColorStop(.97,'#1c8096');sun.addColorStop(1,'#b0ffff')
 c.fillStyle=sun;c.beginPath();c.arc(0,0,85,0,7);c.fill()
 for(let i=0;i<16;i++){
  const y=i*10-75
  c.strokeStyle='#8afaff5e';c.beginPath();c.ellipse(0,y,Math.sqrt(7056-y*y),9,0,0,7);c.stroke()
 }
 for(let [x,y] of [[-182,-91],[166,70],[298,54]]){
  c.fillStyle=gold;c.beginPath();c.arc(x,y,8,0,7);c.fill()
  c.strokeStyle=gold;c.strokeRect(x-14,y-14,28,28)
 }
 c.rotate(.37)
 text('S–02',-211,13,23,'#fff1d8');text('NEW EARTH',202,51,22,'#c1f7ff')
 text('N   021°',0,-202,20,gold);text('L  04',-298,214,21,teal);text('0.72 AU',279,214,21,teal)
 c.restore()
}
