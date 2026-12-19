import {spatter} from './remains34'
import {filament} from './mycelium34'
import * as T from 'three'
import {at,bevel,steel,black,amber,ice,pipe,print,lamp,flatten,ao,face} from './atelier'
import {box,orb,tube,V,glow} from './art'
import {porcelain54 as ceramic,steel54 as alloy,slate54 as enamel,collar54,deck54,track54} from './service54'
import {garden} from './abyss'
import {reef} from './morphology'
export const berthOffset=1.79
const widthScale=.743
const P=Math.PI,S=T.MathUtils.smoothstep,hot='#ff9846',light='#dbffff',safe='#5cfaeb'
const orange=new T.MeshStandardMaterial({color:0xe26127,metalness:.36,roughness:.37})
const steelBlue=new T.MeshStandardMaterial({color:0x375066,roughness:.26,metalness:.55})
const glass=new T.MeshPhysicalMaterial({color:0x7acdff,metalness:.39,roughness:.14,transparent:true,opacity:.18,depthWrite:false})
const green=new T.MeshPhysicalMaterial({color:0x699343,emissive:0x13270d,clearcoat:1,roughness:.18})
const blue='#61ddff'
export function chassis(g,id){
 const a=at(g,0,.308,0)
 bevel(a,black,0,.56,0,1.78,1.085,1.238,.093)
 bevel(a,ceramic,0,.56,0,1.691,1.109,1.284,.069)
 for(const y of [.061,1.096]){
  bevel(a,alloy,0,y,0,1.829,.132,1.326,.039)
  bevel(a,black,0,y-.019,0,1.839,.038,1.338)
 }
 for(const s of [-1,1]){
  const p=at(a,0,0,s*.634,s===1?0:P)
  for(const k of [-1,1]){
   bevel(p,enamel,k*.73,.563,0,.189,.896,.105,.027)
   for(let j=0;j<6;j++)box(p,alloy,k*.73,.331+j*.069,.054,.107,.027,.01)
   for(const y of [.169,.913]){
    bevel(p,orange,k*.73,y,.053,.163,.146,.069)
    bevel(p,black,k*.73,y,.083,.083,.096,.041)
    tube(p,steel,k*.73,y,.106,.038,.027,.038).rotation.x=P/2
   }
  }
  bevel(p,steelBlue,0,.574,.021,1.188,.578,.056)
  print(p,'❄',-.388,.591,.052,.349,.36,ice,'#102c3b')
  print(p,'MED   /   0'+id,.194,.649,.052,.649,.177,light,'#102c3b')
  print(p,'设定温度   /   − 86°C',.188,.491,.052,.635,.091,ice,'#102c3b')
  for(let j=0;j<40;j++)box(p,black,j*.011-.216,.217,.014,.002+(j*j%5)*.001,.068,.013)
  box(p,safe,0,.927,.02,.822,.015,.012)
  const e=at(a,.88*s,0,0,s*P/2)
  bevel(e,enamel,0,.558,0,1.068,.849,.078)
  for(let j=0;j<9;j++)box(e,steel,0,.241+j*.051,.046,.932,.023,.029)
  bevel(e,ceramic,0,.817,.059,.958,.209,.059)
  print(e,'E9   /   CRYO    0'+id,0,.817,.094,.791,.116,'#0a2036')
  bevel(a,enamel,.658*s,1.177,0,.172,.041,1.2)
 }
 for(let j=-3;j<=3;j++)box(a,steelBlue,0,1.165,j*.142,1.08,.016,.033)
 if(id===7){
  print(a,'GEO   /   07-A',0,1.182,0,.681,.194,amber,'#152633').rotation.x=-P/2
 }
 flatten(a)
}
function sled(g){
 bevel(g,black,0,.126,0,2.15,.202,1.58,.066)
 bevel(g,alloy,0,.253,0,2.068,.104,1.509,.036)
 for(let s of [-1,1]){
  for(let x of [-.911,.911])for(let j=0;j<3;j++)tube(g,j===1?steel:black,x,.147,s*(.693+.054*j),.264,.056,.264).rotation.x=P/2
  box(g,amber,0,.171,s*.795,.861,.023,.012)
  bevel(g,enamel,s*.933,.318,0,.211,.075,1.327)
  for(let j=-3;j<=3;j++)tube(g,steel,s*.933,.36,.176*j,.064,.012,.064)
 }
 flatten(g)
}
function racks(p,x,s,n){
 const bay=at(p,x,0,3.399*s,s>0?P:0)
 bevel(bay,enamel,0,1.938,0,2.015,3.886,.373,.046)
 for(let k of [-1,1]){
  bevel(bay,alloy,.93*k,1.986,.229,.106,3.656,.328)
  box(bay,ice,.931*k,2.159,.398,.016,2.708,.009)
  for(let j=0;j<8;j++)box(bay,black,.928*k,.37+.084*j,.397,.068,.033,.012)
 }
 if(n%3===0){
  for(let j=-2;j<=2;j++){
   let a=at(bay,j*.328,0,.369)
   tube(a,j%2?black:alloy,0,1.822,0,.306,2.893,.306)
   for(const y of [.581,1.509,2.725,3.114])tube(a,y===2.725?orange:steel,0,y,0,.336,.114,.336)
   tube(a,ice,0,2.59,0,.313,.031,.313)
   pipe(a,black,[[0,3.206,0],[0,3.49,.026],[-.161,3.711,.09],[-.19,3.871,.252]],.041)
  }
  for(let y of [1.027,2.257])bevel(bay,ceramic,0,y,.58,1.803,.201,.106)
 }else{
  for(let j=0;j<5;j++){
   const k=at(bay,0,.532+.618*j,.239)
   bevel(k,black,0,0,0,1.663,.571,.263,.033)
   bevel(k,(n+j)%4===0?alloy:ceramic,0,0,.112,1.581,.471,.097)
   for(let b of [-1,1]){
    bevel(k,enamel,.572*b,0,.17,.312,.263,.066)
    for(let i=0;i<4;i++)box(k,steel,.572*b,-.066+i*.047,.207,.258,.023,.017)
   }
   bevel(k,black,0,0,.166,.57,.214,.048)
   box(k,j===3&&n===4?hot:safe,.165,.014,.195,.104,.028,.013)
   for(let i=-4;i<=4;i++)box(k,steel,-.106+.036*i,0,.195,.02,.081,.012)
  }
  face(bay,glass,0,1.753,.489,1.744,3.18)
 }
 box(bay,black,0,3.587,.411,1.593,.199,.068)
 for(let i=0;i<7;i++)box(bay,i===n%7?hot:ice,.071*i-.197,3.588,.449,.045,.091,.008)
}
export function transfer(root){
 const g=at(root,0,8,-8.7),f=at(g,0,0,0)
 // Recessed gate at the east side of the optical ring.
 const port=at(g,22.97,0,0,-P/2)
 const border=at(port,0,0,0)
 for(let k of [-1,1]){
  bevel(border,enamel,1.344*k,1.681,0,.588,3.39,.932)
  bevel(border,ceramic,1.204*k,1.58,.428,.281,3.01,.189)
  box(border,safe,1.202*k,1.478,.529,.041,2.166,.011)
  box(border,alloy,1.118*k,1.362,-.322,.112,2.653,.149)
 }
 bevel(border,alloy,0,2.973,.055,2.904,.806,1.033)
 print(border,'C 08    /    冷链转运',0,2.895,.579,1.985,.219,ice,'#071525')
 box(border,whiteColor,0,2.511,0,1.973,.044,.417)
 flatten(border)
 const leaf=at(port,0,0,0)
 bevel(leaf,steelBlue,0,1.327,0,2.17,2.632,.272,.055)
 for(let k of [-1,1]){
  const a=at(leaf,0,0,0,k>0?0:P)
  for(let i of [-1,1]){
   bevel(a,ceramic,.812*i,1.34,.134,.417,2.481,.113,.031)
   for(let j=0;j<11;j++)box(a,alloy,.812*i,.362+j*.048,.199,.281,.022,.013)
   box(a,hot,.598*i,1.678,.147,.021,1.164,.022)
  }
  bevel(a,black,0,1.486,.139,1.113,1.183,.053)
  print(a,'❄',0,1.694,.172,.846,.547,ice)
  print(a,'转运闸    /   08',0,1.272,.173,.973,.155,light)
  print(a,'COLD  CHAIN',0,1.084,.173,.941,.082,amber)
 }
 flatten(leaf)
 box(f,black,33,-.131,0,20.5,.241,7.3)
 for(let k=-3;k<=3;k++)for(let j=0;j<18;j++){
  const a=at(f,23.502+j*1.072,0,k*1.023)
  bevel(a,Math.abs(k)===2?enamel:deck54,0,-.043,0,1.062,.084,1.012,.011)
  for(const h of [-1,1])box(a,black,.412*h,.001,.421,.043,.004,.043)
  if(k===0&&j%3===0)for(const s of [-1,1])box(a,ice,.023,.005,.123*s,.049,.004,.296).rotation.y=-s*.572
 }
 for(let s of [-1,1]){
  box(f,black,32.72,2.35,3.681*s,19.61,4.754,.23)
  box(f,alloy,32.684,4.132,s*2.477,19.567,.219,2.823)
  for(let k of [.917,1.93])tube(f,k===.917?steel:enamel,32.744,.006,k*s,.032,19.523,.032).rotation.z=P/2
  for(let j=0;j<9;j++){
   const x=24.437+2.076*j
   racks(f,x,s,j+(s>0?1:0))
   const a=at(f,x,0,1.921*s)
   for(let k of [-1,1]){
    tube(a,alloy,0,3.864,k*.39,.168,2.096,.168).rotation.z=P/2
    tube(a,black,.83,3.864,k*.39,.199,.113,.199).rotation.z=P/2
   }
   bevel(a,black,0,3.938,0,2.019,.157,.484)
   box(a,j%3===1?hot:light,0,3.847,0,1.818,.049,.217)
   box(a,j%3===1?hot:ice,0,.006,0,1.964,.006,.022)
  }
  for(let x of [26.46,32.68,38.91]){
   const a=at(f,x,0,2.652*s)
   bevel(a,alloy,0,1.664,0,.328,3.318,.482,.053)
   box(a,black,0,1.647,-s*.222,.209,2.672,.147)
   box(a,ice,0,1.622,-s*.30,.044,2.258,.016)
   bevel(a,ceramic,0,3.355,-s*.371,.289,1.365,.383).rotation.x=-s*.759
   bevel(a,enamel,0,.28,0,.614,.571,.711)
  }
 }
 track54(f,32.709,0,P/2,18.946,.022,1.47)
 for(const x of [25.478,31.643,37.901])collar54(f,x,0,P/2,4.856,3.746,'C 08    /    TRANSFER')
 const flaps=[]
 for(let j=0;j<9;j++){
  const x=24.437+2.076*j
  const a=at(f,x,4.023,0),open=[1,3,5,6,7].includes(j)
  if(!open)box(a,enamel,0,.017,0,2.095,.141,2.208)
  else{
   box(a,black,0,2.9,0,2.246,.15,2.224)
   for(let s of [-1,1]){
    box(a,black,s*1.049,1.4,0,.082,2.86,2.234)
    box(a,black,0,1.4,s*1.109,2.134,2.86,.06)
    for(let j=0;j<5;j++)box(a,enamel,s*.984,.22+j*.43,0,.159,.119,2.171)
   }
   const l=at(g,x-1,4.016,0)
   for(let i=0;i<14;i++)box(l,steel,.113+.138*i,0,0,.092,.064,2.19)
   for(let s of [-1,1])bevel(l,enamel,1,0,s*.979,2.021,.122,.153)
   flatten(l);flaps.push(l)
   for(let i=0;i<13;i++){
    let z=Math.cos(i*2.28)*.85
    pipe(f,green,[[.495+x,4.02,z],[x+.885,3.927,z+.04],[x+1.137,3.932,z+.08],[x+1.301,3.944,z+.17]],.014+.012*(i%3))
   }
  }
  box(a,black,-.996,-.037,0,.114,.153,2.371)
  if(!open)for(let k=-4;k<=4;k++)box(a,black,0,-.067,k*.189,1.63,.046,.119)
 }
 for(let j=0;j<5;j++){
  const x=25.84+j*3.647
  lamp(f,j%2?0xff7746:0xb3e7ff,x,3.465,j%2?1.269:-1.269,10.3,5.53)
  glow(f,j%2?0xff9847:0xb7ebff,x,3.782,1.951,2.13,.528,.36)
 }
 // Airlock to the automatic freight dock, with a second seal behind it.
 const dock=at(f,42.18,0,0,-P/2)
 for(let k of [-1,1]){
  bevel(dock,enamel,k*2.817,2.11,0,2.443,4.274,.47)
  bevel(dock,ceramic,k*1.795,1.588,.24,.339,3.196,.32)
  for(let j=0;j<11;j++)box(dock,hot,k*1.792,.359+.218*j,.404,.219,.047,.013)
 }
 bevel(dock,enamel,0,3.401,0,3.325,1.715,.55)
 print(dock,'04    /    主舰桥通道',0,2.99,.29,2.884,.323,ice,'#102331')
 const end=at(g,42.131,0,0,-P/2)
 bevel(end,steelBlue,0,1.31,0,3.275,2.687,.207)
 for(const s of [-1,1]){
  bevel(end,alloy,s*.739,1.312,.128,1.411,2.469,.059)
  for(let j=0;j<9;j++)box(end,enamel,s*.743,.283+j*.079,.158,1.102,.041,.009)
 }
 print(end,'E9  /  04',0,1.596,.174,1.719,.394,ice,'#052235')
 flatten(end)
 const past=at(g,0,0,0),ship=at(past,45.744,0,0,-P/2)
 for(let s of [-1,1]){
  box(ship,steel,s*1.693,1.414,1.729,.158,2.865,4.417)
  box(ship,black,0,s>0?2.735:-.054,1.729,3.391,.099,4.417)
  for(let i=0;i<5;i++){
   let z=i*.803
   bevel(ship,enamel,s*1.514,1.414,z,.275,2.74,.229)
   box(ship,light,s*1.37,1.532,z,.021,1.422,.044)
  }
 }
 bevel(ship,ceramic,0,1.412,0,3.198,2.835,.277)
 bevel(ship,enamel,0,1.882,.142,2.895,1.032,.073)
 print(ship,'01   /   救生舱',0,2.043,.187,2.639,.422,light,'#0b2639')
 print(ship,'NEW EARTH    +    设备夹层',0,1.679,.19,2.608,.196,ice,'#0b2639')
 flatten(past)
 const load=at(g,40.137,0,-berthOffset,-P/2),cold=at(load,0,0,0)
 // Both carriers fit the same rails. Keep the entire moving cart inside
 // the central corridor before lowering it or advancing toward the gate.
 const six=at(g,40.137,.097,berthOffset,-P/2)
 load.scale.x=six.scale.x=widthScale
 six.name='MED 06';load.name='MED 07'
 sled(six);chassis(six,6)
 flatten(six)
 for(let i=0;i<2;i++){
  const k=at(f,40.137,0,(i?1:-1)*berthOffset,-P/2)
  k.scale.x=widthScale
  bevel(k,enamel,0,.048,0,2.198,.091,1.688)
  for(const s of [-1,1]){
   box(k,i?ice:amber,.997*s,.099,0,.043,.012,1.486)
   for(let j=0;j<7;j++)box(k,alloy,.789*s,.098,-.627+j*.207,.283,.021,.103)
  }
  bevel(k,black,0,.173,.817,1.933,.23,.083)
  print(k,'❄    0'+(i?6:7)+'     /     '+(i?'在位':'空位'),0,.179,.862,1.552,.145,i?ice:amber,'#092133')
  ao(k,0,.003,0,3.14,2.673)
  if(!i){
   print(k,'❄   07    /    MED',0,.099,0,1.127,.254,amber,'#10212e').rotation.x=-P/2
   for(let x of [-.445,.445])for(let j=-3;j<=3;j++)box(k,alloy,x,.099,.234+j*.026,.123,.011,.009)
  }

 }
 sled(cold);chassis(cold,7)
 const roots=at(cold,0,.308,0)
 const web=filament(roots,[[.273,.062,.668],[.289,.131,.686],[.346,.209,.695],[.33,.268,.704],[.355,.311,.696],[.417,.334,.716],[.433,.418,.705],[.388,.511,.704],[.406,.564,.702],[.382,.603,.697],[.444,.647,.704],[.487,.667,.693],[.504,.751,.701]],.024,'case',66)
 const split=filament(roots,[[.349,.289,.702],[.278,.296,.697],[.251,.339,.709],[.196,.382,.694],[.177,.474,.697],[.202,.533,.701]],.013,'case',46)
 const shine=glow(roots,0x82efff,.359,.367,.723,.251,.25,.72)
 const dirty=at(g,0,0,0)
 for(let [x,s] of [[30.45,1],[35.274,-1],[36.99,1]]){
  const b=at(dirty,x,2.992,s*2.77,s===1?P:0)
  b.scale.set(.619,.502,.412);reef(b,1.291)
  for(let i=0;i<6;i++)garden(dirty,x+.578*Math.sin(i),3.09+.34*Math.cos(i),s*2.61,.124+.062*(i%3),true).rotation.y=s>0?P:0
  spatter(dirty,x,.011,s*1.79,Math.floor(x)%4,2.78,2.04,.123*x)
  spatter(dirty,x+.48,.012,s*1.35,4+(s>0?1:0),.84,2.73,-s*.62)
 }
 flatten(f)
 return {g,f,leaf,flaps,draw(t,state,opening,movie,gate,feed){
  const rewind=movie>=0
  dirty.visible=!rewind
  leaf.position.y=2.696*opening
  load.visible=past.visible=rewind||feed
  end.position.y=2.842*(rewind?S(movie,2.21,4.096):gate)
  load.position.z=-berthOffset*(1-S(movie,2.146,4.105))
  load.position.y=.104-.096*S(movie,4.115,4.711)
  load.position.x=40.137+4.11*S(movie,4.745,9.723)
  const alive=rewind||feed
  const clock=feed?t:movie
  web(alive?feed?1:.532+.412*S(movie,2,14):0,clock)
  split(alive?feed?1:S(movie,4.47,13.66):0,clock)
  shine.visible=alive
  shine.material.opacity=.142+.74*Math.exp(-((clock%.82-.367)**2)*141)
  if(feed)load.position.set(44.247,.012+.003*Math.cos(t*7.66),0)
 }}
}
const whiteColor=light
