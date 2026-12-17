import * as T from 'three'
import {at,bevel,pipe,ice,amber,print} from './atelier'
import {graphite,champagne,ebony,titanium} from './salon39'
import {box,texture,tube,orb} from './art'
import {strut} from './skiff35'
const P=Math.PI
export const lacquer=(color,metalness=.38,roughness=.31)=>new T.MeshStandardMaterial({color,metalness,roughness})
export const ivory=lacquer(0xe8dfcb),marine=lacquer(0x243449,.52,.294),gilt=lacquer(0xc68541,.78,.272),ember=lacquer(0xd1612c)
const carbon=lacquer(0x36414c)
export function plating(base,rows){
 const map=texture(2048,1536,(c,w,h)=>{
  c.fillStyle='#fff';c.fillRect(0,0,w,h)
  let seed=1847
  const r=()=>((seed=seed*16807%2147483647)/2147483647)
  for(let i=0;i<85000;i++){
   c.fillStyle=i%2?'#3b372d0c':'#75665311';c.fillRect(r()*w,r()*h,1,1+r()**5*16)
  }
  const seam=(x,y,a,b,k)=>{
   c.beginPath();c.roundRect(x,y,a,b,k)
   c.strokeStyle='#302926cc';c.lineWidth=2.5;c.stroke()
   c.fillStyle='#615b5311';c.fill()
   for(let u of [x+12,x+a-12])for(let v of [y+12,y+b-12]){
    c.fillStyle='#383331da';c.beginPath();c.arc(u,v,3.4,0,7);c.fill()
   }
  }
  const step=h/rows
  for(let j=0;j<rows;j++)for(let s=0;s<2;s++){
   c.save()
   if(s){c.translate(w,0);c.scale(-1,1)}
   const y=j*step
   c.fillStyle='#21190f77'
   for(let i=0;i<19;i++){c.beginPath();c.arc(i*55+15,y+18,3,0,7);c.fill()}
   seam(-10,y,544,step,11);seam(534,y,430,step,8)
   if(j%3!==1){
    const a=j%2?216:654
    seam(a,y+step*.16,212,step*.59,19)
    c.fillStyle='#352d23c0'
    for(let i=0;i<7;i++)c.fillRect(a+39+i*21,y+step*.28,10,step*.32)
   }else{
    c.fillStyle='#383a3db8'
    for(let i=0;i<11;i++)c.fillRect(177+i*13,y+step*.42,i%3?3:9,26)
    c.font='bold 19px monospace';c.fillText('S-02   /   '+(100+j),177,y+step*.42+59)
   }
   c.restore()
  }
 })
 const m=base.clone();m.map=map;m.bumpMap=map;m.bumpScale=.0012
 return m
}
function axis(p,m,x,y,z,r,d){
 const o=tube(p,m,x,y,z,r*2,d,r*2);o.rotation.z=P/2;return o
}
function hinge(g,x,y,z,s,r,w){
 for(const [j,m] of [graphite,titanium,ebony,gilt,carbon].entries()){
  axis(g,m,x+s*j*.004,y,z,r*(1-.178*j),w+.018*j)
 }
}
export function chassis(g,s,z,rear){
 const x=rear?1.144:.623
 const p=at(g,s*x,0,z)
 const A=[0,-.485,-.201],B=[s*.183,-1.202,.023],C=[s*.036,-.506,.409]
 bevel(p,marine,0,-.447,.061,.487,.276,1.038,.069)
 bevel(p,graphite,0,-.565,.059,.433,.123,.857,.039)
 bevel(p,titanium,0,-.625,.059,.386,.041,.698,.015)
 if(!rear){
  for(let k of [-1,1])strut(p,carbon,[-s*.39,-.468,k*.31],[s*.115,-.462,k*.31],.277)
 }
 function piston(a,b,diam){
  const point=t=>a.map((v,i)=>v*(1-t)+b[i]*t)
  for(const [t,u,m,d] of [[0,1,titanium,1],[.025,.606,graphite,1.49],[.25,.586,carbon,1.55],[.56,.614,gilt,1.6],[.64,.813,titanium,1.08],[.813,.999,graphite,1.45]] as any)
   strut(p,m,point(t),point(u),diam*d)
  for(let k=0;k<6;k++)strut(p,ebony,point(.331+.032*k),point(.348+.032*k),diam*1.603)
 }
 for(let i of [-1,1])piston([s*i*.097,A[1],A[2]],[B[0]+i*s*.097,B[1],B[2]],.102)
 piston(B,C,.117)
 hinge(p,0,-.607,-.165,s,.105,.401);hinge(p,.183*s,-1.198,.023,s,.127,.417)
 pipe(p,ebony,[[s*.219,-.586,-.2],[s*.32,-.728,-.201],[s*.372,-1.048,-.084],[s*.319,-1.175,-.047]],.022)
 pipe(p,gilt,[[s*.221,-.585,.39],[s*.25,-.699,.267],[s*.26,-.903,.138],[s*.278,-1.118,.049]],.012)
 const foot=at(p,.183*s,-1.349,.027)
 bevel(foot,ebony,0,-.039,0,.646,.078,.88,.037)
 bevel(foot,titanium,0,.014,0,.624,.084,.846,.036)
 bevel(foot,marine,0,.046,0,.57,.095,.748,.036)
 bevel(foot,ember,0,.096,0,.508,.024,.509,.01)
 for(let j of [-1,1]){
  for(let i=0;i<8;i++)bevel(foot,graphite,j*.303,-.04,(i-3.5)*.103,.058,.087,.048,.009)
  for(let k of [-1,1])tube(foot,graphite,j*.202,.096,.307*k,.048,.026,.048)
  bevel(foot,amber,j*.292,.049,0,.018,.021,.253,.008)
 }
}
export function fittings(h,s,upper){
 const z=-1.105
 if(s>0)for(let j=0;j<8;j++){
  const a=P*j/4,x=.465*Math.cos(a),b=.465*Math.sin(a)
  const bolt=at(h,x,1.016,z+b,-a)
  bevel(bolt,carbon,0,0,0,.199,.093,.102,.016)
  bevel(bolt,gilt,.053,.038,0,.065,.04,.086,.009)
  tube(bolt,ebony,-.009,.049,0,.029,.021,.029)
 }
 if(s>0)for(let i=0;i<4;i++)tube(h,[graphite,titanium,ebony,carbon][i],0,1.083+i*.013,z,.593-i*.066,.017,.593-i*.066)
 if(s>0)for(let j=-3;j<=3;j++)box(h,j===0?amber:graphite,.039*j,1.136,z,.017,.011,.238)
 const fn=(j,theta,r=0)=>{
  const [z,y,w,b]=upper[j]
  return [s*(w+r)*Math.sin(theta),y+(b+r)*Math.cos(theta),z]
 }
 // Narrow longitudinal frames, distinct from the pressure seal and the external latches.
 for(let a of [.24,.84,1.31]){
  for(let [i,k] of [[1,6],[8,11]])pipe(h,a===1.31?gilt:carbon,Array.from({length:k-i},(_,n)=>fn(n+i,a,.001)),a===1.31?.012:.006)
 }
 for(let j of [5,8]){
  const band=at(h,0,0,upper[j][0])
  for(let i=0;i<=13;i++){
   const theta=i*P/26,[x,y]=fn(j,theta,j===5?.063:.038)
   const rivet=at(band,x,y,.001);rivet.rotation.z=-s*theta
   tube(rivet,graphite,0,.002,0,.031,.01,.031)
   tube(rivet,champagne,0,.008,0,.02,.006,.02)
  }
 }
 // Propulsion heat exchangers along the tapered stern.
 for(let j=0;j<8;j++){
  const zz=-2.95+.131*j
  const rad=zz< -2.46?.843+(zz+2.46)*.144:.843+(zz+2.46)*.022
  const vent=at(h,s*.447,.082+rad*.858,zz)
  vent.rotation.z=-s*.446
  bevel(vent,graphite,0,0,0,.352,.081,.103,.016)
  bevel(vent,titanium,0,.046,0,.307,.021,.067,.009)
  bevel(vent,ebony,0,.057,0,.284,.012,.049,.004)
 }
 // Dorsal keel, anti-collision light and a short avionics blister.
 bevel(h,marine,s*.157,.837,-2.61,.181,.149,1.281,.059)
 bevel(h,gilt,s*.21,.914,-2.591,.034,.027,1.128,.011)
 const fin=at(h,.107*s,1.146,-3.359,s*P/2)
 for(let k of [0,1,2])box(fin,graphite,(.393-.072*k)*s,-.063,.002,.035,.26,.013)
 for(let k=0;k<7;k++)axis(h,titanium,s*.099,1.469,-3.806+.094*k,.012,.024)
 pipe(h,gilt,[[s*.102,.861,-2.097],[s*.102,1.262,-2.779],[s*.102,1.521,-3.242]],.013)
}

