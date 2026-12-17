// Both tracks run on simulation time. Inputs are scoped to this session.
export const film41={
 dodges:0,clearances:0,scoped:0,evadedPods:0,mode:'',paused:false,done:false,elapsed:0,scene:'',shots:[0,0,0],hits:[0,0,0],history:[] as string[],
 mark(id:string){if(id!==this.scene){this.scene=id;this.history.push(id)}},
 get montage(){return this.mode==='cg'},
}
export function turn41(from:number,to:number,dt:number,fast=false){
 const a=Math.atan2(Math.sin(to-from),Math.cos(to-from)),v=(fast?4.1:2.62)*dt
 return from+Math.max(-v,Math.min(v,a*(1-Math.exp(-(fast?12:8)*dt))))
}
export function controls41(start,suspend){
 const $=id=>document.getElementById(id),bar=$('player41'),f=film41
 let timer
 function reveal(){
  if(!f.mode)return
  bar.classList.add('lit')
  clearTimeout(timer)
  if(!f.paused&&!f.done)timer=setTimeout(()=>bar.classList.remove('lit'),3200)
 }
 function pause(){
  if(f.done||!f.mode)return
  f.paused=!f.paused
  $('hold41').textContent=f.paused?'▶　继续':'Ⅱ　暂停'
  $('hold41').blur();suspend(f.paused);reveal()
 }
 function exit(){location.reload()}
 $('hold41').onclick=pause
 $('exit41').onclick=exit
 $('watch41').onclick=()=>{
  const id='watch'
  if(f.mode||window.loading)return
  f.mode=id
  document.body.classList.add('watching',id)
  $('track41').textContent='观影模式'
  bar.hidden=false;reveal();start()
 }
 window.addEventListener('mousemove',reveal)
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&f.mode&&!f.paused&&!f.done)pause()
 })
 window.addEventListener('keydown',e=>{
  if(!f.mode||['KeyM','KeyG','KeyF','F11'].includes(e.code))return
  e.stopImmediatePropagation()
  if(['Escape','Space','KeyP'].includes(e.code)){
   e.preventDefault()
   if(!e.repeat)e.code==='Escape'?exit():pause()
  }
 },true)
 return ()=>{
  f.done=true;suspend(true);bar.classList.add('lit')
  $('track41').textContent='放映结束';$('hold41').hidden=true
 }
}
