import * as T from 'three'
import {texture,box,orb,tube,V,glow} from './art'
import {at,bevel,flatten,print,pipe} from './atelier'
import {finish} from './materials'
import {emblem} from './brand'
export {T,texture,box,orb,tube,V,glow,at,bevel,flatten,print,pipe}
export const P=Math.PI,D=2*P
export const coat=(color,m=.41,r=.365)=>new T.MeshStandardMaterial({color,roughness:r,metalness:m})
export const white=finish(0xf5f3ec,'paint'),silver=finish(0xc4cbd0),coal=finish(0x293d49),rubber=coat(0x12161b,.06,.81),copper=finish(0xf37a32,'paint'),gold=finish(0xc39962),amber='#ffb658',cold='#81e7ff',hot='#ffedd0'
export const pane=new T.MeshPhysicalMaterial({color:0x60879a,transparent:true,roughness:.14,metalness:.43,opacity:.138,depthWrite:false,side:T.DoubleSide,clearcoat:.72})
// Seam and fastener atlas in local hull coordinates. Use one UV island per band.
function patterned(color,dark){
 const map=texture(1024,512,(c,w,h)=>{
  let seed=17
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
  c.fillStyle='#fcfaf9';c.fillRect(0,0,w,h)
  for(let i=0;i<7000;i++){
   c.fillStyle='rgba(27,31,42,'+rand()*.17+')'
   c.fillRect(w*rand(),h*rand(),1+rand()**5*28,.28+rand()*1.88)
  }
  const line=(x,y,a,b)=>{c.fillStyle='#3b3e43';c.fillRect(x,y,a,b);c.fillStyle='#fff';c.fillRect(x+2,y+2,a,b)}
  for(let i=0;i<4;i++){
   const x=i*256
   c.fillStyle='rgba(65,52,42,'+rand()*.115+')';c.fillRect(x,0,256,h)
   // Rolled panels, feathered sooting around fasteners, machined inspection covers.
   for(let y of [0,312]){
    const height=y?200:312
    const sh=c.createLinearGradient(x,0,x+256,0)
    sh.addColorStop(0,'#241e1972');sh.addColorStop(.04,'#31271c28');sh.addColorStop(.24,'#22190700');sh.addColorStop(.88,'#22190700');sh.addColorStop(1,'#15171d67')
    c.fillStyle=sh;c.fillRect(x,y,256,height)
    c.strokeStyle='#5b564b88';c.lineWidth=1;c.beginPath();c.roundRect(x+7,y+7,242,height-14,10);c.stroke()
    for(let j=0;j<6;j++)for(const a of [13,242]){
     c.fillStyle='#343840';c.fillRect(x+a,y+18+(height-38)*j/5,3,3)
     c.fillStyle='#fff';c.fillRect(x+a,y+21+(height-38)*j/5,3,1)
    }
    if(!y||i%2){
     c.fillStyle='#423d3928';c.fillRect(x+22,y+23,110,28)
     c.fillStyle='#353432bd';c.font='bold 9px monospace';c.fillText('NE • 0'+(i+1)+'   //   '+(y?'C':'A'),x+29,y+35)
     for(let k=0;k<29;k++)c.fillRect(x+29+3*k,y+40,1+rand(),5)
    }
    for(let k=0;k<26;k++){
     const u=x+12+rand()*231,v=y+(rand()>.5?height-9:8)
     c.fillStyle=k%2?'#3c362955':'#ffffff88'
     c.fillRect(u,v,1+rand()*3,1+rand()**5*31)
    }
   }
   line(x,0,3,h)
   for(const y of [0,312]){
    line(x,y,256,2)
    for(let j=0;j<4;j++){
     c.fillStyle='#686962';c.fillRect(x+10+75*j,y+10,3,3)
    }
   }
   const y=161+i%3*84
   c.fillStyle='#3b3a37';c.fillRect(x+21,y,17,5)
   for(let a=0;a<10;a++)c.fillRect(x+44+3*a,y,1+rand(),5)
   c.strokeStyle='#5d605e';c.lineWidth=1.5;c.strokeRect(x+164,24,63,35)
   c.fillStyle='#3b4147';c.fillRect(x+212,37,10,7)
   if(i%2===0)for(let j=0;j<9;j++)c.fillRect(x+116+j*8,471,5,26)
  }
 })
 map.wrapS=map.wrapT=T.RepeatWrapping
 const m=coat(color,dark?.72:.39,dark?.58:.68)
 const rough=texture(1024,512,(c,w,h)=>{
  c.fillStyle='#bcbcbc';c.fillRect(0,0,w,h)
  c.globalAlpha=.43;c.drawImage(finish(0xffffff).roughnessMap.image,0,0,w,h)
  c.globalAlpha=.21;c.drawImage(map.image,0,0)
 })
 rough.colorSpace=T.NoColorSpace;rough.wrapS=rough.wrapT=T.RepeatWrapping
 m.roughnessMap=rough;m.map=m.bumpMap=map;m.bumpScale=.052;m.side=T.DoubleSide;return m
}
export const tile=patterned(0xa2bcca,false),dark=patterned(0x223844,true),stripe=patterned(0xf9772c,false)
// Fleet A uses the same fastener, bump and roughness atlases in each paint zone.
function tint(color:number){
 const material=tile.clone()
 material.color.setHex(color)
 return material
}
export const belly=tint(0x365769),spinePaint=tint(0x547588),railPaint=tint(0x97b1bb),motorPaint=tint(0x567a8e),lifeboat=tint(0xc6d7de)
const power=(v,p)=>Math.sign(v)*Math.abs(v)**p
// Stations are [longitudinal x, centre y, centre z, vertical radius, lateral radius].
export function skin(g,m,stations,p=.82,start=0,end=D,density=1,tileSize=16){
 const curve=new T.CatmullRomCurve3(stations.map(a=>new V(a[0],a[1],a[2])),false,'catmullrom',.42)
 const radius=new T.CatmullRomCurve3(stations.map(a=>new V(a[3],a[4],0)),false,'catmullrom',.42)
 const n=Math.max(3,(stations.length-1)*density),l=Math.max(5,Math.round(56*(end-start)/D)),v=[],uv=[],index=[]
 const height=Math.max(...stations.map(a=>a[3]))
 for(let i=0;i<=n;i++){
  const c=curve.getPoint(i/n),r=radius.getPoint(i/n)
  for(let j=0;j<=l;j++){
   const a=start+(end-start)*j/l
   v.push(c.x,c.y+Math.max(.005,r.x)*power(Math.sin(a),p),c.z+Math.max(.005,r.y)*power(Math.cos(a),p))
   uv.push((c.x-stations[0][0])/tileSize+.0001,(a-start)*height*1.55/tileSize+.008)
   const k=i*(l+1)+j
   if(i&&j)index.push(k-l-2,k-1,k,k-l-2,k,k-l-1)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setIndex(index);geo.computeVertexNormals()
 return box(g,m,0,0,0,1,1,1,geo)
}
export function lathe(g,m,x,y,z,r,len,r2=r,N=48){
 const b=box(g,m,x,y,z,1,1,1,new T.CylinderGeometry(r2,r,len,N))
 b.rotation.z=-P/2;return b
}
export function link(g,m,a,b,r,q=r,n=10){
 const d=new V(...b).sub(new V(...a)),o=box(g,m,...a,1,1,1,new T.CylinderGeometry(q,r,d.length(),n))
 o.position.addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize());return o
}
export function tag(g,s,x,y,z,w,h,name){
 const map=texture(1024,128,c=>{
  emblem(c,7,6,119,false);c.font='bold 91px Arial';c.fillStyle='#15202d';c.fillText('E9',148,98)
  c.fillStyle='#fa6a15';c.font='italic 900 109px Arial';c.fillText('/',309,100)
  c.fillStyle='#17212a';c.font='bold 90px Arial';c.fillText(name,399,98,608)
 })
 return box(g,new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),x,y,z,w,h,1,new T.PlaneGeometry()).rotation.set(0,s<0?P:0,0)
}
export function rib(g,m,x,y,z,w,h,d){return bevel(g,m,x,y,z,w,h,d,Math.min(w,h,d)*.165)}
export function pin(g,x,y,z,r,m=silver){return lathe(g,m,x,y,z,r,.11,r,12)}
export function ring(g,m,x,y,z,r,b){const o=box(g,m,x,y,z,1,1,1,new T.TorusGeometry(r,b,8,72));o.rotation.y=P/2;return o}

