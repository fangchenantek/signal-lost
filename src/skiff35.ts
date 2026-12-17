import * as T from 'three'
import {V,box,tube,glow} from './art'
import {finish} from './materials'
import {beverage} from './cola'
import {at,bevel,print,pipe,flatten,steel,black,ice,amber,brass,cream} from './atelier'
const P=Math.PI,shell=new T.MeshStandardMaterial({color:0xcbdbde,metalness:.38,roughness:.39}),trim=new T.MeshStandardMaterial({color:0xd75521,metalness:.37,roughness:.42}),metal=new T.MeshStandardMaterial({color:0x354657,metalness:.53,roughness:.41}),rubber=finish(0x131b29),white='#f0fffd',orange='#ff8d3a'
const glass=new T.MeshPhysicalMaterial({color:0x297389,transparent:true,opacity:.31,roughness:.12,metalness:.4,clearcoat:1,side:T.DoubleSide,depthWrite:false})
export function strut(g,m,a,b,r){
 const p=new V(...a),v=new V(...b).sub(p),d=v.length()
 p.addScaledVector(v,.5)
 const o=tube(g,m,p.x,p.y,p.z,r,d,r)
 o.quaternion.setFromUnitVectors(new V(0,1,0),v.normalize())
 return o
}
function loft(g,m,sections){
 const profile=[[-.72,1],[-1,.48],[-1,-.31],[-.63,-1],[.63,-1],[1,-.31],[1,.48],[.72,1]]
 const v=[],uv=[],ix=[]
 const point=([z,x,y,w,h],[u,t])=>[x+u*w,y+t*h,z]
 for(let i=0;i<sections.length-1;i++)for(let j=0;j<8;j++){
  const n=(j+1)%8,k=v.length/3
  for(const [a,b] of [[i,j],[i,n],[i+1,n],[i+1,j]])v.push(...point(sections[a],profile[b]))
  ix.push(k,k+1,k+2,k+2,k+3,k);uv.push(0,0,1,0,1,1,0,1)
 }
 for(let f of [0,1]){
  let k=v.length/3
  for(let a of profile){v.push(...point(sections[f?sections.length-1:0],a));uv.push(...a)}
  for(let i=2;i<8;i++)ix.push(k,k+i-f,k+i-1+f)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals()
 g.add(new T.Mesh(geo,m))
}
function collar(g,m,z,r,d,w=1){
 const o=box(g,m,0,0,z,1,1,1,new T.CylinderGeometry(r,r*w,d,24))
 o.rotation.x=P/2
}
export function ship(p){
 const g=at(p,0,1.43,11.18,P/2),h=at(g,0,0,0)
 loft(h,rubber,[[-3.49,0,.06,.86,.62],[-2.9,0,.02,1.024,.75],[-.15,0,-.22,1,.51],[2.38,0,-.28,.94,.408],[3.91,0,-.31,.36,.155]])
 loft(h,metal,[[-3.21,0,.12,.92,.7],[-2.83,0,.17,1.16,.87],[-.76,0,.18,1.174,.834],[.36,0,.11,.98,.73]])
 loft(h,shell,[[-3.076,0,.61,.88,.396],[-2.473,0,.651,.975,.546],[-.862,0,.715,.931,.425],[.422,0,.658,.687,.379]])
 loft(h,trim,[[-1.43,0,.72,.974,.488],[-1.16,0,.72,.971,.48]])
 loft(h,shell,[[2.14,0,-.071,.891,.32],[2.52,0,-.094,.963,.342],[3.75,0,-.19,.535,.223],[4.16,0,-.241,.32,.131]])
 loft(h,metal,[[2.52,0,.219,.51,.096],[3.49,0,.035,.338,.091],[3.979,0,-.096,.223,.061]])
 for(const s of [-1,1]){
  const side=at(g,0,0,0)
  side.scale.x=s
  loft(side,shell,[[-3.064,.983,.032,.15,.398],[-2.713,1.084,.057,.175,.51],[-1.786,1.083,.086,.182,.518]])
  loft(side,trim,[[-1.745,1.084,.086,.175,.518],[-1.46,1.084,.083,.175,.517]])
  loft(side,shell,[[-1.431,1.059,.083,.206,.517],[-.282,1.039,.096,.226,.534],[.622,.92,.048,.152,.374]])
  loft(side,shell,[[.313,.856,-.24,.209,.367],[.83,.877,-.224,.164,.317],[2.398,.793,-.22,.178,.367],[3.57,.482,-.224,.166,.179]])
  loft(side,metal,[[.452,1.02,-.21,.041,.206],[2.31,.943,-.18,.078,.258],[2.91,.827,-.171,.034,.147]])
  loft(side,trim,[[2.415,.897,-.232,.109,.315],[2.599,.858,-.226,.117,.292]])
  for(let j=0;j<8;j++){
   bevel(side,rubber,1.272,.035,-2.632+.104*j,.023,.384,.06,.007).rotation.x=-.28
   box(side,steel,1.286,.07,-2.632+.104*j,.017,.265,.012).rotation.x=-.28
  }
  for(let j=0;j<10;j++)tube(side,black,1.273,.28,-1.368+j*.11,.036,.029,.036).rotation.z=P/2
  for(let j=0;j<5;j++)box(side,j?steel:orange,1.036,-.196,1.97+.066*j,.016,.162,.036).rotation.x=.31
  for(let y of [.49,.62])pipe(side,y>.5?black:brass,[[1.071,y,-2.96],[1.21,y,-2.71],[1.21,y,-.22],[.939,y-.094,.281]],.024)
  loft(side,metal,[[-3.156,1.99,-.273,.26,.092],[-2.477,1.525,-.291,.831,.21],[-.915,1.407,-.246,.737,.161],[.512,1.037,-.185,.141,.1]])
  const pod=at(side,1.947,-.179,-1.936)
  collar(pod,black,-.196,.47,1.944)
  collar(pod,steel,-1.291,.43,.461,1.19)
  for(let j=0;j<7;j++)collar(pod,j===1?ice:j===6?trim:metal,-1.482+j*.088,.527-j*.009,.044)
  collar(pod,black,-1.55,.45,.04);collar(pod,ice,-1.574,.376,.019);collar(pod,metal,-1.59,.341,.02)
  for(let j=0;j<12;j++){
   const a=j*P/6
   bevel(pod,steel,.457*Math.sin(a),.457*Math.cos(a),-.691,.09,.089,.592).rotation.z=-a
  }
  loft(pod,shell,[[-.396,0,0,.505,.504],[.62,0,.044,.457,.459],[1.316,-.13,.046,.278,.292]])
  loft(pod,trim,[[.274,0,.043,.485,.488],[.46,0,.047,.481,.474]])
  for(const [z,r,m] of [[1.342,.273,black],[1.393,.217,ice],[1.412,.186,rubber]] as any[])collar(at(pod,-.13,.046,0),m,z,r,.041)
  for(let i=0;i<5;i++)box(pod,black,.493,.047,-.302+.105*i,.032,.25,.047).rotation.x=-.29
  loft(side,metal,[[-3.022,1.77,.206,.09,.129],[-2.962,2.027,.803,.089,.775],[-2.21,1.933,.807,.079,.782],[-1.3,1.881,.237,.077,.132]])
  bevel(side,trim,2.012,1.538,-2.606,.214,.121,.823)
  box(side,ice,2.113,1.554,-2.584,.023,.025,.507)
  for(const z of [-1.66,1.719]){
   const a=at(side,0,0,z)
   strut(a,black,[.54,-.4,0],[1.032,-1.25,-.23],.175)
   strut(a,steel,[.714,-.703,-.091],[1.032,-1.29,-.23],.106)
   strut(a,brass,[.61,-.496,.387],[.981,-1.19,-.206],.071)
   bevel(a,rubber,1.021,-1.303,-.19,.414,.181,.77)
   bevel(a,steel,1.016,-1.21,-.192,.346,.072,.551)
   tube(a,trim,1.061,-1.14,-.252,.187,.238,.187).rotation.z=P/2
  }
  for(let j=0;j<4;j++)bevel(side,j?ice:white,.769-.049*j,.019,3.123+.137*j,.098,.044,.078)
  // Engine service collars and fan, with a recessed hub.
  for(let i=0;i<14;i++){
   const a=i*P/7
   const vane=at(pod,-.13+.123*Math.cos(a),.046+.123*Math.sin(a),1.446)
   vane.rotation.z=a
   bevel(vane,steel,0,0,0,.147,.018,.041,.004).rotation.x=.6
  }
  collar(at(pod,-.13,.046,0),metal,1.454,.091,.044)
  collar(at(pod,-.13,.046,0),brass,1.481,.053,.017)
  for(let z of [-.436,-.303,.194,.582]){
   collar(pod,metal,z,.57,.071)
   collar(pod,steel,z-.013,.576,.016)
   for(let i=0;i<10;i++){
    const a=i*P/5
    bevel(pod,i===2?trim:rubber,.574*Math.cos(a),.574*Math.sin(a),z,.039,.084,.106,.007).rotation.z=a
   }
  }
  for(let j=0;j<3;j++){
   const y=.026+.047*j
   pipe(pod,j===0?brass:steel,[[.521,y,-.752],[.613,y,-.459],[.616,y,.437],[.542,y,.621],[.317,y,.894]],.014)
  }
  bevel(pod,rubber,.498,-.165,.008,.062,.14,.337)
  for(let j=0;j<4;j++)box(pod,j===3?amber:ice,.532,-.16,-.101+j*.071,.009,.056,.041)
  for(let i=0;i<4;i++)bevel(side,steel,2.096,.826+i*.058,-2.558,.021,.027,.414).rotation.x=.18
  for(let j=0;j<4;j++){
   const z=3.057+j*.14
   bevel(side,rubber,.844-.044*j,-.252,z,.061,.113,.098,.014).rotation.y=-.33
   bevel(side,j?steel:ice,.878-.044*j,-.252,z,.012,.037,.068,.005).rotation.y=-.33
  }
  for(let z of [-1.438,-.44,.098]){
   const a=at(side,1.027,.706,z)
   bevel(a,steel,0,0,0,.205,.063,.113,.021).rotation.z=-.54
   box(a,amber,.117,-.053,0,.024,.014,.047)
  }
  strut(side,black,[.853,.815,.018],[.775,.97,.542],.109)
  strut(side,steel,[.827,.911,.235],[.716,1.135,.832],.059)
  pipe(side,metal,[[.45,.912,-2.66],[.48,1.247,-2.349],[.48,1.273,-.716],[.48,1.087,.297]],.051)
  flatten(side)
 }
 const name=at(h,1.064,-.171,1.372,P/2)
 bevel(name,metal,0,.004,-.02,1.339,.412,.041,.017)
 print(name,'流   浪   号',0,.053,.005,.976,.266,white)
 print(name,'W A N D E R E R   •   S - 0 2',0,-.119,.005,.957,.087,ice)
 for(let s of [-1,1]){
  bevel(name,trim,.592*s,0,.009,.061,.327,.019,.007).rotation.z=.31
  for(let y of [-.14,.14])collar(at(name,s*.624,y,0),steel,.012,.014,.02)
 }
 print(h,'S-02',2.133,1.256,-2.558,.536,.184,white,'',P/2)
 print(h,'E9',1.278,.03,-.721,.536,.182,'#20344a','',P/2)
 for(const s of [-1,1]){
  const side=[[s*.593,1.106,-.22],[s*.729,1.193,.681],[s*.721,1.098,1.42],[s*.649,.239,2.57]]
  pipe(h,metal,side,.074);pipe(h,steel,side.map(([x,y,z])=>[x,y+.061,z]),.014)
  for(const k of [1,2])strut(h,metal,side[k],[s*.904,.083,k===1?.558:1.88],.077)
  if(s<0)box(h,glass,-.799,.554,1.164,.015,.908,1.11).rotation.z=-.184
 }
 loft(h,shell,[[.18,0,1.071,.646,.081],[.718,0,1.128,.757,.093],[1.428,0,1.038,.746,.077]])
 bevel(h,glass,0,.63,1.985,1.314,.021,1.431,.009).rotation.x=.635
 bevel(h,black,0,.46,.307,1.616,1.296,.153)
 const seat=at(g,0,-.123,.944)
 bevel(seat,black,0,.373,-.269,.676,1.056,.161,.079).rotation.x=-.165
 for(let j=0;j<7;j++)bevel(seat,metal,0,.174+j*.097,-.177-j*.014,.491,.091,.069)
 bevel(seat,rubber,0,.039,.005,.695,.165,.548,.071)
 for(const s of [-1,1])bevel(seat,trim,s*.224,.378,-.151,.05,.746,.054).rotation.x=-.16
 flatten(seat)
 const dash=at(h,0,.261,1.826,P)
 bevel(dash,metal,0,-.06,0,1.425,.469,.387,.057)
 for(let s of [-1,1]){
  bevel(dash,black,.48*s,.168,0,.421,.079,.331)
  for(let i=0;i<6;i++)box(dash,i%3?ice:amber,s*.458-.128+i*.051,.042,.201,.028,.018,.014)
  strut(dash,steel,[s*.264,-.23,.209],[s*.265,.026,.334],.052)
  bevel(dash,black,s*.269,.055,.345,.064,.148,.096)
  box(dash,orange,s*.268,.132,.357,.031,.006,.032)
 }
 beverage(dash,-.527,.208,.061)
 tube(dash,steel,-.385,.217,-.032,.125,.023,.125)
 tube(dash,black,-.385,.23,-.032,.094,.007,.094)
 const note=at(dash,.467,.22,.243);note.rotation.z=-.13
 print(note,'禁止开会    禁止加班',0,.033,0,.279,.071,'#472518','#ffce71')
 print(note,'禁止讨论工作！',0,-.037,0,.279,.074,'#472518','#ffce71')
 bevel(note,cream,0,.074,.003,.087,.031,.004,.001)
 for(let s of [-1,1]){
  bevel(dash,black,s*.546,-.117,.193,.299,.169,.044)
  for(let i=0;i<4;i++){
   collar(at(dash,s*.539+(i-1.5)*.067,-.109,0),steel,.235,.025,.044)
   collar(at(dash,s*.539+(i-1.5)*.067,-.109,0),i===1?amber:rubber,.258,.017,.011)
  }
 }
 const avionics=at(dash,0,.078,.215)
 bevel(avionics,rubber,0,0,0,.548,.342,.032)
 print(avionics,'S-02    /    手动驾驶',0,.106,.019,.482,.062,ice)
 const tests=[]
 for(let i=0;i<3;i++)tests.push(print(dash,['推进与导航       正常','独立供氧          正常','07 转运床       接口就绪'][i],0,.112-i*.066,.236,.454,.056,'#90fddd','#071821'))
 for(let j=0;j<2;j++){
  const a=at(h,.59-.23*j,-.268,3.574+.39*j,.865)
  bevel(a,black,0,0,0,.271,.134,.082)
  box(a,white,0,0,.043,.219,.039,.013)
 }
 flatten(h)
 return (t,fold)=>{
  for(let i=0;i<3;i++)tests[i].visible=t>.73+i*.67
  seat.rotation.x=-fold*1.33;seat.position.y=-.123-fold*.26
 }
}
