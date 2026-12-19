import * as T from 'three'
import {V,box,orb,group,batch,glow} from './art'
// Local +Z is the snout. Each overlapping scute has a folded ridge,
// contrasting lip and translucent-looking growth bands baked into its vertices.
import {plates as enamel,cuticle as hide,tendon as rim52,dentin as pearl} from './chitin54'
const gill=new T.MeshBasicMaterial({color:0x48ffe7})
import {bladder55} from './bladder55'
const cache=new Map()
const small=new T.SphereGeometry(.5,10,7)
function bead(p,m,x,y,z,w,h,d){return box(p,m,x,y,z,w,h,d,small)}
export function spine(p,m,points,r,tip=.002,n=9){
 const c=new T.CatmullRomCurve3(points.map(a=>new V(...a))),geo=new T.TubeGeometry(c,n,r,6)
 const a=geo.attributes.position
 for(let i=0;i<=n;i++){
  const u=i/n,pt=c.getPointAt(u)
  for(let j=i*7;j<i*7+7;j++){
   const v=new V().fromBufferAttribute(a,j).lerp(pt,u**1.45*(1-tip/r))
   a.setXYZ(j,v.x,v.y,v.z)
   if(m===pearl||m===rim52)geo.attributes.uv.setXY(j,u,(j%7)/6)
  }
 }
 geo.computeVertexNormals()
 return box(p,m,0,0,0,1,1,1,geo)
}
export function foil(p,base,knee,tip,width,rise,tilt=0,gold=false){
 const a=new V(...base),b=new V(...knee),c=new V(...tip),axis=c.clone().sub(a).normalize()
 const side=new V(axis.z,tilt,-axis.x).normalize(),up=new V().crossVectors(axis,side).normalize()
 const pos=[],idx=[],colors=[],uv=[]
 const variant=Math.sin(178.15*a.x+129.22*b.y+15.72*c.z)
 const stops=[-1,-.93,-.66,-.23,-.045,0,.045,.23,.66,.93,1]
 for(let i=0;i<=10;i++){
  const t=i/10,center=a.clone().multiplyScalar((1-t)**2).addScaledVector(b,2*t*(1-t)).addScaledVector(c,t*t)
  for(let j=0;j<11;j++){
   const u=stops[j],q=Math.abs(u),w=Math.pow(1-t,.69)*(.63+1.16*Math.sin(2.71*t))
   const v=center.clone().addScaledVector(side,u*width*w).addScaledVector(up,rise*w*(1-q**.64+.1*Math.sin(q*9)))
   v.addScaledVector(axis,-width*q*q*w*.33)
   const ridges=Math.sin(31*t+6*q*q+variant)*Math.sin(4.3*u+variant)
   v.addScaledVector(up,width*.026*w*ridges).addScaledVector(side,u*width*.029*w*Math.sin(56*t+variant))
   pos.push(...v.toArray());uv.push(.018+.07*(1+variant)+.836*t,.5+u*(.44+.039*variant))
   const color=new T.Color(q>.95||i===9||gold&&q<.65?0xe1c18a:q<.02?0x879899:q<.15?0x456574:q>.9?0x1a1525:0x344563)
   color.multiplyScalar(.72+.184*Math.sin(6*t+u)+.34*t+.113*Math.cos(21*t+u*2)+.13*variant+.069*ridges)
   colors.push(...color.toArray())
   const l=i*11+j
   if(i&&j)idx.push(l-12,l-11,l,l-12,l,l-1)
  }
 }
 const geo=new T.BufferGeometry()
 for(const [k,d,size] of [['position',pos,3],['color',colors,3],['uv',uv,2]] as any)geo.setAttribute(k,new T.Float32BufferAttribute(d,size))
 geo.setIndex(idx);geo.computeVertexNormals()
 return box(p,enamel,0,0,0,1,1,1,geo)
}
function sculpt(style){
 const shell=new T.Group(),sack=new T.Group(),ram=style==='ram',fan=style==='fan',egg=style==='bile'||style==='carrier'
 const w=ram?.64:.48
 orb(shell,hide,0,.78,.02,w*2,.76,1.93)
 orb(shell,hide,0,.75,.825,.76,.56,.74)
 for(let i=0;i<(ram?6:10);i++){
  const k=i/10,z=.47-i*.244,h=1.14-.46*k**1.6,r=w*(1-.89*k)
  if(i>3)bead(shell,hide,0,h-.18,z,r*2,r*1.26,.58)
  foil(shell,[0,h-.18,z+.21],[0,h+.14,z-.18],[0,h+.16-k*.36,z-.69],r*.83,.095,0,ram&&i<2)
  for(const s of [-1,1]){
   foil(shell,[s*r*.35,h-.16,z+.25],[s*r*.83,h+.04,z-.13],[s*r*1.44,h-.12,z-.63],r*.64,.112,-s*.59)
   if(i<5)spine(shell,gill,[[s*w*.91,.96,z],[s*w*1.013,.83,z-.05],[s*w*.91,.63,z-.17]],.031,.008,5)
  }
 }
 for(const s of [-1,1]){
  for(let j=0;j<3;j++){
   const x=.106+j*.114
   foil(shell,[s*x,1.047,.56],[s*x*1.26,1.2-j*.106,1.08],[s*(.024+.138*j),.76-.041*j,1.44-.18*j],.208,.131,-s*.57,ram&&j===0)
   foil(shell,[s*x,1.02,.85],[s*(x+.1),1.21,.64],[s*(x+.14),1.46-j*.045,.23-j*.1],.142,.096,s*.35)
  }
  spine(shell,pearl,[[s*.026,1.32,.66],[s*.055,1.21,1.016],[s*.009,.746,1.454]],ram?.096:.031)
  spine(shell,pearl,[[s*.294,.711,.95],[s*.258,.629,1.23],[s*.106,.35,1.36]],.098)
  for(let j=0;j<5;j++){
   const x=s*(.038+j*.04)
   spine(shell,j>2?pearl:hide,[[x,.66,1.123],[x*1.13,.53,1.211],[x*.86,.125+.12*Math.cos(j*5),1.27-j*.023]],.014,.001,6)
  }
  for(let j=0;j<2;j++)bead(shell,'#ff9c24',s*(.23+j*.085),.816+j*.046,1.19-.099*j,.079,.046,.087)
  if(fan)for(let j=0;j<10;j++){
   const t=j/9,h=.984+.185*Math.sin(t*3),x=.9+1.04*Math.sin(2.54*t+.43)
   const tip=[s*x,h-.27,.86-t*2.43]
   foil(shell,[s*.22,h,.47-t*.82],[s*x*.75,h+.36,.66-t*1.99],tip,.262,.091,-s*.21)
   spine(shell,gill,[[s*.44,h+.06,.47-t*.82],[s*x*.74,h+.24,.66-t*1.99],tip],.017)
  }
  if(egg)for(let j=0;j<4;j++){
   const z=.227-j*.344
   spine(sack,pearl,[[s*.38,-.22,z],[s*.634,.12,z-.09],[s*.56,.51,z-.196],[s*.22,.728,z-.23]],.066)
   bead(sack,rim52,s*.396,.28,z-.14,.372,.441,.349)
   bead(sack,'#cce961',s*.548,.326,z-.14,.078,.065,.066)
   spine(sack,'#f8f49c',[[s*.57,.21,z-.14],[s*.569,.4,z-.046],[s*.569,.412,z-.263],[s*.54,.19,z-.21]],.046)
  }
 }
 if(ram){
  for(const s of [-1,1])for(let j=0;j<3;j++){
   const x=(.055+j*.086)*s
   foil(shell,[x,1.015-j*.074,1.34],[s*(.362+j*.045),1.69-j*.13,.692],[s*(.37+.145*j),1.63-j*.116,.083],.234,.133,-s*.33,j===0)
  }
 }
 batch(shell);batch(sack)
 if(egg)bladder55(sack)
 const joints=[]
 for(let s of [-1,1])for(let j=0;j<3;j++){
  const leg=new T.Group(),shin=new T.Group(),r=ram?.221:.143
  // Fold the pauldrons over the exposed ball joint, with a growth seam.
  for(let k=0;k<3;k++){
   const dx=.52+k*.062
   foil(leg,[dx*s,.39,.25],[.716*s,.76-.052*k,.073],[s*(.9+.096*k),.68-k*.096,-.274],r*1.35,.072,-s*.38)
   spine(leg,k===0?gill:rim52,[[s*(dx-.111),.409,.181],[s*.674,.555-.083*k,.21],[s*(.81+.031*k),.491-.124*k,.15]],.025,.007,5)
  }
  spine(leg,hide,[[0,0,0],[s*.362,.21,0],[s*.73,.47,0]],r*1.25,r)
  for(let k=0;k<3;k++)foil(leg,[s*(.09+.16*k),.16+.1*k,0],[s*(.35+.16*k),.4+.1*k,0],[s*(.56+.16*k),.48+.11*k,-.085],r*1.17,.096)
  bead(leg,hide,s*.726,.47,0,r*2.44,r*2.29,r*2.43)
  spine(shin,hide,[[0,0,0],[s*.109,-.375,.058],[s*.338,-.795,-.079],[s*.394,-1.12,0]],r,r*.5)
  for(let k=0;k<3;k++)foil(shin,[s*(.01+k*.06),-.16*k,.13],[s*(.115+.072*k),-.25-.16*k,.22],[s*(.28+.06*k),-.42-.18*k,.105],r*1.09,.04)
  for(let k=0;k<4;k++){
   const dx=.12+k*.076,y=-.151-k*.187
   foil(shin,[s*dx,y,.056],[s*(dx+.28),y-.019,.096],[s*(dx+.16),y-.343,-.075],r,.049,-s*.24)
   spine(shin,rim52,[[s*dx,y,.117],[s*(dx+.137),y-.06,.108],[s*(dx+.183),y-.221,.034]],.021,.006,5)
  }
  if(!j&&!ram)spine(shin,pearl,[[s*.116,-.342,.082],[s*.34,-.53,.296],[s*.512,-1.11,.491]],.114)
  for(let k=-1;k<2;k++)spine(shin,pearl,[[s*.37,-1.033,k*.056],[s*.43,-1.094,k*.082],[s*(.58-.04*Math.abs(k)),-1.14,k*.109]],r*.28,.004,4)
  batch(leg);batch(shin);joints.push({leg,shin,s,j})
 }
 return {shell,sack,joints}
}
export function reef(g,kind){
 if(!cache.has(kind))cache.set(kind,sculpt(kind))
 const model=cache.get(kind),shell=model.shell.clone(),sack=model.sack.clone()
 g.add(shell);shell.add(sack);sack.position.set(0,1.043,-.11)
 const legs=model.joints.map(o=>{
  const {s,j}=o,leg=o.leg.clone(),shin=o.shin.clone()
  leg.position.set(s*.26,.68,.43-j*.45);leg.rotation.y=s*(j-1)*.68
  shin.position.set(s*.73,.47,0);g.add(leg);leg.add(shin)
  return {leg,shin,s,j}
 })
 const eyes=glow(shell,0xff9811,0,.838,1.34,.71,.26,.67)
 return {eyes,legs,shell,sack}
}
