import * as T from 'three'
import {at,bevel,steel,black,brass,ice,face,print,pipe,lamp,flatten} from './atelier'
import {box,tube,glow,texture,V} from './art'
const pi=Math.PI,S=T.MathUtils.smoothstep
const ivory=new T.MeshStandardMaterial({color:0xc7d9df,roughness:.29,metalness:.38})
const blue=new T.MeshStandardMaterial({color:0x355675,roughness:.29,metalness:.61})
const edge=new T.MeshStandardMaterial({color:0x95b9cd,roughness:.24,metalness:.78})
const bright='#d9faff',cyan='#50ecff',orange='#ff942e'

function lightBar(p,x,y,z,w,h,white=true){
 box(p,black,x,y,z,w+.043,h+.042,.036)
 box(p,white?bright:cyan,x,y,z+.022,w,h,.014)
 glow(p,white?0x83eaff:0x12caff,x,y,z+.031,w+.17,h+.19,.19)
}
function inset(p,x,y,w,h){
 bevel(p,blue,x,y,.013,w+.022,h+.022,.052,.025)
 bevel(p,ivory,x,y,.048,w,h,.053,.024)
 for(let s of [-1,1])for(let k of [-1,1])
  tube(p,steel,x+s*(w*.5-.044),y+k*(h*.5-.044),.075,.017,.006,.017).rotation.x=pi/2
}
export function carUI(car){
 const ui=at(car,0,0,-1.339)
 const lcd=texture(512,436,()=>{})
 const ctx=lcd.image.getContext('2d')
 const fronts=[]
 for(let k of [-1,1]){
  const wall=at(car,0,0,1.383*k,k>0?pi:0)
  const window=new T.MeshPhysicalMaterial({color:0x5383a0,metalness:.35,clearcoat:1,transparent:true,opacity:.22,depthWrite:false})
  box(wall,window,0,1.53,0,2.665,2.789,.025)
  for(let r of [-1,1]){
   const bar=at(wall,1.164*r,0,.08)
   bevel(bar,blue,0,1.453,0,.234,2.924,.187)
   inset(bar,0,1.464,.196,2.803)
   lightBar(bar,0,1.431,.077,.024,2.315)
   for(let y of [.17,2.731]){
    bevel(wall,edge,.696*r,y,.092,.986,.314,.18,.035)
    for(let j=0;j<6;j++)box(wall,black,(.52+j*.07)*r,y,.188,.036,.149,.012).rotation.z=-.37
   }
   pipe(wall,edge,[[r*1.109,.937,.124],[r*1.047,.937,.262],[r*.593,.937,.262],[r*.512,.937,.127]],.032)
   pipe(wall,black,[[r*.966,.937,.262],[r*.706,.937,.262]],.033)
  }
  const rim=at(car,0,0,k*1.064)
  for(let y of [.009,2.909]){
   box(rim,black,0,y,0,2.348,.026,.146)
   box(rim,y>1?bright:cyan,0,y>1?y-.017:y+.017,0,2.244,.009,.042)
  }
 }
 for(let i=-2;i<=2;i++)bevel(car,ivory,i*.42,2.872,0,.402,.052,1.828)
 for(let k of [-1,1]){
  box(car,blue,k*.866,2.828,0,.196,.043,1.81)
  box(car,bright,k*.866,2.804,0,.105,.019,1.658)
  for(let x of [-1.056,1.056])box(car,orange,x,.006,k*.746,.057,.012,.451)
 }
 lamp(car,0xb3eaff,0,2.66,0,5.51,3.4)
 bevel(ui,blue,0,1.447,0,1.026,2.904,.144,.047)
 for(let k of [-1,1]){
  inset(ui,k*.452,1.435,.129,2.716)
  lightBar(ui,k*.391,1.489,.101,.012,1.721,false)
 }
 for(let y of [.52,2.46])inset(ui,0,y,.716,.738)
 for(let y of [.366,.43,.494,.558])box(ui,steel,0,y,.097,.464,.021,.034)
 bevel(ui,steel,0,1.511,.068,.734,1.146,.133,.049)
 bevel(ui,black,0,1.511,.123,.69,1.101,.104,.047)
 face(ui,new T.MeshBasicMaterial({map:lcd}),0,1.698,.179,.624,.532)
 print(ui,'E9    /    TRANSIT     01',0,2.209,.104,.524,.075,'#0e2c44')
 for(const k of [-1,1]){
  const x=.158*k
  bevel(ui,edge,x,1.222,.171,.284,.249,.033,.016)
  bevel(ui,black,x,1.222,.192,.27,.234,.019,.008)
  const key=at(ui,x,1.222,.216)
  const plate=bevel(key,new T.MeshStandardMaterial({color:0x203b50,metalness:.43,roughness:.26}),0,0,0,.247,.206,.026,.013)
  print(key,k<0?'▼  03':'▲  04',0,.018,.015,.208,.069,bright)
  const strip=box(key,new T.MeshBasicMaterial({color:cyan}),0,-.062,.016,.178,.009,.005)
  for(const m of key.children)m.userData.keep=true
  fronts.push({key,strip,plate,k})
 }
 let prev=''
 return (h,u,hold,ride)=>{
  let up=hold===0,push=ride?S(u,.512,.761)*(1-S(u,.897,1.137)):0
  const deck=h>4?4:3,arrival=ride&&u>4.85
  fronts.forEach(({key,strip,k,plate})=>{
   const selected=ride&&up===(k>0)
   key.position.z=.216-(selected?.013*push:0)
   strip.material.color.set(selected?orange:(k>0)===(deck===4)?cyan:'#426277')
   plate.material.emissive.set(selected?0x733411:0x061220)
  })
  const phase=ride?(arrival?'到站':u<.72?'请选择甲板':up?'上行':'下行'):'待命'
  const key=phase+h.toFixed(1)
  if(prev===key)return
  prev=key
  const c=ctx
  c.fillStyle='#061827';c.fillRect(0,0,512,436)
  const txt=(s,x,y,n,color=bright)=>{c.fillStyle=color;c.font='bold '+n+'px "Consolas","Microsoft YaHei"';c.fillText(s,x,y)}
  txt('DECK   /   01',24,46,26,cyan);txt(phase,344,46,26,orange)
  txt('0'+deck,15,205,156)
  txt(deck===4?'科研甲板':'居住甲板',231,132,43)
  txt(deck===4?'RESEARCH':'RESIDENCE',235,175,30,cyan)
  txt((ride&&u>.72&&!arrival?(up?'▲  ':'▼  '):'')+h.toFixed(1)+' m',237,221,28,orange)
  for(let i=0;i<33;i++){c.fillStyle=i<=h*4?cyan:'#25455c';c.fillRect(26+i*14,252,10,14)}
  for(let k=0;k<2;k++){
   c.fillStyle=k+3===deck?'#155674':'#102e43';c.fillRect(22,290+65*k,468,57)
   txt(k?'04    样本研究室  ·  冷库':'03    私人舱  ·  观景廊',39,329+65*k,29)
  }
  lcd.needsUpdate=true
 }
}


