import {salon} from './salon'
import {verse} from './verse'
import * as T from 'three'
import {at,bevel,flatten,face,print,pipe,lamp,rand,steel,brass,black,cream,dark,amber,ice,oak,leather,fabric,ao,led} from './atelier'
import {box,tube,orb,glow,texture,V} from './art'
import {chair} from './mess'
import {finish} from './materials'
import {emblem} from './brand'
const P=Math.PI
export function hatch(s){
 let frame=at(s,4.6,0,-1.25,P/2)
 const wings=[]
 for(let sign of [-1,1]){
  const wing=at(frame,0,0,0)
  wings.push(wing)
  bevel(wing,black,0,1.283,0,1.01,2.6,.151,.048)
  for(let side of [-1,1]){
   let skin=at(wing,0,0,0,side===1?0:P)
   const k=sign*side
   bevel(skin,steel,.018*k,1.37,.073,.908,2.29,.068,.052)
   bevel(skin,side<0?oak:fabric,.014*k,1.33,.098,.792,1.966,.052,.035)
   for(let y of [.235,2.339])bevel(skin,black,0,y,.111,.923,.148,.056,.029)
   for(let o of [-1,1]){
    bevel(skin,black,k*.316,1.34+o*.49,.144,.159,.849,.065,.025)
    box(skin,amber,k*.316,1.34+o*.49,.178,.023,.614,.006)
    box(skin,brass,k*.396,1.311,.147,.011,1.911,.01)
   }
   bevel(skin,black,-k*.442,1.3,.134,.117,2.36,.081)
   for(let y of [.38,2.17])for(let j=0;j<5;j++)box(skin,brass,k*(j-2)*.095,y,.148,.038,.108,.013).rotation.z=.52
   for(let j=0;j<6;j++)box(skin,steel,0,.58+j*.034,.142,.368,.015,.026)
   bevel(skin,black,.032*k,1.512,.136,.468,.691,.054)
   print(skin,k===1?'老方':'E9',.032*k,1.578,.17,.384,.3,'#f9e4ba')
   print(skin,k===1?'CTO  /  首席技术官':'易玖智能科技',.032*k,1.366,.17,.429,.073,ice)
   for(let y of [.813,1.978])for(let x of [-.205,.201])tube(skin,brass,x,y,.129,.028,.011,.028).rotation.x=1.57
  }
  flatten(wing)
  const b=at(frame,0,0,0,sign<0?P:0)
  bevel(b,black,-1.084,1.431,.273,.164,.396,.114)
  box(b,ice,-1.084,1.521,.333,.109,.028,.01)
  print(b,'ID',-1.084,1.398,.333,.119,.075,ice)
 }
 for(let i=0;i<6;i++)box(frame,i%2?black:steel,0,.009,-.147+i*.052,1.957,.012,.048)
 return u=>wings.forEach((w,i)=>{w.position.x=(i?1:-1)*(.504+u*1.008)})
}
export function seat(p,x,z,r){
 let g=at(p,x,0,z,r-.17)
 chair(g,0,0,1,0)
 ao(g,0,.013,0,1.33,1.23)
 return g
}
export function pack(g,x,y,z){
 let p=at(g,x,y,z)
 const paper=texture(684,780,(c,w,h)=>{
  const ink=c.createLinearGradient(0,0,w,h),gold=c.createLinearGradient(0,h,w,0)
  for(const [n,t] of [[0,'#081429'],[.41,'#143954'],[.66,'#0b223a'],[1,'#06172b']])ink.addColorStop(n,t)
  for(const [n,t] of [[0,'#aa6730'],[.3,'#ffe3a5'],[.54,'#d09a54'],[.82,'#fff1c6'],[1,'#a36631']])gold.addColorStop(n,t)
  c.fillStyle=ink;c.fillRect(0,0,w,h)
  c.strokeStyle=gold;c.lineWidth=7;c.strokeRect(17,13,w-34,h-26)
  c.lineWidth=2;c.strokeRect(30,25,w-60,h-50)
  c.save();c.beginPath();c.rect(32,25,w-64,554);c.clip()
  c.translate(342,239);c.strokeStyle=gold
  for(let j=0;j<61;j++){
   c.beginPath();c.ellipse(0,0,245+1.83*j,132+12*Math.sin(j*.22),j*.015-.94,0,2*P)
   c.globalAlpha=.26+.21*Math.cos(j*.27);c.stroke()
  }
  c.globalAlpha=1
  for(let j=0;j<9;j++){
   const a=j*2*P/9;c.fillStyle=gold
   c.beginPath();c.arc(198*Math.cos(a),166*Math.sin(a),j%3?4:9,0,2*P);c.fill()
  }
  c.textAlign='center';c.fillStyle=gold
  c.font='bold italic 199px Georgia';c.fillText('E9',-7,66)
  c.font='bold 29px Georgia';c.fillText('N E W   E A R T H',0,-166)
  c.font='bold 54px Microsoft YaHei';c.fillText('星    轨',0,238)
  c.font='bold 25px Georgia';c.fillText('O R B I T      /      0 9',0,298)
  c.restore()
  c.fillStyle='#050c16';c.fillRect(32,578,w-64,173)
  c.fillStyle=gold;c.fillRect(32,578,w-64,5);c.textAlign='center'
  c.font='bold 61px Microsoft YaHei';c.fillText('吸烟有害健康',342,686)
  c.font='22px Georgia';c.fillText('20     /     F I L T E R     C I G A R E T T E S',342,730)
 })
 const blue=finish(0x0c2033,'paint')
 bevel(p,blue,0,.013,.012,.064,.025,.072,.0022)
 const body=face(p,new T.MeshStandardMaterial({map:paper,metalness:.25,roughness:.34}),0,.0259,.0119,.063,.071)
 body.rotation.x=-P/2
 for(const k of [-1,1]){
  box(p,brass,k*.031,.013,.019,.002,.023,.002)
  print(p,'E 9     /     O R B I T',k*.0322,.013,.011,.053,.007,'#ffe2a0','',k*P/2)
 }
 const lid=at(p,0,.001,-.024)
 bevel(lid,blue,0,.012,-.012,.065,.024,.024,.0022)
 for(const z of [-.002,-.022])box(lid,brass,0,.025,z,.063,.001,.001)
 print(lid,'E9   ·   星 轨',0,.0251,-.012,.044,.009,'#ffe19b').rotation.x=-P/2
 box(lid,brass,0,.012,.0001,.058,.018,.0004)
 print(lid,'E 9',0,.012,.0004,.032,.012,'#121d2c').rotation.z=P
 let tin=new T.MeshStandardMaterial({color:0xc1b9aa,roughness:.28,metalness:.84,side:T.DoubleSide})
 for(let k of [-1,1]){
  let sheet=new T.PlaneGeometry(.022,.026,9,7),v=sheet.attributes.position
  for(let i=0;i<v.count;i++)v.setZ(i,.003*rand())
  sheet.computeVertexNormals()
  let a=new T.Mesh(sheet,tin);p.add(a);a.position.set(k*.019,.015,-.023);a.rotation.x=-1.37
 }
 box(p,dark,0,.015,-.0242,.034,.017,.001)
 p.userData.lid=lid
 return p
}
export function letter(p,x,z,angle,poem=false){
 const a=at(p,x,.809,z,angle)
 for(let i=0;i<3;i++){
  const map=texture(600,840,(c,w,h)=>{
   c.fillStyle=i===2?'#eee3c9':'#d4c7a9';c.fillRect(0,0,w,h)
   for(let i=0;i<16500;i++){c.fillStyle=i%2?'#fffcee32':'#391c0b0c';c.fillRect(rand()*w,rand()*h,2+rand()*4,1)}
   c.strokeStyle='#8898a477';c.lineWidth=1.2
   for(let y=178;y<799;y+=42){c.beginPath();c.moveTo(47,y);c.lineTo(553,y);c.stroke()}
   if(poem){
    c.fillStyle='#42322b';c.font='italic 36px Georgia';c.fillText('The last light',55,109)
    c.font='30px KaiTi,serif';verse.map(v=>v[1]).forEach((line,i)=>c.fillText(line,59+i*2,248+i*82))
    c.font='italic 26px Georgia';c.fillText('Fang',447,580)
    c.lineWidth=1.8;c.beginPath();c.moveTo(63,269);c.quadraticCurveTo(234,267,358,272);c.stroke()
   }else{
    emblem(c,46,43,72)
    c.fillStyle='#222933';c.font='bold 23px Arial';c.fillText('NEW EARTH     /     RESEARCH',141,81)
    c.font='19px Microsoft YaHei';c.fillText('新地球号    航行记录     ·     09',143,113)
    for(let j=0;j<13;j++){
     c.font='17px monospace'
     c.fillText(String(5+j).padStart(2,'0')+'    '+['PORT    THERMAL','RELAY   UPLINK','DRIVE   TEST','CABIN   AIRLOCK'][j%4]+'        '+(8+rand()*22).toFixed(3)+'   OK',61,205+42*j)
    }
    c.strokeStyle='#913131';c.lineWidth=3;c.beginPath();c.arc(442,677,53,0,P*2);c.stroke()
    c.font='bold 21px Arial';c.fillStyle='#983c29';c.fillText('E9   /  09',405,683)
   }
  })
  let geo=new T.PlaneGeometry(.216,.301,15,18),v=geo.attributes.position
  for(let j=0;j<v.count;j++)v.setZ(j,.00039*Math.cos(37*v.getX(j))+.005*Math.pow(Math.max(0,(v.getX(j)-v.getY(j)-.145)*8),3))
  geo.computeVertexNormals()
  const o=new T.Mesh(geo,new T.MeshStandardMaterial({side:T.DoubleSide,map,roughness:.8}))
  a.add(o);o.rotation.set(-P/2,0,(i-1)*.099);o.position.set((i-1)*.016,.00185*i,(i-1)*.007)
 }
 ao(a,0,-.003,0,.414,.535)
}
export function trim(p){
 // Adapt the pleated shades, maple wall inlays and pinched cushions of cadread/gallery.js.
 for(let x of [-3.68,3.923]){
  let a=at(p,x,0,-3.296)
  bevel(a,black,0,1.613,0,.537,2.78,.259,.083)
  for(let j=-3;j<=3;j++)bevel(a,j===0?brass:oak,j*.067,1.624,.145,.045,2.17,.059,.009)
  for(let y of [.73,2.461]){
   bevel(a,steel,0,y,.141,.569,.127,.131,.023)
   box(a,amber,0,y,.216,.272,.017,.012)
  }
 }
 for(let x of [-1.52,1.52]){
  const g=at(p,x,3.102,.84)
  box(g,steel,0,0,0,.127,.191,4.483)
  for(let i=0;i<13;i++){
   box(g,black,0,-.076,i*.325-1.98,.149,.094,.067)
   box(g,brass,0,-.125,i*.325-1.98,.063,.009,.031)
  }
 }
 salon(p)
 const lampG=at(p,-3.026,0,-2.863)
 tube(lampG,black,0,.06,0,.479,.119,.479)
 tube(lampG,brass,0,.863,0,.039,1.654,.039)
 for(let y of [.11,1.367,1.602])tube(lampG,brass,0,y,0,.141,.039,.141)
 const shade=new T.CylinderGeometry(.204,.293,.42,144,6,true)
 let v=shade.attributes.position
 for(let i=0;i<v.count;i++){let u=1+.04*Math.cos(72*Math.atan2(v.getX(i),v.getZ(i)));v.setX(i,v.getX(i)*u);v.setZ(i,v.getZ(i)*u)}
 shade.computeVertexNormals()
 let lampMesh=new T.Mesh(shade,new T.MeshStandardMaterial({color:0xe1a264,emissive:0x93603d,side:T.DoubleSide}))
 lampG.add(lampMesh);lampMesh.position.y=1.63
 for(let k of [-1,1])box(lampG,brass,0,1.63+.21*k,0,1,1,1,new T.TorusGeometry(k>0?.204:.291,.009,6,48)).rotation.x=P/2
 lamp(lampG,0xffb86c,0,1.35,0,1.62,3)
 glow(lampG,0xffbb73,0,1.549,.314,1.38,1.449,.29)
 for(let y of [.076,.158])box(p,brass,-.017,y,3.274,8.281,.014,.018)
}

