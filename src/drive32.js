// V5 center drive. Original housing, lubrication lines, pinion, internal gear and gearmotor in metres.
// The inspection side is cut through two outer covers to reveal the meshing teeth.
import * as T from 'three'
import {at,flatten,print} from './atelier'
import {box} from './art'
const pi=Math.PI, V=(...v)=>new T.Vector3(...v)
function mat(color,metalness,roughness){return new T.MeshStandardMaterial({color,metalness,roughness,side:T.DoubleSide})}
const steel=mat(0x687d8a,.68,.31),dark=mat(0x16202b,.41,.47),light=mat(0xe5e8ea,.72,.24),blue=mat(0x11679a,.46,.28)
const group=(p,x=0,y=0,z=0)=>at(p,x,y,z)
const cyls={}
function mesh(p,geo,m,x,y,z,w,h,d){return box(p,m,x,y,z,w,h,d,geo)}
function cyl(p,m,x,y,z,a,h,n=48){return mesh(p,cyls[n]??=new T.CylinderGeometry(1,1,1,n),m,x,y,z,a,h,a)}
function rod(p,m,a,b,r,n=20){const u=V(...a),v=V(...b);const o=cyl(p,m,...u.clone().lerp(v,.5).toArray(),r,u.distanceTo(v),n);o.quaternion.setFromUnitVectors(V(0,1,0),v.sub(u).normalize())}
function beam(p,m,a,b,r,h){const u=V(...a),v=V(...b),o=box(p,m,...u.clone().lerp(v,.5).toArray(),r,u.distanceTo(v),h);o.quaternion.setFromUnitVectors(V(0,1,0),v.sub(u).normalize())}
function tag(p,x,y,z,w,h,t){print(p,t.join(' '),x,y,z,w,h*.5,'#fff','#102035')}
const circle=(r,x=0,y=0,n=96)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(2*pi*i/n),y+r*Math.sin(2*pi*i/n)])
function plate(p,m,outer,holes,t,x,y,z,horizontal=true){
 const loops=[outer,...holes].map((l,i)=>{let a=l.map(q=>new T.Vector2(...q));if(T.ShapeUtils.isClockWise(a)!==(i>0))a.reverse();return a})
 let faces=T.ShapeUtils.triangulateShape(loops[0],loops.slice(1)),pts=loops.flat(),arr=[]
 function tri(a,b,c){for(let [v,d] of [a,b,c])arr.push(v.x,v.y,d)}
 for(let [i,j,k] of faces){let a=pts[i],b=pts[j],c=pts[k];tri([a,0],[c,0],[b,0]);tri([a,t],[b,t],[c,t])}
 for(let l of loops)l.forEach((a,i)=>{let b=l[(i+1)%l.length];tri([a,0],[b,0],[b,t]);tri([a,0],[b,t],[a,t])})
 let geo=new T.BufferGeometry;geo.setAttribute('position',new T.Float32BufferAttribute(arr,3));geo.computeVertexNormals()
 if(outer.length===96){let n=geo.attributes.normal
 for(let j=0;j<n.count;j++){let x=arr[3*j],y=arr[3*j+1],r=Math.hypot(x,y)
 if(Math.abs(n.getZ(j))<.1&&r>0&&(Math.abs(r-outer[0][0])<1e-5||holes[0]?.length===96&&Math.abs(r-holes[0][0][0])<1e-5)){let sign=Math.sign(n.getX(j)*x+n.getY(j)*y);n.setXYZ(j,sign*x/r,sign*y/r,0)}}}
 let o=mesh(p,geo,m,x,y,z,1,1,1);if(horizontal)o.rotation.x=-pi/2;return o
}
function annulus(p,m,y,ro,ri,t,holes=[]){return plate(p,m,circle(ro),ri?[circle(ri),...holes]:holes,t,0,y,0)}

function boltHoles(n,r,h){return Array.from({length:n},(_,j)=>circle(h,r*Math.cos((2*j+1)*pi/n),r*Math.sin((2*j+1)*pi/n),24))}

