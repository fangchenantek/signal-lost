import * as T from 'three'
import {box,tube,orb,glow,texture,earth,V} from './art'
import {at,bevel,steel,black,ice,amber,pipe,print,face,flatten,brass} from './atelier'
import {alloy,enamel,ceramic} from './optics322'
const P=Math.PI,cyan='#5dedff',gold='#ffae53',ivory='#e7ffff'
const graphite=new T.MeshStandardMaterial({color:0x152435,metalness:.53,roughness:.29})
const hide=new T.MeshStandardMaterial({color:0x503126,roughness:.58})
const orange=0xd96224
function ring(p,m,x,y,z,r,d){
 const o=box(p,m,x,y,z,1,1,1,new T.TorusGeometry(r,d,8,56))
 return o
}
export function command(root,g,maps){
 const back=at(g,0,.824,.602)
 back.rotation.x=.108
 for(let s of [-1,1]){
  const strut=at(back,.402*s,.514,.152)
  bevel(strut,graphite,0,.016,0,.194,1.198,.237,.061)
  bevel(strut,alloy,0,.119,.104,.128,.838,.051)
  bevel(strut,black,0,.119,.13,.082,.562,.031)
  box(strut,gold,0,.176,.149,.026,.365,.014)
  for(let j=0;j<6;j++)bevel(strut,j===5?orange:steel,0,-.48+.034*j,.123,.174,.021,.033,.005)
  for(let y of [-.424,.434]){
   tube(strut,black,s*.074,y,.007,.21,.089,.21).rotation.z=P/2
   tube(strut,brass,s*.12,y,.007,.131,.029,.131).rotation.z=P/2
  }
  const wing=at(back,s*.418,1.063,-.053,-s*.51)
  bevel(wing,graphite,0,0,0,.239,.441,.344,.072)
  bevel(wing,hide,0,.009,-.151,.175,.362,.124,.054)
  box(wing,cyan,0,.084,.172,.119,.027,.015)
  pipe(back,brass,[[s*.395,.142,.281],[s*.438,.557,.276],[s*.356,1.129,.249],[s*.126,1.241,.176]],.018)
  pipe(g,steel,[[s*.223,.479,.574],[s*.355,.613,.873],[s*.51,.956,.701],[s*.509,1.18,.319]],.046)
  const arm=at(g,s*.454,1.173,.156,-s*.112)
  bevel(arm,hide,0,0,.134,.179,.081,.461,.036)
  bevel(arm,steel,0,.043,-.192,.173,.053,.189)
  for(let i=0;i<6;i++)bevel(arm,i===1?gold:i===3?cyan:black,(i%3-1)*.052,.077,-.211+.064*Math.floor(i/3),.04,.015,.042,.006)
 }
 bevel(back,graphite,0,1.121,.081,.79,.302,.232,.064)
 bevel(back,hide,0,1.087,-.116,.577,.312,.166,.057)
 print(back,'舰 长    /    CAPTAIN',0,1.144,.204,.62,.139,ivory,'#0c1521')
 bevel(back,graphite,0,.558,.247,.578,.821,.171,.064)
 bevel(back,alloy,0,.562,.346,.515,.662,.042)
 bevel(back,black,0,.562,.37,.456,.594,.027)
 for(let i=0;i<8;i++)bevel(back,steel,0,.339+i*.032,.395,.361,.016,.031,.006)
 for(let j=0;j<3;j++)bevel(back,j===0?gold:cyan,0,.646+j*.056,.391,.179+j*.061,.019,.012,.004)
 for(let y of [.367,.56,.741])ring(g,y===.56?gold:steel,0,y,.258,y===.741?.446:.525,.027).rotation.x=P/2
 for(let j=0;j<64;j++){
  const q=at(g,0,.309,0,j*P/32)
  box(q,j%4?steel:gold,0,.009,1.587,.042,.017,j%4?.108:.195)
 }
 print(g,'COMMAND   /   01',0,.323,1.284,.841,.172,amber).rotation.x=-P/2
 for(const s of [-1,1]){
  const side=at(g,s*1.517,1.527,-1.101,-s*.914)
  bevel(side,enamel,0,-.524,-.108,.301,1.117,.211,.06)
  bevel(side,graphite,0,0,0,1.013,.764,.139,.051)
  bevel(side,alloy,0,0,.07,.977,.703,.039)
  bevel(side,black,0,0,.094,.94,.664,.034)
  face(side,maps[s<0?14:15],0,.031,.115,.874,.491)
  for(let i=0;i<10;i++)bevel(side,i===3?gold:i%3?steel:cyan,(i-4.5)*.081,-.263,.113,.061,.026,.017,.004)
  print(side,s<0?'AUX    /    全舰损管':'AUX    /    交会序列',0,.328,.119,.614,.067,ice)
  const desk=at(side,0,-.389,.312);desk.rotation.x=-1.31
  bevel(desk,graphite,0,0,0,.969,.461,.1)
  for(let i=0;i<4;i++){
   const dial=at(desk,(i-1.5)*.219,.071,.059)
   ring(dial,steel,0,0,0,.082,.009)
   for(let j=0;j<17;j++){
    const b=at(dial,0,0,0);b.rotation.z=-2.238+j*.28
    box(b,j<3?gold:ivory,0,.067,0,.004,j%4?.011:.021,.006)
   }
   box(dial,cyan,.006,.009,.012,.006,.096,.009).rotation.z=i*.67-.852
   tube(dial,brass,0,0,.021,.022,.015,.022).rotation.x=P/2
   for(let j=0;j<3;j++)bevel(dial,j===1&&i===0?gold:black,(j-1)*.061,-.194,0,.046,.04,.031,.007)
  }
  const lower=at(g,s*.59,1.012,-1.037,-s*.222);lower.rotation.x=-1.13
  bevel(lower,graphite,0,0,0,1.123,.286,.117)
  for(let j=0;j<15;j++)for(let k=0;k<3;k++){
   bevel(lower,j===12?orange:j%3?steel:black,(j-7)*.066,k*.061-.046,.077,.053,.05,.027,.005)
   box(lower,(j+k)%5?cyan:gold,(j-7)*.066,k*.061-.043,.093,.026,.006,.005)
  }
 }
 const holo=at(root,0,2.091,-2.12)
 for(let i=0;i<6;i++)tube(g,[black,steel,graphite,alloy,black,cyan][i],0,.456+.171*i,-2.127,i===5?.799:.95,.179,i===5?.799:.95)
 const globe=new T.Mesh(new T.SphereGeometry(.333,52,36),new T.ShaderMaterial({
  uniforms:{world:{value:earth}},transparent:true,depthWrite:false,
  vertexShader:'varying vec2 st;varying vec3 n;void main(){st=uv;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 st;varying vec3 n;uniform sampler2D world;void main(){
   vec3 t=texture2D(world,st).rgb;float rim=pow(1.-abs(normalize(n).z),2.4);
   vec2 cell=fract(st*vec2(36.,18.));
   float gr=1.-smoothstep(.008,.04,min(cell.x,cell.y));
   float land=smoothstep(.04,.28,t.g+t.r*.5);
   vec3 c=mix(vec3(.003,.07,.19),vec3(.12,.96,.95),land)+rim*vec3(.2,.89,1.)+gr*.16;
   gl_FragColor=vec4(c,.77+.18*land); }`
 }))
 holo.add(globe)
 const band=new T.MeshBasicMaterial({color:0x45e9ff,transparent:true,depthWrite:false,opacity:.48})
 const backplate=new T.MeshBasicMaterial({color:0x32dceb,transparent:true,blending:T.AdditiveBlending,opacity:.082,depthWrite:false,side:T.DoubleSide})
 tube(holo,backplate,0,-.429,0,.642,.619,.642)
 for(let j=0;j<7;j++){
  const r=ring(holo,j===3?gold:band,0,0,0,.408+j*.097,j===3?.006:.0027)
  r.rotation.set(1.266-.086*j,.37,-.83+j*.151,'ZXY')
 }
 const pts=[]
 for(let i=0;i<689;i++){
  const a=i*2.4,r=.41+.666*Math.abs(Math.cos(77*i))
  pts.push(r*Math.sin(a),.31*Math.cos(a)+.193*Math.sin(i*37),r*Math.cos(a))
 }
 holo.add(new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pts,3)),new T.PointsMaterial({color:0x78cdeb,size:.009,transparent:true,opacity:.71})))
 const path=new T.CatmullRomCurve3([new V(-.917,-.24,0),new V(-.344,.316,.222),new V(.14,.454,0),new V(.633,.189,.31)])
 box(holo,gold,0,0,0,1,1,1,new T.TubeGeometry(path,58,.005,6))
 const target=at(holo,.633,.189,.31)
 orb(target,gold,0,0,0,.063,.063,.063);glow(target,0xff9247,0,0,0,.29,.29,.841)
 print(target,'POD  01',.033,.123,0,.34,.088,amber,'#071929')
 const pip=orb(holo,ivory,0,0,0,.046,.046,.046)
 return (t,state,act,u)=>{
  holo.visible=(act==='view35'||!state.turned34)&&!(act==='turn34'&&u>7.88)
  globe.rotation.y=t*.32;globe.rotation.z=.266
  pip.position.copy(path.getPointAt((t*.173)%1))
  holo.scale.setScalar(act==='turn34'?1-.99*T.MathUtils.smoothstep(u,6.81,7.881):1)
 }
}
