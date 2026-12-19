import * as T from 'three'
import {box,group,batch} from './art'

// Geometry follows the visor gasket on the shared millimetre rig. The marks
// stay readable by shape at intercom size, including in monochrome.
const badges=new Map<boolean,T.Group>()
export function helmetBand(head:T.Object3D,rescue:boolean) {
 if(!badges.has(rescue)){
  const part=group(new T.Group())
  const arc=(material:string|number,start:number,end:number,z:number,thickness:number)=>{
   const path=new T.TorusGeometry(134,thickness,8,Math.ceil(40*(end-start)),(end-start)*Math.PI)
   path.rotateZ(start*Math.PI)
   box(part,material,0,5,z,1,1.095,1,path)
  }
  arc(0x101e29,.17,.83,61,7.1)
  const light=rescue?'#41edf9':'#ff8a32'
  for(const [a,b] of rescue?[[.19,.477],[.523,.81]]:[[.19,.28],[.302,.392],[.608,.698],[.72,.81]])arc(light,a,b,67,4.5)
  if(!rescue){
   // Orange instrument housing with two vent slots on the laboratory suit.
   box(part,0xd45513,0,151,49,79,24,32)
   for(const x of [-12,12])box(part,light,x,152,66,12,15,4)
  }
  batch(part)
  badges.set(rescue,part)
 }
 head.add(badges.get(rescue)!.clone())
}
