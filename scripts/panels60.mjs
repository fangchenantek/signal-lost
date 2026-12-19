import {session,cuts,journal} from './session60.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const args=process.argv.slice(2),opt=k=>args.find(a=>a.startsWith(k+'='))?.slice(k.length+1)
const lang=opt('lang')||'zh',out=opt('out')||'panels-'+lang,blocked=args.includes('blocked')
const storage=blocked?{}:{[journal]:{version:1,deck:cuts.d6,cabin:cuts.c16}}
function denyStorage(){
 for(const op of ['getItem','setItem','removeItem']){
  const f=Storage.prototype[op]
  Storage.prototype[op]=function(k,...args){
   if(k==='testinit')return f.call(this,k,...args)
   throw new DOMException('Browser storage is disabled in this test','SecurityError')
  }
 }
}
const {p,click,key,frame,state,shot,select,dispose,dir}=await session({lang,out,storage,init:blocked?denyStorage:null,width:1366,height:768,file:opt('file')})
const screens=[[1366,768],[960,540],[1920,1080],[1024,768],[2560,1080],[800,600],[1536,864]]
const findings=[],dims=[]
const check=async (label,selector,save=false,need='')=>{
 await frame(120)
 const result=await p.evaluate(({selector,label,need})=>{
  const issues=[]
  const items=[...document.querySelectorAll(selector)].filter(a=>a.offsetWidth&&a.offsetHeight&&getComputedStyle(a).visibility!=='hidden')
  if(!items.length)issues.push('No controls')
  const ids=items.map(o=>o.id||o.className)
  for(const id of need.split(' '))if(id&&!ids.includes(id))issues.push('Missing '+id)
  const rects=items.map(o=>o.getBoundingClientRect())
  for(const [i,r] of rects.entries()){
   const k=items[i].id||items[i].textContent
   if(r.top<-.51||r.bottom>innerHeight+.51||r.left<-.51||r.right>innerWidth+.51)issues.push('Clipped '+k)
   if(!items[i].contains(document.elementFromPoint(r.x+r.width*.5,r.y+r.height*.5)))issues.push('Blocked '+k)
   for(let j=0;j<i;j++){
    const a=rects[j]
    if(Math.min(a.right,r.right)-Math.max(a.x,r.x)>.55&&Math.min(a.bottom,r.bottom)-Math.max(a.y,r.y)>.55)issues.push('Overlap '+k+' '+(items[j].id||j))
   }
  }
  const field=document.querySelector('#keys')
  if(label.startsWith('title')&&field.offsetWidth&&field.scrollWidth>field.clientWidth+2)issues.push('Instructions row overflow '+(field.scrollWidth-field.clientWidth))
  return {label,w:innerWidth,h:innerHeight,ids,issues}
 },{label,selector,need})
 dims.push(result)
 if(save||result.issues.length)await shot(label)
 if(result.issues.length){console.log(result);findings.push(result)}
}
const controls='#menu header button,#start,#watch41,#options60 button,#difficulty button'
try{
 if(!blocked){
  for(const [w,h] of screens){
   await p.setViewportSize({width:w,height:h});await p.waitForTimeout(130)
   await check('title-'+w,controls,[960,1366,1920,800].includes(w),'start watch41 pick55 reset records60')
   if([960,1366,800].includes(w)){
    await click('#pick55')
    await check('select-'+w,'#dismiss55,#play55,#watch55',w===960,'dismiss55 play55 watch55')
    await p.keyboard.press('Escape')
    await click('#quality')
    await check('settings-'+w,'.g58close,.g58foot button',w===960)
    await p.keyboard.press('Escape')
   }
  }
  await click('#start');await frame(180)
  assert.equal((await state()).mode,'play')
  await key('Escape')
  for(const [w,h] of screens){
   await p.setViewportSize({width:w,height:h});await p.waitForTimeout(120)
   await check('pause-'+w,controls,[960,1366,800].includes(w),'start pick55 restore home60 reset records60')
  }
  console.log('Tested',dims.length,'panels,',findings.length,'with issues')
  fs.writeFileSync(dir+'/buttons.json',JSON.stringify(dims,null,1))
  assert.deepEqual(findings.map(f=>f.label+': '+f.issues.join(',')),[])
 }else{
  assert(await p.locator('#storage60').isVisible())
  await shot('no-disk')
  await click('#start');await frame(300);await key('Space');await frame(480)
  await key('KeyW',988);assert.equal((await state()).near,'awake')
  await key('KeyE');await frame(1500,false);await key('Space');await frame(820)
  assert((await state()).q.awake)
  assert(await p.evaluate(()=>!dispatchEvent(new Event('beforeunload',{cancelable:true}))))
  await key('Escape');await click('#records60')
  const download=p.waitForEvent('download',{timeout:10000});await p.locator('#desk60 [data-export]').click()
  const f=await download;await f.saveAs(dir+'/memory.json')
  assert(JSON.parse(fs.readFileSync(dir+'/memory.json')).deck.q.awake)
  await p.keyboard.press('Escape')
  const dialogs=[];p.on('dialog',d=>{dialogs.push(d.type());return d.accept()})
  await select('d3');await frame(100)
  assert.equal((await state()).selected,'card')
  assert.equal(await p.evaluate(()=>location.hash),'')
  console.log('PASS · memory-only game, beforeunload warning, export and selection fallback',dialogs)
 }
}finally{await dispose()}
