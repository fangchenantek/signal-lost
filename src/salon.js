// Adapted from 入户导览版 / cadread/walk.js. Z-up upholstery, rolled bolsters and throw.
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {at,bevel,brass,oak,leather,ao,lamp} from './atelier'
import {texture} from './art'
const white=0xeae0ca, palette=[0xa75023,0x666633,0xb79955,0x895430,0xb38440,0x61888f,0xbb7754,0x264c4c]
const finishes=[
[0xc8baa4,0xc6a988,0xb4a18a,0xe2d6c3,0x756455,0xb9a88e],
[0xe5e9dc,0xacc6b7,0xd6b994,0x97b09e,0x464d43,0x9ab4a5],
[0xf5f3e8,0xffffff,0xe6e3d5,0x86b5bf,0x638498,0x5391ae],
[0xeee3d4,0xf0e4da,0xdccabc,0xecdcd2,0xc9a46b,0xd4ad9e],
[0x43515d,0x8196a1,0x654936,0x3c5164,0xb39663,0x748797],
[0x777570,0x938c87,0x534e49,0x898782,0x393735,0x999189],
[0x88664a,0xe4dece,0x765940,0xc0b39a,0x705232,0x748f83],
[0xab6c40,0xd6a377,0x97603e,0x657552,0xbd9058,0xbd724c]]

