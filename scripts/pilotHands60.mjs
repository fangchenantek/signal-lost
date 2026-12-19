// Test-only player. Use actual key/mouse handlers. No calls to the pilot,
// movie controls, or internal game actions. Simulated time between inputs.
export function manualControls60() {
 const aim=(q,x,y,z)=>face60(x,z,Math.atan2(y-(q.y??9.59),Math.hypot(q.x-x,q.z-z)))
 const run=(ms,...codes)=>{
  codes.forEach(k=>__key(k))
  advanceTime(ms,false)
  codes.forEach(k=>__key(k,false))
 }
 const tap=(k,pause=280)=>{__press(k);run(pause)}
 const shoot=(q,x,y,z,ms)=>{
  aim(q,x,y,z);fire60(true);run(ms);fire60(false)
 }
 window.hands60=()=>{
  const s=__sim(),q=s.cabin,m=q.ops
  if(!s.assist||s.assist.active)throw Error('Unexpected assisted input')
  switch(s.assist.task){
   case 'jog':{
    if(q.u<2.56)return run(420)
    if(Math.abs(q.deg)<5.3)return run(460)
    return run(Math.abs(q.deg)>14?152:65,q.deg>0?'KeyA':'KeyD')
   }
   case 'repair':
    if(q.u<2.2)return run(530)
    if(q.gear<2)return tap('KeyE',633)
    return run(1510,'KeyA')
   case 'micro':
    if(q.u<1.93||q.locked)return run(967)
    return run(1500,'KeyW')
   case 'label':
    if(q.u<2.34)return run(452)
    return tap(q.selection===2?'KeyE':'KeyD',525)
   case 'radio34':{
    if(q.u<1.1)return run(724)
    // Wheel in 4 ms notches, then confirm.
    if(Math.abs(m.lag-184)<=3.93)return tap('KeyE')
    const d=m.lag>184?100:-100
    for(let i=0;i<Math.min(6,Math.round(Math.abs(m.lag-184)/4));i++)
     window.dispatchEvent(new WheelEvent('wheel',{deltaY:d,bubbles:true}))
    return run(340)
   }
   case 'bus34':
    if(q.u<1.22)return run(680)
    if(m.shed[0]&&m.shed[2])return tap('KeyE')
    if(m.cursor===(!m.shed[0]?0:2))return tap('KeyE',503)
    return tap('KeyS')
   case 'fly34':{
    if(m.fail>0)throw Error('Docking error '+m.why)
    const codes=[]
    if(m.elapsed>2&&m.range>12)codes.push('Space')
    const x=m.dx+m.vx*.18,y=m.dy+m.vy*.18
    if(Math.abs(x)>.069)codes.push(x>0?'KeyD':'KeyA')
    if(Math.abs(y)>.069)codes.push(y>0?'KeyW':'KeyS')
    return run(codes.length>1?145:312,...codes)
   }
   case 'cut':{
    const i=q.cut.findIndex(v=>v<1)
    return shoot(q,i?.443:-.443,9.123,-3.582,869)
   }
   case 'heat':{
    if(q.dead)return run(2080)
    if(q.u<1.4)return run(516)
    const i=q.chains.findIndex(v=>v>0)
    if(i!==-1)return shoot(q,i?2.757:-2.757,11.391,13.624,527)
    if(!q.band.level)return run(620,q.y<10.2?'Space':'ShiftLeft')
    if(!q.armed)return tap('KeyQ')
    return run(609)
   }
   case 'sever':{
    if(q.active===-1)return run(316)
    const i=q.active
    return shoot(q,(i-1)*3.85,i===1?11.12:9.826,i===1?-13.75:-14.5,375)
   }
   default:throw Error('Unknown task '+s.assist.task)
  }
 }
}
