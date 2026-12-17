import * as T from 'three'
import {at,bevel,black,steel,flatten} from './atelier'
import {box,orb,tube} from './art'
const lining=new T.MeshStandardMaterial({color:0x131921,roughness:.78})
const rubber=new T.MeshStandardMaterial({color:0x29323c,roughness:.55})
const shell=new T.MeshStandardMaterial({color:0x495865,metalness:.52,roughness:.34})
const copper=new T.MeshStandardMaterial({color:0xb45727,metalness:.36,roughness:.48})
// In the insert use a pinch grip, not the trigger pose. Origin is on the
// paper edge. Millimetres, +X out of the page margin and +Z towards the lens.
export function pinch(page,side){
 const hand=at(page,0,0,0)
 hand.scale.set(side*.001,.001,.001)
 const palm=at(hand,0,0,0)
 const pad=(g,m,x,y,z,w,h,d,r=7)=>bevel(g,m,x,y,z,w,h,d,r)
 const sleeve=at(palm,58,-52,14)
 sleeve.rotation.set(-.96,0,.47,'ZXY')
 for(const [y,w,h,m] of [[-272,128,443,black],[-84,139,75,shell],[-46,115,15,lining],[-34,112,9,copper],[-21,102,17,black],[-8,95,19,rubber]] as any)
  tube(sleeve,m,0,y,0,w,h,w*.88)
 for(let i=0;i<5;i++)tube(sleeve,lining,0,-125-i*11,0,135,5,126)
 pad(sleeve,black,0,-85,56,79,52,15)
 for(let j=-1;j<=1;j++)pad(sleeve,steel,0,-86+j*10,65,44,4,3,1)
 orb(palm,lining,42,-29,6,79,97,62)
 pad(palm,rubber,41,-22,-5,69,95,52,22).rotation.z=.51
 const welt=at(palm,49,-10,18)
 welt.rotation.z=.66
 pad(welt,black,0,-4,0,55,64,22,9)
 for(let j=0;j<3;j++){
  pad(welt,rubber,0,12-11*j,10,44-2*j,9,8,4)
  pad(welt,lining,0,11-11*j,14,38-3*j,2,2,1)
 }
 for(let j=0;j<4;j++)pad(palm,black,31+6*j,26-j*18,-8,28,19,27,9)
 // Four fingers fan behind the stock, distal pads flush with the back.
 for(let j=0;j<4;j++){
  const f=at(palm,21+j*6,18-j*20,-16)
  f.rotation.z=.22-j*.107
  pad(f,lining,-11,0,0,41,21,22,9)
  pad(f,black,-37,0,1,29,20,21,8)
  pad(f,rubber,-56+j*3,0,2,20,19,18,8)
 }
 const thumb=at(hand,32,-14,23)
 thumb.rotation.z=-.62
 orb(thumb,lining,-5,0,0,50,37,35)
 pad(thumb,rubber,-19,0,-2,42,30,30,13).rotation.y=-.22
 pad(thumb,black,-43,0,-8,34,27,28,12).rotation.y=-.12
 pad(thumb,rubber,-49,0,-16,22,21,9,4)
 for(let k=0;k<4;k++)pad(thumb,lining,-26-2.5*k,0,9-k*.58,1.7,22,3,1)
 pad(thumb,shell,-45,0,5,22,20,6,3).rotation.y=-.14
 pad(thumb,black,-45,0,8,13,12,2,1)
 for(let i=-1;i<=1;i++)pad(thumb,steel,-45+3*i,0,9,1,8,1,.4)
 pad(thumb,black,-11,0,17,24,23,6,3)
 pad(thumb,copper,-6,0,20,3,18,2,1)
 flatten(palm);flatten(thumb)
 hand.visible=false
 return (present,advance,close)=>{
  hand.visible=present&&advance>0
  const f=1-advance
  hand.position.set(side*((side<0?.1305:.0925)+.108*f), (side<0?-.086:-.051)-.421*f,.12*f)
  hand.rotation.z=side*.38*f
  thumb.rotation.y=.53*(1-close)
 }
}