const weave=texture(256,256,c=>{
 c.fillStyle='#e9e4d9';c.fillRect(0,0,256,256)
 for(let i=0;i<256;i+=3){c.fillStyle='#734f3f44';c.fillRect(i,0,1,256);c.fillRect(0,i,256,1)}
})
const mats=new Map()
function mesh(geo,c,G,x=0,y=0,z=0){
 if(!mats.has(c))mats.set(c,c.isMaterial?c:new T.MeshStandardMaterial({color:c,map:weave,bumpMap:weave,bumpScale:.009,side:T.DoubleSide}))
 const o=new T.Mesh(geo,mats.get(c));G.add(o);o.position.set(x,y,z);return o
}
let count=0
function cushion(G,x,y,z,w,d,h,c,lean){
let seed=++count*2.399,group=new T.Group;G.add(group)
group.position.set(x,y,z);group.rotation.set(lean,.24*Math.sin(seed)+x*.23,.105*Math.cos(seed))
function vertex(u,v,side){
let a=1-u*u,b=1-v*v,volume=Math.pow(Math.max(0,a*b),.54)
let puck=(.11*Math.sin(u*22+v*4+seed)+.052*Math.sin(u*38-v*5))*v**6+.084*Math.sin(19*v+u*8+seed)*u**6
let tuck=.15*Math.exp(-((u-.13*Math.sin(seed))**2)*40)*Math.max(0,v)**4
let soft=1-.105*(u*v)**6;return [soft*w*.5*(u*(1-.075*b)+.047*v*v*Math.cos(seed)+.019*Math.sin(7*v+seed)*u**4),d*.5*(side*volume*(1+puck*1.95)+.155*Math.sin(u*4+seed)*v*v+.061*Math.sin(9*v+u)*u*u),soft*h*.5*(v*(1-.086*a)+.034*Math.cos(4*u+seed)-tuck-.055*u*u)]}
for(let l of [-1,1]){
let geo=new T.PlaneGeometry(2,2,42,38),p=geo.attributes.position
for(let j=0;j<p.count;j++)p.setXYZ(j,...vertex(p.getX(j),p.getY(j),l))
geo.computeVertexNormals();let o=mesh(geo,c,group);o.material.side=T.DoubleSide}
let border=[]
for(let j=0;j<4;j++)for(let n=0;n<22;n++){let t=n/11-1;border.push(vertex(...[[t,-1],[1,t],[-t,1],[-1,-t]][j],0))}
wire(group,c,.003,border,true,108)}
function sofa(G,b,i,s,c,wood){
let trim=finishes[i][4],curved=[0,2,3,7].includes(i)
for(let l of [-1,1])for(let m of [-1,1]){
rod(G,[l*.743,m*.284,.012],[l*.7,m*.251,.197],.018,wood,.036)
rod(G,[l*.743,m*.284,.012],[l*.737,m*.279,.045],.019,trim,.022)}
b(0,0,.17,1.64,.71,.079,wood,.034)
pad(G,0,-s*.018,.251,1.755,.792,.175,c)
let path=new T.CatmullRomCurve3([[-.817,-.286],[-.82,.025],[-.752,.236],[-.522,.305],[0,.327],[.536,.305],[.752,.236],[.82,.025],[.817,-.286]].map(([x,y])=>new T.Vector3(x,y,0)))
let geo=new T.PlaneGeometry(1,1,96,32),p=geo.attributes.position,edge=[]
for(let j=0;j<=96;j++){
let t=j/96,q=path.getPointAt(t),tan=path.getTangentAt(t)
let rise=Math.sin(Math.PI*t)**(curved?.78:.45)
let top=.57+rise*(i===5?.232:.368)+(i==3?.042*Math.cos(6*Math.PI*t):0)
let radius=(curved?.109:.085)*(.58+.42*Math.min(1,Math.min(t,1-t)*24))
for(let k=0;k<=32;k++){
let a=k*Math.PI/16,sp=x=>Math.sign(x)*Math.pow(Math.abs(x),curved?.73:.43),u=sp(Math.cos(a)),v=sp(Math.sin(a)),r=radius*u
let V=[q.x-tan.y*r,s*(q.y+tan.x*r),.221+(top-.221)*(.5+.5*v)]
p.setXYZ(k*97+j,...V);if(k==7)edge.push(V)}
let pts=[];if(j==0||j==96){for(let k=0;k<32;k++)pts.push(new T.Vector3().fromBufferAttribute(p,k*97+j));let center=new T.Vector3(q.x,q.y*s,(top+.221)/2),vs=[]
for(let k=0;k<32;k++)vs.push(center,pts[k],pts[(k+1)%32])
let cap=new T.BufferGeometry().setFromPoints(vs);cap.computeVertexNormals();cap.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(vs.length*2),2));mesh(cap,c,G)}}
geo.computeVertexNormals();mesh(geo,c,G).material.side=T.DoubleSide;wire(G,c,.005,edge,false,112)
let N=[1,2,1,2,3,1,2,2][i]
for(let j=0;j<N;j++)pad(G,((j+.5)/N-.5)*1.476,-s*.082,.39,1.47/N-.008,.642,.183,c)
if(!curved)for(let l of [-1,1])cushion(G,l*.347,s*.156,.674,.713,.189,.442,c,-s*.148)
else for(let l of [-1,1]){let roll=turn(G,l*.688,s*.005,.556,c,[[0,-.22],[.065,-.218],[.09,-.2],[.092,.19],[.081,.215],[0,.219]]);roll.rotation.x=1.57}
cushion(G,-.465,-s*.014,.66,.447,.245,.478,i===1?white:palette[i],-s*.34)
cushion(G,.442,s*.013,.631,.473,.23,.417,i%2?0xe6d9c4:0xd7c6ac,-s*.29)
if(i!==5)cushion(G,-.237,-s*.136,.578,.365,.166,.249,i===2?0xe6d9c4:finishes[i][5],-s*.41)
if(i===0||i===1||i===4||i===7){
let cloth=new T.PlaneGeometry(1,1,40,34),a=cloth.attributes.position
for(let j=0;j<a.count;j++){let u=a.getX(j),v=a.getY(j)+.5,f=Math.max(0,v-.55),wave=.012*Math.sin(26*u+4*v)+.005*Math.sin(62*u)
a.setXYZ(j,.249+u*.351+.047*v,s*(-.068-Math.min(v,.55)*.64-.051*Math.sin(f*3.49)-wave),.503+wave-.33*(f/.45)**1.72)}
cloth.computeVertexNormals();mesh(cloth,finishes[i][5],G).material.side=T.DoubleSide
for(let j=0;j<=40;j++){let v=new T.Vector3().fromBufferAttribute(a,j);rod(G,v.toArray(),[v.x+.01,v.y,v.z-.057],.0026,white)}}
}
function turn(G,x,y,z,c,profile,N=32){
let g=new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),N);g.rotateX(Math.PI/2)
let o=mesh(g,c,G,x,y,z);return o}
function wire(G,c,r,points,closed=false,n=16){
let path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)),closed)
return mesh(new T.TubeGeometry(path,n,r,6,closed),c,G)}
function rod(G,a,b,r,c,end=r){
let u=new T.Vector3(...a),v=new T.Vector3(...b),p=u.clone().lerp(v,.5)
let o=mesh(new T.CylinderGeometry(end,r,u.distanceTo(v),10),c,G,...p.toArray())
o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.sub(u).normalize());return o}
function ring(G,x,y,z,r,t,c){return mesh(new T.TorusGeometry(r,t,5,36),c,G,x,y,z)}
function pad(G,x,y,z,w,d,h,c,angle=0){
let g=new RoundedBoxGeometry(w,d,h,5,Math.min(w,d,h)*.36),p=g.attributes.position
for(let i=0;i<p.count;i++){let u=p.getX(i),v=p.getY(i),a=p.getZ(i),k=2*u/w,l=2*v/d
p.setZ(i,a+Math.sign(a)*(.018*(1-k*k)*(1-l*l)+.002*Math.sin(u*70+v*21)*(k**6+l**6)))}
g.computeVertexNormals()
let o=mesh(g,c,G,x,y,z);o.rotation.x=angle
let path=[],r=Math.min(d,h)*.28
for(let j=0;j<4;j++)for(let m=0;m<=6;m++){let a=(j+m/6)*Math.PI/2
path.push([(j==0||j==3?1:-1)*(w/2-r)+r*Math.cos(a),(j<2?1:-1)*(d/2-r)+r*Math.sin(a),h*.22])}

wire(o,c,.0034,path,true,60);return o}
export function salon(p){
 let a=at(p,-1.327,.019,.574,-1.797),g=at(a,0,0,0)
 g.rotation.x=-Math.PI/2;g.scale.set(1.376,1.194,1.149)
 let i=7;finishes[i][4]=brass;finishes[i][5]=0xd1a064
 sofa(g,(x,y,z,w,d,h,c,r)=>bevel(g,c,x,y,z,w,d,h,r),i,1,leather,oak)
 ao(a,0,.004,0,3.78,1.68)
 lamp(a,0xffd1a6,-.18,2.123,.48,3.47,3.77)
}



