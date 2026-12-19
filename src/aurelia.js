// Adapted from the local Aurelia IV HD, retaining the complete escapement and linkage.
import * as T from 'three'
import {strokes} from './verse'
export function aurelia(){
const scene=new T.Group(),V=T.Vector3,pi=Math.PI,env=null
function canvas(w,h=w){let c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')}
function tex(c){let t=new T.CanvasTexture(c.canvas);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
function mat(color,metalness=.1,roughness=.45,map=null){return new T.MeshStandardMaterial({color,metalness,roughness,map,envMap:env,envMapIntensity:1.58})}
let gold=mat(0xe2ac57,.94,.24),bronze=mat(0x9d5c25,.88,.34),steel=mat(0xb6b4aa,.88,.26),dark=mat(0x242323,.74,.39),black=mat(0x020201,.25,.79),jade=new T.MeshPhysicalMaterial({color:0x060707,roughness:.23,metalness:.42,clearcoat:1,clearcoatRoughness:.14,envMap:env,envMapIntensity:.91}),red=mat(0x56080a),cream=mat(0xffe7af)
let grain=canvas(512)
for(let i=0;i<35000;i++){let k=Math.floor(Math.random()*150+80);grain.fillStyle='rgb('+k+','+k+','+k+')';grain.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*12,1+Math.random()*2)}
grain.globalCompositeOperation='destination-over';grain.fillStyle='#ddd';grain.fillRect(0,0,512,512)
let brushed=new T.CanvasTexture(grain.canvas);brushed.wrapS=brushed.wrapT=T.RepeatWrapping
for(let m of [gold,bronze,steel,dark]){m.roughnessMap=brushed;m.bumpMap=brushed;m.bumpScale=.0012}
function add(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
function group(p,...a){return add(p,new T.Group,...a)}
function mesh(p,g,m,...a){let o=add(p,new T.Mesh(g,m),...a);o.castShadow=o.receiveShadow=true;return o}
const cube=new T.BoxGeometry,round=new T.CylinderGeometry(1,1,1,24)
function box(p,m,x,y,z,w,h,d){let o=mesh(p,cube,m,x,y,z);o.scale.set(w,h,d);return o}
function cyl(p,m,x,y,z,a,h,axis='y'){let o=mesh(p,round,m,x,y,z);o.scale.set(a,h,a);if(axis=='x')o.rotation.z=pi/2;if(axis=='z')o.rotation.x=pi/2;return o}
function ring(p,m,x,y,z,a,b){let o=mesh(p,new T.TorusGeometry(a,b,6,32),m,x,y,z);o.rotation.x=pi/2;return o}
function slab(p,m,x,y,z,w,h,d,b=.12){let s=new T.Shape,X=w/2-b,Z=d/2-b;s.moveTo(-X,-Z);s.lineTo(X,-Z);s.lineTo(X,Z);s.lineTo(-X,Z);s.closePath();let g=new T.ExtrudeGeometry(s,{depth:Math.max(.001,h-2*b),bevelSize:b,bevelThickness:b,bevelSegments:5});g.center();let o=mesh(p,g,m,x,y,z);o.rotation.x=-pi/2;return o}
function rod(p,m,a,b,t){let A=new V(...a),B=new V(...b),o=cyl(p,m,...A.clone().lerp(B,.5).toArray(),t,A.distanceTo(B));o.quaternion.setFromUnitVectors(new V(0,1,0),B.sub(A).normalize());return o}
function label(p,str,x,y,z,w,h,flat=false,bg='#12201e',fg='#edc58a'){let c=canvas(256,Math.round(256*h/w));c.fillStyle=bg;c.fillRect(0,0,256,c.canvas.height);c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.font='bold '+Math.min(c.canvas.height*.8,370/str.length)+'px Georgia';c.fillText(str,128,c.canvas.height*.52);let o=mesh(p,new T.PlaneGeometry(w,h),mat(0xffffff,.06,.48,tex(c)),x,y,z);if(flat)o.rotation.x=-pi/2;return o}
function lathe(p,m,pts,y=0){return mesh(p,new T.LatheGeometry(pts.map(a=>new T.Vector2(...a)),64),m,0,y,0)}
let base=group(scene),car=group(scene),keys={},hits=[],bars=[],spools=[]
for(let s of [-1,1])for(let z of [-2.4,3.6])cyl(base,black,s*4,.16,z,.39,.3)
for(let [y,h,w,d,m] of [[.36,.25,9.8,7.9,dark],[.51,.08,9.7,7.8,gold],[.76,.46,9.64,7.74,jade],[1,.06,9.45,7.55,bronze],[1.04,.08,9.3,7.4,black]])slab(base,m,0,y,.65,w,h,d,Math.min(h*.46,.18))
slab(base,jade,0,1.54,-2.23,9.46,1.66,2.16,.2)
for(let s of [-1,1]){
let x=s*4.52
let side=new T.Shape()
side.moveTo(-3.08,.81);side.lineTo(4.24,.81);side.lineTo(4.24,1.19);side.bezierCurveTo(4.24,1.76,3.16,1.56,2.41,1.89);side.bezierCurveTo(1.25,2.44,.31,2.01,.03,2.84);side.bezierCurveTo(-.28,3.62,-1.48,3.52,-1.81,3.42);side.lineTo(-3.08,2.48);side.closePath()
let cut=new T.Path();cut.absellipse(-1.37,2.09,.92,.75,0,2*pi);side.holes.push(cut)
let frame=mesh(base,new T.ExtrudeGeometry(side,{depth:.36,bevelSize:.079,bevelThickness:.08,bevelSegments:5,curveSegments:28}),jade,x+.18,0,0);frame.rotation.y=-pi/2
function trim(points,m,t){let path=new T.CatmullRomCurve3(points.map(([z,y])=>new V(x+s*.267,y,z)));mesh(base,new T.TubeGeometry(path,75,t,8,false),m)}
for(let d of [0,.07])trim([[4.04,1.22-d],[3.65,1.35-d],[2.4,1.69-d],[1.36,2-d],[.25,2.24-d],[-.31,3.02-d],[-1.47,3.21-d],[-2.84,2.42-d]],gold,d?.009:.019)
for(let rad of [.83,.9]){let rim=ring(base,gold,x+s*.27,2.09,-1.37,rad,.023);rim.rotation.set(0,pi/2,0);rim.scale.x=1.17}
for(let z of [-2.65,-.18,.85,2.22,3.87]){let y=z<0?1.41:1.11;cyl(base,gold,x+s*.27,y,z,.074,.05,'x');box(base,black,x+s*.3,y,z,.008,.018,.104).rotation.x=.7}
let wheel=group(base,x,2.09,-1.37);wheel.name='sidework';wheel.rotation.z=pi/2
for(let rad of [.54,.65])ring(wheel,bronze,0,0,0,rad,.064)
for(let i=0;i<30;i++){let n=group(wheel);n.rotation.y=i*pi/15;box(n,gold,.7,0,0,.092,.15,.075);if(i%5===0)box(n,bronze,.32,0,0,.53,.086,.068)}
cyl(wheel,gold,0,0,0,.17,.4);cyl(wheel,dark,0,0,0,.09,.48)
rod(base,bronze,[x,1.28,3.99],[x,2.12,.33],.035)
rod(base,gold,[x,1.33,3.99],[x,2.17,.33],.015)

let g=group(base,s*3.26,2.47,-.46);spools.push(g)
cyl(g,bronze,0,-.48,0,1.1,.22);cyl(g,black,0,-.2,0,.96,.46);cyl(g,red,0,-.29,0,.97,.16)
cyl(g,jade,0,.04,0,1.03,.1);ring(g,bronze,0,.1,0,.93,.014);ring(g,gold,0,.114,0,.335,.019);
for(let i=0;i<40;i++){let a=i*pi/20;let o=box(g,gold,.877*Math.sin(a),.108,.877*Math.cos(a),.015,.019,i%5?.041:.093);o.rotation.y=a}ring(g,gold,0,.1,0,1,.035);ring(g,bronze,0,.1,0,.81,.025)
for(let i=0;i<8;i++){let a=i*pi/4,u=.6*Math.sin(a),w=.6*Math.cos(a);cyl(g,bronze,u,.095,w,.192,.02);cyl(g,black,u,.11,w,.16,.02);ring(g,gold,u,.12,w,.167,.011);cyl(g,bronze,u,.123,w,.095,.007);cyl(g,dark,u,.128,w,.079,.008)}
cyl(g,gold,0,.15,0,.29,.14);cyl(g,steel,0,.26,0,.125,.16);box(g,dark,0,.345,0,.16,.015,.034)
}
function plaque(p,x,y,z,w,h,flat=false){
let c=canvas(1536,160);c.fillStyle='#100e0b';c.fillRect(0,0,1536,160)
let g=c.createLinearGradient(0,0,0,160);g.addColorStop(0,'#9c6021');g.addColorStop(.45,'#ffe3a1');g.addColorStop(1,'#b37732')
c.fillStyle=c.strokeStyle=g;c.textAlign='center';c.font='bold 100px Georgia';c.fillText('A U R E L I A',768,117)
for(let side of [-1,1]){c.save();c.translate(768+side*377,80);c.scale(side,1)
for(let j of [-1,1]){c.save();c.scale(1,j);c.lineWidth=3;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(108,-7,151,76,231,26);c.bezierCurveTo(265,-1,306,28,362,0);c.stroke()
for(let i=0;i<8;i++){c.beginPath();c.ellipse(35+i*32,12+25*Math.sin(i*.46),20,6,.46-i*.14,0,2*pi);c.fill()}c.restore()}c.restore()}
let o=mesh(p,new T.PlaneGeometry(w,h),mat(0xffffff,.34,.33,tex(c)),x,y,z);if(flat)o.rotation.x=-pi/2}
plaque(base,0,.755,4.532,4.26,.402)
for(let x of [-3.93,-2.27,2.27,3.93]){cyl(base,gold,x,.75,4.53,.081,.046,'z');box(base,dark,x,.75,4.556,.104,.015,.01).rotation.z=x}

const rows=['1234567890-=',"qwertyuiop[]","asdfghjkl;'","zxcvbnm,./"],chars=rows.join(''),shift='!@#$%^&*()_+QWERTYUIOP{}ASDFGHJKL:"ZXCVBNM<>?'
let glass=new T.MeshPhysicalMaterial({color:0xfff8dd,roughness:.11,metalness:.1,transparent:true,opacity:.105,depthWrite:false,envMap:env,envMapIntensity:2,clearcoat:1})
let dome=new T.SphereGeometry(.247,32,10,0,2*pi,0,pi/2)
function key(ch,x,y,z){
let k=group(base,x,y,z);keys[ch]=k;k.userData.y=y
cyl(k,steel,0,-.32,0,.059,.61);cyl(k,bronze,0,-.17,0,.117,.17);cyl(k,jade,0,-.105,0,.285,.13)
cyl(k,bronze,0,-.046,0,.303,.078);ring(k,gold,0,-.068,0,.294,.013);ring(k,gold,0,.013,0,.275,.029)
ring(k,dark,0,.01,0,.251,.009)
let ctx=canvas(192),wash=ctx.createRadialGradient(78,79,28,96,96,100);wash.addColorStop(0,'#fff2cb');wash.addColorStop(.87,'#e9ce99');wash.addColorStop(1,'#a37440');ctx.fillStyle=wash;ctx.fillRect(0,0,192,192)
for(let i=0;i<850;i++){ctx.fillStyle='#794c2b15';ctx.fillRect(Math.random()*192,Math.random()*192,Math.random()*3,1)}
ctx.strokeStyle='#936526';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(96,96,85,0,pi*2);ctx.stroke()
ctx.fillStyle='#130f0b';ctx.textAlign='center';let alt=shift[chars.indexOf(ch)],dual=!/[a-z]/.test(ch)
ctx.font=dual?'bold 81px Georgia':'bold 112px Georgia';ctx.fillText(ch.toUpperCase(),96,dual?155:135)
if(dual){ctx.font='bold 65px Georgia';ctx.fillText(alt,96,78)}
let face=mesh(k,new T.CircleGeometry(.25,48),mat(0xded4c7,0,.75,tex(ctx)),0,.012,0);face.rotation.x=-pi/2
let cover=mesh(k,dome,glass,0,.015,0);cover.scale.y=.11;cover.castShadow=false

let hit=cyl(k,black,0,.03,0,.3,.06);hit.visible=false;hit.userData.ch=ch;hits.push(hit)
let hinge=group(base,x,1.27,.72),len=z-.72,arm=box(hinge,bronze,0,0,len/2,.077,.092,len)
hinge.rotation.x=-Math.atan2(y-1.61,len);arm.scale.z=Math.hypot(y-1.61,len);arm.position.z=arm.scale.z/2
cyl(hinge,gold,0,0,0,.082,.137,'x')
k.userData.hinge=hinge;k.userData.angle=hinge.rotation.x;k.userData.len=arm.scale.z
box(hinge,steel,0,.113,-.126,.065,.27,.075).rotation.x=-.74
}
rows.forEach((row,j)=>[...row].forEach((ch,i)=>key(ch,(i-(row.length-1)/2)*.704+j*.045,2.12-j*.192,1.49+j*.675)))
let space=group(base,0,1.31,4.18);space.userData.y=1.31;keys[' ']=space;slab(space,bronze,0,0,0,5.4,.18,.49,.08);slab(space,jade,0,.08,0,5.25,.16,.45,.07)
for(let s of [-1,1]){for(let i=0;i<3;i++){let z=1.21+i*.65;rod(base,steel,[s*4.25,1.12,z],[s*4.25,1.81-.17*i,z],.037)}
for(let z of [.61,1.11]){cyl(base,bronze,0,1.29,z,.06,8.65,'x')}}
let shifts=[];for(let s of [-1,1]){
let base=group(scene);shifts.push(base);let o=cyl(base,bronze,s*3.88,1.52,3.52,.356,.13);cyl(base,jade,s*3.88,1.6,3.52,.324,.075);ring(base,gold,s*3.88,1.635,3.52,.32,.025);let c=canvas(192);c.fillStyle='#4c110d';c.fillRect(0,0,192,192);c.fillStyle='#ffdd92';c.font='bold 40px Georgia';c.textAlign='center';c.fillText('SHIFT',96,109);c.strokeStyle='#f8d293';c.lineWidth=3;c.beginPath();c.arc(96,96,86,0,pi*2);c.stroke();mesh(base,new T.CircleGeometry(.302,48),mat(0xffffff,.03,.78,tex(c)),s*3.88,1.64,3.52).rotation.x=-pi/2}
let spaceHit=box(space,black,0,.1,0,5.3,.18,.46);spaceHit.visible=false;spaceHit.userData.ch=' ';hits.push(spaceHit)
const order4=[...chars].sort((a,b)=>keys[a].position.x-keys[b].position.x)
const Y=3.3,Z=-1.48
for(let i=0;i<chars.length;i++){
let a=(order4.indexOf(chars[i])/(chars.length-1)-.5)*2.46,L=1.88,g=group(base,L*Math.sin(a),Y-L*Math.cos(a),-.79);g.rotation.z=a
let b=group(g);bars.push(b);cyl(g,gold,0,0,0,.082,.12,'x')
b.userData.shank=box(b,i%3?steel:bronze,0, .959,0,.044,1.92,.071);b.userData.original=b.userData.shank.material;box(b,dark,0,1.955,0,.091,.16,.107)
box(b,gold,0,1.975,-.063,.068,.09,.034)
let link=rod(base,dark,[0,0,0],[0,1,0],.014)
b.userData.link=link
let tip=canvas(96,112);tip.fillStyle='#382c20';tip.fillRect(0,0,96,112);tip.fillStyle='#ffe4ad';tip.font='bold 85px Courier New';tip.textAlign='center';tip.fillText(chars[i],48,82)
let slug=mesh(b,new T.PlaneGeometry(.067,.082),mat(0xffffff,.62,.27,tex(tip)),0,1.975,-.081);slug.rotation.y=pi;slug.scale.x=-1;slug.material.side=T.DoubleSide
cyl(b,bronze,0,-.09,0,.031,.19);cyl(b,gold,0,-.165,0,.045,.083,'x')

cyl(g,steel,0,.095,.032,.033,.122,'x')
box(b,bronze,0,1.78,0,.063,.16,.082)
b.rotation.x=1.41
alignLink(keys[chars[i]],b)
}
function alignLink(k,b){
let h=k.userData.hinge
let a=new V(0,.206,-.21).applyEuler(h.rotation).add(h.position)
let c=new V(0,-.165,0).applyEuler(b.rotation).applyEuler(b.parent.rotation).add(b.parent.position)
let o=b.userData.link;o.position.copy(a).lerp(c,.5);o.scale.y=a.distanceTo(c);o.quaternion.setFromUnitVectors(new V(0,1,0),c.sub(a).normalize())
}
for(let s of [-1,1]){
let x=s*4.51


ring(base,bronze,s*3.26,2.137,-.46,1.075,.036)
}
let emblem=group(base,0,1.93,-1.29);emblem.rotation.x=pi/2
cyl(emblem,bronze,0,0,0,.4,.082);cyl(emblem,jade,0,.05,0,.345,.04);ring(emblem,gold,0,.08,0,.33,.02);label(emblem,'A',0,.084,0,.43,.43,true)
for(let s of [-1,1])for(let j=0;j<3;j++)box(emblem,gold,s*(.92-j*.08),.05,j*.09-.12,.96-j*.16,.06,.033)
for(let s of [-1,1]){
for(let i=0;i<4;i++){let g=group(base,s*(2.83+.36*i),1.23,4.16);cyl(g,bronze,0,0,0,.109,.12);cyl(g,gold,0,.075,0,.081,.042);box(g,dark,0,.099,0,.113,.01,.019).rotation.y=i}
let g=group(base,s*2.71,2.49,-1.2);cyl(g,steel,0,0,0,.059,.61);for(let y of [-.17,.19])cyl(g,gold,0,y,0,.099,.05)}
let ribbon=group(base),strips=[]
for(let s of [-1,1]){
cyl(base,steel,s*.471,2.84,-1.236,.037,.74)
cyl(ribbon,gold,s*.469,.036,.067,.038,.43)
for(let j=0;j<2;j++){
let fabric=j?black:red
box(ribbon,fabric,s*.235,j*.144,0,.476,.147,.018)
let strip=box(base,fabric,0,0,0,1,.145,.018)
strips.push({strip,s,j})
}}
function lift(h){
ribbon.position.set(0,2.78+h,-1.429)
for(let {strip,s,j} of strips){
let a=new V(s*.47,2.78+h+j*.144,-1.429),b=new V(s*2.65,2.185+j*.144,-1.22)
strip.position.copy(a).lerp(b,.5);strip.scale.x=a.distanceTo(b)
strip.quaternion.setFromUnitVectors(new V(s,0,0),b.sub(a).normalize())
}}
lift(0)
let bellStand=group(base,3.94,2.95,-.89)
cyl(bellStand,bronze,0,-.38,0,.058,.88)
let bellBody=group(bellStand)
let bellMetal=lathe(bellBody,gold,[[.41,0],[.414,.04],[.37,.065],[.334,.211],[.24,.32],[.097,.37],[0,.374]])
ring(bellBody,bronze,0,.018,0,.402,.019)
cyl(bellBody,steel,0,.396,0,.067,.084)
let striker=group(bellStand,-.66,-.29,0)
cyl(striker,steel,0,.205,0,.018,.41);mesh(striker,new T.SphereGeometry(.079,20,12),bronze,0,.415,0)
let accent=mat(0xffc257,.68,.24);accent.emissive.setHex(0x753c09)
let ratchet=group(base,0,2.002,-1.038)
ring(ratchet,gold,0,0,.036,.359,.012).rotation.x=0
ring(ratchet,gold,0,0,.036,.155,.009).rotation.x=0
box(car,dark,0,2.558,-1.042,8.62,.075,.101)
for(let i=-4;i<=4;i++)cyl(car,gold,i,2.558,-.979,.025,.022,'z')
for(let i=0;i<15;i++){let tooth=group(ratchet);tooth.rotation.z=i*2*pi/15;box(tooth,gold,0,.425,0,.085,.088,.05)}
cyl(ratchet,bronze,0,0,0,.393,.055,'z')
for(let i=0;i<5;i++)cyl(ratchet,dark,.253*Math.sin(i*2*pi/5),.253*Math.cos(i*2*pi/5),.035,.069,.014,'z')
cyl(ratchet,gold,0,0,.057,.089,.064,'z')
let pawl=group(base,.55,2.33,-.995)
box(pawl,steel,-.16,0,0,.37,.044,.045);cyl(pawl,gold,0,0,0,.065,.08,'z')
for(let i=-24;i<=24;i++)box(car,bronze,i*.175,2.486,-1.037,.083,.096,.065)

cyl(car,black,0,Y,Z-.57,.565,9.73,'x')
for(let y of [2.57,2.74])cyl(car,steel,0,y,-1.65,.07,10.6,'x')
box(car,bronze,0,2.67,-1.46,10,.24,.12)
for(let i=-48;i<=48;i++)box(car,gold,i*.1,2.71,-1.39,.013,i%5?.08:.18,.02)
let wheels=[]
for(let s of [-1,1]){
let g=group(car,s*4.97,Y,Z-.57);wheels.push(g)
cyl(g,steel,0,0,0,.134,1.9,'x');cyl(g,bronze,0,0,0,.61,.28,'x')
cyl(g,jade,s*.78,0,0,.435,.52,'x')
for(let j of [.5,1.04])cyl(g,gold,s*j,0,0,.451,.06,'x')
for(let j=0;j<36;j++){let a=j*pi/18;box(g,dark,s*.78,.435*Math.sin(a),.435*Math.cos(a),.48,.033,.041).rotation.x=-a;box(g,gold,0,.611*Math.sin(a),.611*Math.cos(a),.19,.06,.067).rotation.x=-a}
cyl(g,bronze,s*1.09,0,0,.25,.08,'x')
slab(car,jade,s*4.63,2.91,-2.11,.32,1.41,1.57)
rod(car,gold,[s*4.62,3.31,-2],[s*4.62,3.92,-1.49],.06)
}
cyl(car,steel,0,3.92,-1.45,.034,9.3,'x')
for(let s of [-1,1])cyl(car,dark,s*3.79,3.92,-1.45,.115,.46,'x')
let lever=group(car,-5.04,3.3,-2);rod(lever,steel,[0,0,0],[-.19,1,.65],.085);rod(lever,steel,[-.19,1,.65],[-1.16,1.16,.93],.076);slab(lever,bronze,-1.29,1.15,.93,.73,.13,.41,.06)
for(let s of [-1,1]){
let x=s*3.79
for(let off of [-.25,.25])cyl(car,gold,x+off,3.92,-1.45,.13,.043,'x')
for(let i=-3;i<=3;i++)cyl(car,bronze,x+i*.05,3.92,-1.45,.117,.009,'x')
}
let paper=canvas(1536,2048),pageTex=tex(paper),sheetMat=mat(0xd8d4cc,0,.91,pageTex);sheetMat.side=T.DoubleSide
let geo=new T.PlaneGeometry(8.4,11.2,1,100),pos=geo.attributes.position
for(let i=0;i<pos.count;i++){let h=pos.getY(i)+5.6;pos.setXYZ(i,pos.getX(i),h,-.09*h*h+.013*Math.sin(h*1.8))}
let sheet=mesh(car,geo,sheetMat,0,Y-.26,Z+.009)
let backing=canvas(1536,2048)
backing.fillStyle='#f2dfb7';backing.fillRect(0,0,1536,2048)
for(let i=0;i<160000;i++){backing.fillStyle=Math.random()<.5?'#8d643615':'#fffdec44';backing.fillRect(Math.random()*1536,Math.random()*2048,Math.random()*4,1)}
backing.textAlign='center';backing.fillStyle='#77542d89';backing.font='34px Georgia';backing.fillText('A  U  R  E  L  I  A',768,118);backing.font='italic 24px Georgia';backing.fillText('London    ·    1897',768,158)
backing.fillRect(155,130,400,1.4);backing.fillRect(981,130,400,1.4)
let pages=[];let col=0,line=0,step=.175,dy=.35,N=38,queue=[],active=null,paused=false,redInk=false,muted=false,audio,prev=0
function feed(n){let h=3.53+Math.min(n,4)*dy;for(let i=0;i<pos.count;i++){let t=geo.attributes.uv.getY(i)*h;pos.setY(i,t);pos.setZ(i,-.09*t*t+.013*Math.sin(t*1.8))}pos.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingSphere();pageTex.repeat.y=h/11.2;pageTex.offset.y=1-(3.53+n*dy)/11.2;wheels.forEach(w=>w.rotation.x=-n*dy/.57)}
let imprint=canvas(48,64)
function stamp(ch,force=1,ink=redInk){
if(ch===' ')return
let c=imprint;c.clearRect(0,0,48,64);c.save()
c.translate(24+(Math.random()-.5)*1.05,46+(Math.random()-.5)*2.1)
c.rotate((Math.random()-.5)*.031);c.font='bold 51px Courier New';c.textAlign='center';c.fillStyle=ink?'#951f17':'#161510'
c.fillText(ch,0,0);c.restore()
let im=c.getImageData(0,0,48,64),m=im.data
let spotX=9+Math.random()*29,spotY=15+Math.random()*32
for(let i=3;i<m.length;i+=4)if(m[i]){
let x=(i>>2)%48,y=(i>>2)/48|0
let fade=.23*Math.exp(-((x-spotX)**2+(y-spotY)**2)/63)
m[i]*=Math.max(0,Math.min(1,force*(.97-.18*Math.random()-fade)*(Math.random()<.035?.19:1)))}
c.putImageData(im,0,0)
let x=176+32*col-24,y=Math.round(3.27*1536/8.4)+line*64-31
paper.globalAlpha=.16;paper.drawImage(c.canvas,x+1,y+1);paper.globalAlpha=1;paper.drawImage(c.canvas,x,y);pageTex.needsUpdate=true
}
function fresh(sample=false){paper.drawImage(backing.canvas,0,0);line=col=0;if(sample){for(let ch of 'Once upon a time, '){stamp(ch);col++}line=0;col=18}feed(line);car.position.x=(18.5-col)*step;pageTex.needsUpdate=true}

fresh(false)
function sound(){}
function start(c){
if(col>=N&&c!='\n'){queue.unshift(c);c='\n'}
const key=c.replace(/ł/g,'l').normalize('NFD')[0]
let index=chars.indexOf(key);if(index<0)index=shift.indexOf(key)
if(index<0&&c!=' '&&c!='\n')index=chars.indexOf('/')
active={c,k:keys[chars[index]||c],bar:bars[index],t:0,x:car.position.x,hit:false,force:.9+Math.random()*.2,ink:redInk,rot:ratchet.rotation.z,sp:spools[0].rotation.y,duration:c==='\n'?.49+col*.007:(c===' '?.157:.198)*(.91+Math.random()*.18)}
sound('key',c==='\n'?1.6:1,(active.k?.position.x||0)*.14)}
function smooth(x){x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
function spring(t){return t>=1?1:1-Math.exp(-7*t)*(Math.cos(9*t)+.778*Math.sin(9*t))}
function phase(a){
if(!a)return '等待击键'
let t=a.t
if(a.c==='\n')return t<.22?'拨杆送纸':t<.86?'纸车回位':'限位缓冲'
if(a.c===' ')return t<.55?'空格下压':'释放一齿'
return t<.18?'键杆下压':t<.4?'字杆扬起':t<.5?'字模击印':t<.72?'擒纵进格':'回落复位'}
function advance(dt,target=null){
if(paused&&target===null)return
if(!active&&queue.length)start(queue.shift())
if(!active)return
let a=active,ret=a.c==='\n',old=a.t,t=a.t=target??Math.min(1,old+dt*Number($('speed').value)/a.duration)
if(ret){
let f=smooth((t-.12)/.77),offset=3.2375-a.x
lever.rotation.x=.57*smooth(t/.19)*(1-smooth((t-.73)/.27))
car.position.x=a.x+offset*f+(t>.86?.059*Math.sin((t-.86)*pi/.14):0)
ratchet.rotation.z=a.rot+offset/step*f*2*pi/15
feed(line+smooth(t/.34))
let n=Math.ceil(offset/step),to=Math.round(n*f),from=a.teeth||0
for(let i=from;i<to;i++)sound('rack',.66,car.position.x*.12,.009*(i-from))
a.teeth=to
if(old<.89&&t>=.89)sound('stop',1,.4)
if(t===1){col=0;if(++line>=23){pages.push(paper.canvas.toDataURL());fresh()}}
}else{
let finger=smooth(t/.315)*(1-smooth((t-.47)/.48)),rise=smooth((t-.105)/.24)*(1-smooth((t-.505)/.216))
let f=t<.4?Math.pow(Math.max(0,(t-.05)/.35),1.69):t<.46?1:1-smooth((t-.46)/.403)
if(t>.863)f=.028*Math.sin((t-.863)*pi/.137)
let slide=spring(Math.max(0,(t-.54)/.46))
shifts[0].position.y=shift.includes(a.c)?-.155*finger:0
if(a.k){a.k.position.y=a.k.userData.y-.174*finger;a.k.rotation.x=.044*finger}
if(a.bar){
let u=a.k.userData;a.bar.userData.shank.material=t===1?a.bar.userData.original:accent;a.bar.userData.link.material=t===1?dark:gold
u.hinge.rotation.x=u.angle+.174*finger/u.len
a.bar.rotation.x=1.41-1.733*f
alignLink(a.k,a.bar);lift((a.ink?.52:.376)*rise)
spools.forEach((g,i)=>g.rotation.y=a.sp+.057*smooth((t-.61)/.32))
}
if(!a.hit&&t>=.4){a.hit=true;if(a.bar)stamp(a.c,a.force,a.ink);sound(a.bar?'strike':'space',a.force);col++}
if(old<.54&&t>=.54){sound('esc',.91,.15);if(col===33)sound('bell',.94,.69)}
if(old<.864&&t>=.864)sound('felt',.75,(a.k?.position.x||0)*.12)
ratchet.rotation.z=a.rot-slide*2*pi/15;pawl.rotation.z=-.37*Math.sin(pi*smooth((t-.47)/.3))
car.position.x=a.x-step*slide
if(col===33&&a.hit){striker.rotation.z=-.53*Math.sin(pi*smooth((t-.4)/.32));bellBody.rotation.z=t>.54?.037*Math.sin((t-.54)*pi*26)*(1-t):0}
}
if(t===1){active=null;striker.rotation.z=bellBody.rotation.z=0}}

let cursor=0
return {root:scene,write(time){
 const j=strokes.findIndex(k=>k.end>time)
 const now=j<0?strokes.length:j+Math.max(0,(time-strokes[j].t)/(strokes[j].end-strokes[j].t))
 if(now<cursor){
   if(active)advance(0,1)
   fresh(false);cursor=0
 }
 while(cursor<now-.00001){
   const i=Math.floor(cursor)
   if(!active)start(strokes[i].ch)
   cursor=Math.min(now,i+1)
   advance(0,cursor-i)
 }
 if(j<0)feed(4+2.92*smooth((time-strokes.at(-1).end)/.71))
}}
}

