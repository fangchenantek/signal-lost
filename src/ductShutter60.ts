import * as T from 'three'
import {at,bevel,steel,black,flatten,print} from './atelier'
import {box} from './art'

// Times are shared by the shutters, insert shot, impact and interlock.
export const vent60={cut:3.79,impact:4.89,latched:5.11,back:5.49}
const S=T.MathUtils.smoothstep,orange=0xb65624
export function shutter60(bay:T.Group,id:string){
 const rail=at(bay,0,1.45,.721)
 const led=new T.MeshBasicMaterial({color:0xff7d28})
 const locks=[],lamps=[]
 const leaf=at(rail,0,0,0)
 for(const side of [-1,1]){
  bevel(rail,black,side*.725,0,-.163,.127,1.548,.494,.032)
  bevel(rail,steel,side*.719,0,.068,.088,1.5,.081,.016)
  bevel(rail,black,0,side*.684,-.144,1.442,.134,.573,.027)
  for(const x of [-.59,-.35,0,.35,.59])box(rail,orange,x,side*.69,.149,.118,.036,.012).rotation.z=.32*side
  const a=at(leaf,0,0,0)
  // Overlapping steel slats travel from their cassettes along two guide rails.
  bevel(a,black,0,side*.054,.065,1.33,.103,.068,.012)
  box(a,led,0,side*.055,.102,1.089,.022,.012)
  const slats=[]
  for(let n=0;n<5;n++){
   const b=at(leaf,0,0,0),y=0
   bevel(b,n===0?orange:steel,0,y,.009,1.341,.122,.082,.012)
   for(const j of [-1,1]){
    box(b,black,j*.572,y,.053,.103,.042,.013)
    box(b,black,j*.347,y,.053,.212,.014,.008)
   }
   if(side===1&&n===1)print(b,'ISO   /   '+id.slice(0,2),0,0,.058,.43,.096,'#d5f0f0','#0d2030')
   flatten(b);slats.push(b)
  }
  flatten(a)
  const pawl=at(bay,0,1.45,.867)
  bevel(pawl,black,0,0,0,.223,.227,.091,.022)
  bevel(pawl,orange,0,0,.049,.171,.183,.032,.019)
  box(pawl,led,0,0,.069,.055,.105,.008)
  const lamp=box(bay,led,.724*side,1.45,.842,.031,.855,.019)
  locks.push({a,pawl,slats,side});lamps.push(lamp)
 }
 // Batch fixed pieces separately, keeping moving links independent.
 leaf.removeFromParent();flatten(rail);rail.add(leaf)
 return (t:number,active:boolean,locked:boolean,clock:number)=>{
  const closing=clock>=vent60.cut
  const k=locked?1:S(clock,vent60.cut+.17,vent60.impact)
  const latch=locked?1:S(clock,vent60.impact,vent60.latched)
  led.color.setHex(latch>.86?0x4affd3:active||closing?0xff782c:0x41617a)
  const pulse=active?1+.34*Math.cos(t*7):1
  for(const l of lamps)l.scale.y=.855*pulse
  leaf.visible=k>.002
  for(const {a,pawl,slats,side} of locks){
   // Only exposed slats extend past the upper and lower housings.
   a.position.y=side*.636*(1-k)
   for(let i=0;i<5;i++){
    const slat=slats[i],y=.16+i*.116+.636*(1-k)
    slat.position.y=side*y;slat.visible=y<.692
   }
   pawl.position.x=side*(.717-.178*latch)
  }
  return k
 }
}