export function bedding(b){
 const G=at(b,0,0,0);G.rotation.x=-Math.PI/2
 for(let l of [-1,1]){
  cushion(G,l*.45,.765,.819,.847,.293,.55,white,-.45)
  cushion(G,l*.402,.524,.782,.697,.241,.407,0x39515a,-.48)
 }
 cushion(G,0,.306,.763,.659,.198,.277,0xb57538,-.4)
 const fold=new T.PlaneGeometry(2,1.48,68,57),v=fold.attributes.position
 for(let i=0;i<v.count;i++){
  const x=v.getX(i),y=v.getY(i),u=Math.abs(x),edge=Math.max(0,u-.913)
  const fall=Math.max(0,.07-y-.675),crease=.012*Math.sin(37*x+4*y)+.015*Math.sin(16*x-y*5)
  v.setXYZ(i,x-Math.sign(x)*edge*.48,y-.432+fall*.74,.748+crease*(.4+u*u)+.025*Math.sin(4*x+y)-edge*3.3-fall*2.95)
 }
 fold.computeVertexNormals();mesh(fold,0x435661,G)
 for(let l=0;l<3;l++){let points=[];for(let j=0;j<=68;j++)points.push(new T.Vector3().fromBufferAttribute(v,69*(l+1)+j).add(new T.Vector3(0,0,.002)).toArray())
 wire(G,l?0xb19465:white,.003,points,false,80)}
}
// Midrib, pinnate secondary veins and waxy variegation following leaf UVs.
let botanical
function leafMat(){
 if(botanical)return botanical
 const map=texture(384,768,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,w,h)
  g.addColorStop(0,'#86af5b');g.addColorStop(.64,'#317454');g.addColorStop(1,'#1c4531')
  c.fillStyle=g;c.fillRect(0,0,w,h)
  for(let s of [-1,1]){
   for(let i=-4;i<34;i++){
    const y=i*27
    for(let k=0;k<7;k++){
     c.strokeStyle=k?'#0b3e2727':'#c0dc839c';c.lineWidth=k?.95:2
     c.beginPath();c.moveTo(192,y+k*4)
     c.bezierCurveTo(192+42*s,y-32+k*5,192+125*s,y-41+k*5,192+205*s,y-103+k*5);c.stroke()
    }
   }
   for(let j=0;j<1250;j++){
    c.fillStyle=j%2?'#ebffbc21':'#13352031'
    c.fillRect(192+s*Math.random()*192,Math.random()*768,2,Math.random()*8)
   }
  }
  c.fillStyle='#c0de73';c.beginPath();c.moveTo(189,768);c.lineTo(192,0);c.lineTo(195,768);c.fill()
 })
 botanical=[0xffffff,0xc4cb99,0x94dbc6,0xf8db93].map(color=>new T.MeshPhysicalMaterial({color,map,bumpMap:map,bumpScale:.004,roughness:.43,clearcoat:.32,clearcoatRoughness:.32,side:T.DoubleSide,emissiveMap:map,emissive:0x537639,emissiveIntensity:.58}))
 return botanical
}
export function botanics(p,x,z,size=1){
 let G=at(p,x,0,z);G.rotation.x=-Math.PI/2;G.scale.setScalar(size)
 ao(p,x,.009,z,1.06,1.08)
 turn(G,0,0,0,0xd3c7a6,[[0,0],[.154,0],[.171,.014],[.216,.384],[.219,.417],[.209,.432],[.19,.43],[.177,.376],[0,.372]])
 ring(G,0,0,.402,.216,.006,brass)
 turn(G,0,0,.374,0x302122,[[0,0],[.196,.005],[0,.032]])
 for(let j=0;j<26;j++){
  let a=j*2.4,r=.12+.101*Math.sin(j*52),h=.59+j*.03
  let u=Math.cos(a),v=Math.sin(a)
  wire(G,0x486436,.004,[[0,0,.392],[u*r*.34,v*r*.34,h*.65+.159],[r*u,r*v,h]])
  let g=new T.PlaneGeometry(1,1,8,20),pos=g.attributes.position
  for(let i=0;i<pos.count;i++){
   let t=pos.getY(i)+.5,b=pos.getX(i),s=Math.sin(t*3.14159)
   let span=(.168+.075*Math.cos(j*2.11))*Math.max(0,s)**.65*b*(1+.041*Math.cos(51*t+j)),d=(.29+.091*Math.sin(2.27*j))*t
   pos.setXYZ(i,(r+d)*u-span*v,(r+d)*v+span*u,h+(.132+.037*Math.sin(j*4))*s+.24*t*j/26-.135*t-.221*b*b*s+.034*Math.sin(j*2+5*t)*s*b)
  }
  g.computeVertexNormals()
  mesh(g,leafMat()[j%4],G)
 }
}

