import {session,cuts,journal} from './session60.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const opt=Object.fromEntries(process.argv.slice(2).map(v=>v.split('=')))
const {lang='zh',file='docs/index.html',out='cover61'}=opt
const side='e9-homebound-handoff-v1'
const storage={[journal]:{version:1,deck:cuts.d6,cabin:cuts.c11},[side]:{version:1,cabin:{...cuts.c78,rescue36:3}}}
const run=await session({lang,file,out,storage,reducedMotion:opt.still?'reduce':'no-preference'})
const {state,p,shot,frame,dir}=run, track=[]
const tick=async(n=15)=>p.evaluate(n=>{
 const old=performance.now.bind(performance),base=old()
 let f=0
 try{
  performance.now=()=>base+76*f
  do{advanceTime(0)}while(++f<n)
 } finally {performance.now=old}
},n)
async function viewport(width,height){
 await p.setViewportSize({width,height})
 await p.waitForTimeout(125)
 await frame(1);await p.waitForTimeout(48);await frame(1)
}
function probe(){
 const e=[]
 const visible=a=>a.offsetWidth>0&&getComputedStyle(a).visibility!=='hidden'
 const q=s=>document.querySelector(s)
 const all=[...document.querySelectorAll('#menu main button,#menu header button,#menu footer button,#inspect61')].filter(visible)
 const boxes=all.map(a=>a.getBoundingClientRect())
 const label=a=>a.id||a.textContent
 for(const [i,r] of boxes.entries()){
  const a=all[i]
  if(!a.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)))e.push('blocked '+label(a))
  if(r.left<-.5||r.right>innerWidth+.5||r.top<-.5||r.bottom>innerHeight+.5)e.push('clipped '+label(a))
  for(let j=0;j<i;j++){
   const b=boxes[j]
   if(Math.min(r.right,b.right)-Math.max(r.left,b.left)>1&&Math.min(r.bottom,b.bottom)-Math.max(r.top,b.top)>1)e.push('overlap '+label(a)+' '+label(all[j]))
  }
 }
 for(const s of ['#resume61','#start','#watch41','#manual61','#inspect61','#pick55','#reset','#keys span:nth-child(3)']){
  if(!visible(q(s)))e.push('hidden '+s)
 }
 for(const s of ['#title','#keys','#options60','#info','#eng','#difficulty','#modes44','.signal61','.counters61','#pick55','#resume61','#watch41 small','#action','#modes44 #watch41 strong']){
  const a=q(s)
  if(!visible(a))continue
  if(a.scrollWidth>a.clientWidth+2&&getComputedStyle(a).display!=='inline')e.push('overfull '+s+' +'+(a.scrollWidth-a.clientWidth))
 }
 const t=__sim().title61
 return {size:[innerWidth,innerHeight],pose:t.centre,manual:t.free,buffer:__sim().viewport61.buffer,issues:e}
}
try{
 for(const [w,h] of [[1280,720],[1920,1080],[2560,1080],[3440,1440],[1152,864],[1024,768],[960,540],[800,600],[720,480],[640,480],[1440,810]]){
  await viewport(w,h)
  const checks=await p.evaluate(probe)
  track.push(checks)
  console.log(checks.size,checks.buffer,checks.issues)
  if(checks.issues.length||[640,800,960,1280,1440,3440].includes(w))await shot('front-'+w)
 }
 await p.locator('#manual61').click()
 await p.keyboard.press('h')
 assert(await p.locator('#manualPanel61').isVisible())
 assert.equal((await state()).title61.free,false)
 await shot('controls')
 await p.keyboard.press('Escape')
 assert(!await p.locator('#manualPanel61').isVisible())
 await p.locator('#inspect61').click()
 await tick()
 const first=(await state()).title61
 assert(first.free&&first.mix>.995&&Math.abs(first.centre-.5)<.001)
 await shot('orbit')
 assert(!await p.locator('#start').isVisible())
 await p.mouse.move(650,360)
 await p.mouse.down()
 await p.mouse.move(915,294,{steps:10})
 await p.mouse.up()
 await p.mouse.wheel(0,-286)
 await p.waitForTimeout(100)
 await tick()
 await shot('drag')
 const second=(await state()).title61
 assert(second.fov/first.fov<.92)
 assert(Math.max(...second.quaternion.map((n,i)=>Math.abs(n-first.quaternion[i])))>.17)
 await p.keyboard.press('0')
 await tick()
 const reset=(await state()).title61
 assert(Math.abs(first.fov-reset.fov)<.15)
 await shot('zero')
 await p.keyboard.press('Escape')
 await tick()
 assert(!(await state()).title61.free)
 await p.keyboard.press('h')
 await tick()
 assert((await state()).title61.free)
 await p.locator('#back61').click()
 await tick()
 assert(!(await state()).title61.free)
 for(const [k,v] of Object.entries(storage))assert.equal(await p.evaluate(k=>localStorage.getItem(k),k),JSON.stringify(v))
 fs.writeFileSync(dir+'/title.json',JSON.stringify({track,first,second,reset},null,2))
 assert.deepEqual(track.filter(r=>r.issues.length),[])
 console.log('PASS title, two saves, controls, orbit, drag, wheel, keyboard and reset',lang,track.length)
}finally{await run.dispose()}