export function stationTrim(p,lab){
 const d=lab?3.05:3.45
 const gang=at(p,0,0,0)
 for(const k of [-1,1]){
  for(let j=-2;j<=2;j++){
   const b=at(gang,j*d*.38,0,k*1.034)
   bevel(b,blue,0,3.086,0,d*.375,.085,.25)
   box(b,bright,0,3.037,0,d*.327,.015,.096)
   box(b,cyan,0,3.037,-k*.098,d*.366,.016,.013)
   const side=at(b,0,2.862,k*1.019)
   side.rotation.x=-k*.63
   bevel(side,ivory,0,0,0,d*.363,.099,.56)
   box(side,steel,0,-.066,0,d*.287,.025,.203)
   for(let i=-4;i<=4;i++)box(side,black,.075*i,-.083,0,.046,.01,.157)
  }
  for(let j=-3;j<=3;j++){
   const a=at(gang,j*d*.241,.003,k*.736)
   box(a,blue,0,0,0,d*.24,.006,.103)
   box(a,cyan,0,.004,0,d*.209,.005,.01)
   if(j%2===0)for(let r of [-1,1])box(a,bright,.198,.005,r*.017,.011,.004,.041).rotation.y=-r*.81
  }
  for(const s of [-1,1]){
   const post=at(gang,s*(d-.31),0,k*1.381,-s*pi/2)
   inset(post,0,1.498,.328,2.73)
   lightBar(post,0,1.504,.073,.053,2.135)
   for(let h of [.316,2.685])bevel(post,blue,0,h,.07,.375,.272,.171)
  }
 }
 lamp(gang,0xc4edff,0,2.793,-.189,6.16,4.37)
 if(!lab){
  for(const s of [-1,1]){
   const bay=at(gang,s*1.828,0,2.214,pi)
   inset(bay,0,1.518,1.381,2.201)
   bevel(bay,blue,0,1.616,.075,1.118,1.589,.093)
   bevel(bay,black,0,1.702,.124,.991,1.245,.049)
   print(bay,s>0?'04    ↑    科研区':'03   /   观景廊',0,2.116,.158,.854,.147,bright,'#0c2030')
   print(bay,s>0?'RESEARCH    /   LIFT':'NEW  EARTH',0,1.932,.159,.832,.084,cyan,'#0c2030')
   for(let j=0;j<13;j++){
    let v=.21+.09*Math.sin(j*.93+s)+.186*Math.sin(.31*j)**2
    box(bay,j===9?orange:cyan,(j-6)*.059,1.23+v*.5,.157,.029,v,.01)
   }
   lightBar(bay,0,.606,.061,1.198,.026)
   for(let j=0;j<6;j++)box(bay,steel,0,.843+j*.038,.134,.76,.018,.024)
  }
 }
}
export function vaultTrim(f){
 for(let s of [-1,1]){
  for(let j=-3;j<=3;j++){
   if(s>0&&Math.abs(j)<=1)continue
   const post=at(f,5.056*s,0,1.441*j,-s*pi/2)
   for(let k of [-1,1]){
    const y=k>0?7.296:1.406
    inset(post,0,y,.934,2.062)
    bevel(post,blue,0,y,.097,.624,1.611,.124)
    lightBar(post,0,y,.164,.082,1.434)
    for(let r of [-1,1])box(post,steel,r*.222,y,.175,.038,1.352,.034)
   }
   for(let y of [2.687,5.746]){
    bevel(post,ivory,0,y,.132,1.382,.286,.359)
    box(post,cyan,0,y,.314,1.253,.032,.016)
   }
  }
  for(let j=0;j<4;j++){
   const rack=at(f,s*3.978,0,2.785-j*1.927)
   box(rack,blue,0,8.952,0,.636,.1,1.857)
   box(rack,bright,0,8.89,0,.387,.031,1.656)
  }
  lamp(f,0xd6f7ff,3.326*s,5.37,-.624,18.32,6.65)

 }
}

