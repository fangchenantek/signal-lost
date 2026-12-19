// Hull metres. New Earth flies towards -X. Starboard is +Z. The returned
// ferry is perpendicular to its original cradle, nose to the pressure collar.
import {Vector3 as V,Quaternion as Q,Euler,MathUtils} from 'three'
const S=MathUtils.smoothstep, P=Math.PI
export const berth61={x:-3,z:15.08,throat:3.92,beak:13.73,hinge:1.53,centre:7.47,well:25.8}
export const muzzlePivot=new V(-72,-8.92,0)
export const breakTime=3.14
export function approachPose(range=berth61.throat,dx=0,dy=0,yaw=0,bank=0){
 const d=berth61
 const q=new Q().setFromEuler(new Euler(0,-P/2+yaw,bank,'ZYX'))
 const face=new V(d.x-dx,dy,d.z+range)
 const center=face.clone().sub(new V(-d.beak,0,0).applyQuaternion(q))
 const aft=center.clone().add(new V(d.centre,0,0).applyQuaternion(q))
 return {face,q,center,aft}
}
const moored=approachPose()
// The four separation bolts fire together, then cold-gas pushers accelerate
// the free module. Integrated half-cosine throttle; coast without easing out.
function coast(t,ramp){
 return t<=0?0:t>=ramp?t-ramp/2:t/2-Math.sin(P*t/ramp)*ramp/(2*P)
}
export function tailPose(t){
 const s=Math.max(0,t-breakTime),x=coast(s-.92,3.54)
 const z=coast(s,.284),w=coast(s-1.016,1.67)
 const p=moored.aft.clone().add(new V(-24.8*x,-2.47*x,6.42*z-4.12*w))
 const q=new Q().setFromEuler(new Euler(.304*Math.sin(.97*w),-P/2+.34*Math.sin(w*1.27),.29*w,'YXZ'))
 return {p,q}
}
// The much smaller X-07 cylinder has its own downward-facing catapult.
// It never passes through the occupied starboard docking arm.
export function caskPose(t){
 const s=Math.max(0,t-breakTime),x=coast(s-1.31,2.42),u=coast(s-1.74,1.31)
 const rail=3.891*S(t,3.14,4.63)
 const p=new V(berth61.well-32.4*x,-8.51-2.62-rail-7.8*coast(s-.71,1.36)+4.16*coast(s-2.32,2.15),-2.21*x)
 const q=new Q().setFromEuler(new Euler(P/2+.59*Math.sin(.97*u),u*.94,.38*u,'ZXY'))
 return {p,q}
}
export function point61(pose,v){
 return v.clone().applyQuaternion(pose.q).add(pose.p)
}