export function transmission(machine){
const part=(n,p=machine,x=0,y=0,z=0)=>at(p,x,y,z),baseY=0,lidY=.439
const drive=part(3,machine,0,baseY,0),housing=group(drive),rotor=group(drive),pin=group(drive,.312,0,0),outerRace=group(drive)
const coat=mat(0x507789,.38,.34),iron=mat(0x29435a,.65,.34),bronze=mat(0xe39b42,.63,.29),alloy=mat(0xb9d1df,.65,.31)
function stud(p,x,y,z,r=.012){cyl(p,dark,x,y+.0015,z,r*1.8,.003,24);cyl(p,light,x,y+r*.62+.003,z,1.48*r,1.24*r,6)}
const footHoles=[]
for(let j=1;j<8;j++){let t=j*pi/4,x=.28*Math.cos(t),z=.28*Math.sin(t);footHoles.push(circle(.0115,x,-z,28));stud(housing,x,.016,z,.01)}
let edge=Array.from({length:256},(_,j)=>{let t=2*pi*j/256,c=Math.cos(t),s=Math.sin(t),R=Math.max(.378,.312*c+Math.sqrt(Math.max(0,.088**2-(.312*s)**2)));return [R*c,R*s]})
plate(housing,coat,edge,[circle(.2),...footHoles],.016,0,0,0).name='齿轮箱底面'
annulus(housing,coat,.016,.241,.2325,.403)
for(let j=1;j<12;j++){let f=group(housing);f.rotation.y=j*pi/6
 plate(f,coat,[[.24,.016],[.306,.016],[.344,.414],[.24,.414]],[],.009,0,0,-.0045,false)}
const mount=[]
for(let z of [-.315,.315])for(let x of [-.24,-.08,.08,.24])mount.push(circle(.0135,x,-z,28))
annulus(housing,coat,.419,.502,.2,.02,[circle(.055,.312),...mount,circle(.083,.112,-.325),circle(.083,.267,-.212)]).name='齿轮箱盖'
annulus(housing,coat,.31,.486,.473,.109)
annulus(housing,iron,.294,.495,.456,.016)
annulus(housing,alloy,.439,.217,.20,.004)
cyl(housing,coat,0,.445,0,.207,.006)
for(let j=0;j<8;j++)stud(housing,.19*Math.sin(j*pi/4),.448,.19*Math.cos(j*pi/4),.007)
for(let s of [-1,1]){
 for(let x of [-.052,.052])rod(housing,steel,[x,.447,s*.114],[x,.473,s*.114],.006)
 rod(housing,steel,[-.058,.473,s*.114],[.058,.473,s*.114],.006)}
annulus(outerRace,iron,.155,.493,.453,.139)
annulus(outerRace,alloy,.16,.452,.433,.127)
annulus(rotor,iron,.154,.431,.414,.139)
annulus(rotor,coat,.134,.54,.401,.02)
annulus(rotor,coat,.154,.54,.526,.139)
annulus(rotor,coat,.293,.55,.506,.016)
for(let j=0;j<4;j++){
 let f=group(rotor);f.rotation.y=j*pi/2
 const holes=[]
 for(let z of [-.12,0,.12]){let x=Math.sqrt(.63**2-z*z);holes.push(circle(.013,x,-z,24));stud(f,x,.309,z)}
 plate(f,coat,[[.527,-.17],[.64,-.17],[.662,-.148],[.662,.148],[.64,.17],[.527,.17]],holes,.016,0,.293,0).name='回转盘安装面'
 for(let z of [-.061,.061])plate(f,coat,[[.54,.309],[.658,.309],[.54,.358]],[],.009,0,0,z,false)
 for(let k=0;k<7;k++){let a=k*pi/14+j*pi/2;stud(f,.515*Math.sin(a),.309,.515*Math.cos(a),.008)}
}
function teeth(n,internal){
 let pts=[],R=n*.004
 for(let i=0;i<n;i++)for(let [u,d] of [[-.5,-.010],[-.35,-.010],[-.24,0],[-.14,.008],[.14,.008],[.24,0],[.35,-.010]]){
 let a=(i+u+(internal?.5:0))*2*pi/n,b=R+(internal?-d:d)
 pts.push([b*Math.cos(a),b*Math.sin(a)])}
 return pts
}
const crown=plate(rotor,alloy,circle(.414),[teeth(93,true)],.092,0,.18,0);crown.name='内齿圈 93';crown.userData.keep=true
plate(pin,bronze,teeth(15,false),[circle(.03)],.092,0,.18,0).name='小齿轮 15'
cyl(pin,alloy,0,.353,0,.03,.47);cyl(pin,steel,0,.313,0,.041,.082)
cyl(pin,alloy,0,.679,0,.0298,.182)
box(pin,bronze,0,.682,.029,.018,.16,.008)
annulus(pin,iron,.131,.048,.03,.031)
for(let j=0;j<10;j++)cyl(pin,light,.039*Math.sin(j*pi/5),.147,.039*Math.cos(j*pi/5),.007,.026,16)
cyl(pin,dark,0,.112,0,.032,.017,8)
let bearing=group(housing,.312,0,0)
annulus(bearing,coat,.016,.079,.058,.111);annulus(bearing,iron,.127,.078,.048,.041)
annulus(bearing,alloy,.439,.122,.051,.008)
annulus(bearing,coat,.447,.175,.125,.057,boltHoles(4,.15,.009))
annulus(bearing,coat,.439,.175,.122,.008,boltHoles(4,.15,.009))
for(let j=0;j<4;j++){let a=j*pi/2+pi/4;stud(bearing,.15*Math.sin(a),.524,.15*Math.cos(a),.009)}
let oil=group(housing,0,0,-.182)
rod(oil,steel,[-.14,.043,0],[.21,.043,0],.016)
rod(oil,steel,[.1,.043,0],[.1,.259,0],.016)
rod(oil,steel,[.1,.259,0],[.208,.259,0],.016)
for(let x of [-.086,.1,.19])rod(oil,alloy,[x-.019,.043,0],[x+.019,.043,0],.027,8)
cyl(oil,bronze,-.086,.079,0,.011,.046);box(oil,iron,-.135,.105,0,.129,.01,.025)
cyl(oil,light,.1,.27,0,.024,.045,8);cyl(oil,bronze,.1,.306,0,.014,.031)













let motor=part(0),gear=part(1)
gear.position.set(.312,lidY+.065,0)
{
let g=gear


let cast=mat(0xc65b25,.42,.39),rim=mat(0x276d9b,.52,.31)
annulus(g,light,-.005,.125,.054,.005)
annulus(g,steel,0,.175,.054,.02,boltHoles(4,.15,.009))
annulus(g,cast,.02,.116,.048,.034)
annulus(g,dark,-.005,.048,.0425,.25)
annulus(g,light,-.012,.0425,.03,.264)
let hull=[]
for(let s of [1,-1])for(let i=0;i<=32;i++){
 let t=pi*(i/32-.5),r=s>0?.11:.144
 hull.push([(s>0?.215:0)+s*r*Math.cos(t),s*r*Math.sin(t)])}
for(let [y,h,m] of [[.054,.018,rim],[.072,.128,blue],[.2,.017,rim]])plate(g,m,hull.map(a=>a.slice()),[circle(.048)],h,0,y,0)
for(let j=0;j<14;j++){
 let t=pi*2*j/14,x=.09+.229*Math.cos(t),z=(x>.215?.105:.125)*Math.sin(t)
 let f=group(g,x,.138,z);f.rotation.y=-t
 box(f,cast,-.028,0,0,.065,.131,.012)
 cyl(g,rim,x,.137,z,.014,.166);cyl(g,steel,x,.226,z,.009,.012,6)}
for(let [y,r,h,m] of [[.217,.104,.012,cast],[.229,.091,.016,blue],[.245,.067,.006,steel]])annulus(g,m,y,r,.048,h)
for(let j=0;j<8;j++){
 let t=pi*j/4
 cyl(g,light,.081*Math.cos(t),.25,.081*Math.sin(t),.006,.01,6)
 let k=group(g,.215,0,0);k.rotation.y=t
 beam(k,cast,[.096,.22,0],[.068,.368,0],.017,.01)}
let a=group(g,.215,0,0)
for(let [y,r,h,m] of [[.217,.1,.02,cast],[.237,.074,.124,blue],[.361,.086,.014,cast],[.375,.11,.016,steel]])annulus(a,m,y,r,.026,h)
cyl(a,light,0,.329,0,.018,.13)
for(let j=0;j<4;j++)cyl(a,dark,.095*Math.cos(j*pi/2),.37,.095*Math.sin(j*pi/2),.008,.012,6)
rod(g,light,[.06,.133,.13],[.06,.133,.155],.019,6)
rod(g,dark,[.06,.133,.155],[.06,.133,.16],.011)
tag(g,.157,.137,.146,.102,.05,['SK 5382','i = 153.92'])
}
cyl(motor,light,.36,6.366,0,.125,.02)
for(let [y,r,h,m] of [[6.408,.069,.064,coat],[6.45,.095,.02,iron],[6.49,.091,.06,blue],[6.527,.097,.014,coat],[6.553,.072,.038,iron],[6.58,.09,.016,alloy],[6.68,.079,.184,blue],[6.774,.093,.012,iron],[6.808,.096,.056,coat],[6.843,.086,.014,coat],[6.852,.074,.004,dark]])cyl(motor,m,.36,y,0,r,h)
for(let j=0;j<24;j++){let o=group(motor,.36,6.68,0);o.rotation.y=j*pi/12;box(o,blue,.084,0,0,.018,.175,.005)
 if(j%3===0){box(o,coat,.074,-.273,0,.018,.062,.008);stud(o,.102,6.376-6.68,0,.006)}}
box(motor,blue,.468,6.67,0,.07,.093,.097);box(motor,coat,.507,6.67,0,.01,.104,.108)
for(let y of [6.645,6.689])rod(motor,iron,[.474,y,.045],[.474,y,.071],.014,6)

motor.position.set(.167,-5.47,0)
const cover=group(rotor)
for(let child of rotor.children.slice())if(child!==crown&&child!==cover)cover.add(child)
const shell=group(housing)
for(let child of housing.children.slice())if(child!==shell&&child.name!=='齿轮箱底面')shell.add(child)
for(const g of [motor,gear,shell,outerRace,cover,pin])flatten(g)
return (angle,inspect)=>{
 for(let o of [gear,shell,motor,cover])o.visible=!inspect
 rotor.rotation.y=angle;pin.rotation.y=angle*93/15
}
}
