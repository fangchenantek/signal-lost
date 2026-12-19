// Let the player delegate one specific operation. The assist reads the current
// pose, including overshot dials and a partially rewired bus. It issues ordinary
// controls through the same handlers as the player and relinquishes them on exit.
const actions={
 jog:'校正主轴',repair:'解除卡滞',micro:'自动对焦',label:'核对箱号',
 radio34:'对齐信号',bus34:'分配电力',fly34:'辅助对接',
 cut:'切开舱锁',heat:'锁定热源',sever:'瞄准弱点'
}
export function copilot60(tone){
 let task='',on=false,clock=0,wait=0
 const hint=document.createElement('div')
 hint.id='pilot60';hint.hidden=true
 hint.innerHTML='<kbd>V</kbd><span></span><i></i>'
 document.body.append(hint)
 const label=hint.querySelector('span')
 function title(){
  hint.classList.toggle('active60',on)
  label.textContent=on?'辅助中　·　按 V 接管':'辅助　/　'+(actions[task]||'')
 }
 function enter(id=''){
  const keep=task==='jog'&&id==='repair'&&on
  task=Object.hasOwn(actions,id)?id:''
  clock=wait=0;on=keep
  hint.hidden=true
  if(task)title()
 }
 function toggle(keys){
  if(!task)return false
  on=!on;clock=wait=0;keys.clear()
  tone(on?486:816,.14,on?1038:324,.045,'triangle');title()
  return true
 }
 function tick(dt){
  if(!task)return
  clock+=dt;wait-=dt
 }
 function draw(visible){
  hint.hidden=!visible||!task||(!on&&clock<1.32)
  if(!hint.hidden)hint.classList.toggle('waiting60',!on&&clock>7.5)
 }
 function drive(u,keys,key,m,angle,gear,selection,locked,offset){
  if(!on)return
  keys.clear()
  const tap=(k,period=.43)=>{if(wait<0){wait=period;key(k)}}
  if(task==='jog'&&u>=2.56){
   const err=Math.atan2(Math.sin(angle),Math.cos(angle))
   if(Math.abs(err)>.077)keys.add(err>0?'KeyA':'KeyD')
  }else if(task==='repair'&&u>=2.35){
   if(gear<2)tap('KeyE',.68)
   else if(wait<.04)keys.add('KeyA')
  }else if(task==='micro'){
   if(locked){enter();return}
   if(u>=1.89)keys.add(offset<0?'KeyW':'KeyS')
  }else if(task==='label'&&u>=2.65){
   if(selection!==2)tap(selection===0?'KeyA':'KeyD',1.14)
   else tap('KeyE')
  }else if(task==='radio34'&&u>1.21){
   if(Math.abs(m.lag-184)>1.41){
    keys.add(m.lag>184?'KeyA':'KeyD');wait=.62
   }else tap('KeyE')
  }else if(task==='bus34'&&u>1.13){
   const row=!m.shed[0]?0:!m.shed[2]?2:-1
   if(row===-1||m.cursor===row)tap('KeyE',.79)
   else tap((row+4-m.cursor)%4===3?'KeyW':'KeyS',.34)
  }else if(task==='fly34'&&m.fail<=0){
   const dx=m.dx+.136*m.vx,dy=m.dy+.136*m.vy
   if(Math.abs(dx)>.035)keys.add(dx>0?'KeyD':'KeyA')
   if(Math.abs(dy)>.035)keys.add(dy>0?'KeyW':'KeyS')
   if(m.range<7&&Math.hypot(dx,dy)>.165)keys.add('ShiftLeft')
   else if(m.elapsed>1.45&&m.range>10.1)keys.add('Space')
  }
 }
 return {enter,toggle,tick,drive,draw,get active(){return on},get task(){return task},
  text:()=>task?{task,active:on}:undefined}
}
