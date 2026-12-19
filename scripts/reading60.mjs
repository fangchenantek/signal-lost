// The typewriter and its optional translation must be allowed to finish,
// remain readable indefinitely and hand back the controls without jumping.
import {session,cuts,journal} from './session60.mjs'
import fs from 'node:fs'
import {build} from 'esbuild'
import assert from 'node:assert/strict'
const get=k=>process.argv.slice(2).find(s=>s.startsWith(k+'='))?.slice(k.length+1)
const lang=get('lang')||'zh'
const b=await build({entryPoints:['src/verse.ts'],bundle:true,write:false,format:'esm'})
const {verse,poemTime}=await import('data:text/javascript;base64,'+Buffer.from(b.outputFiles[0].contents).toString('base64'))
const ctx=await session({file:get('file'),out:get('out')||'reading',lang,width:lang==='zh'?1440:1024,height:lang==='zh'?810:768,storage:{[journal]:{version:1,cabin:cuts.c10,deck:cuts.d17}}})
const {p,dir,dispose,key,click,frame,shot,state}=ctx
try{
 await click('#start');await frame(940)
 // c10 is the end of the amplifier scene. Walk over to the desk first.
 await p.evaluate(()=>{
  const face=(x,z)=>{
   const s=__sim().cabin,delta=s.yaw-Math.atan2(s.x-x,s.z-z)
   window.dispatchEvent(new MouseEvent('mousemove',{buttons:2,movementX:Math.round(Math.atan2(Math.sin(delta),Math.cos(delta))/.0021),movementY:Math.round((s.pitch+.06)/.0021),bubbles:true}))
  }
  for(let i=0;i<40;i++){
   const s=__sim().cabin
   if(Math.hypot(s.x-.1,s.z+1.34)<.14)break
   face(.1,-1.34);__key('KeyW');advanceTime(65,false);__key('KeyW',false)
  }
  face(-.09,-3.01)
 })
 await frame(90)
 const near=(await state()).cabin
 console.log('At desk',near.near,near.act)
 assert.equal(near.near,'poem')
 await key('KeyE')
 await frame(130)
 const q=(await state()).cabin
 assert.equal(q.act,'poem')
 await frame((poemTime-1.83-q.u)*1000)
 await key('KeyQ');await frame(1200)
 assert.equal((await state()).cabin.act,'verse60')
 await shot('page')
 const versePage=await p.evaluate(()=>{
  const article=document.querySelector('#verse60')
  const rows=[...article.querySelectorAll('p')]
  const box=article.firstElementChild.getBoundingClientRect()
  return {heading:article.querySelector('h2').innerText,rows:rows.map(el=>el.innerText),inView:box.left>=0&&box.right<=innerWidth&&box.top>=0&&box.bottom<=innerHeight,opacity:article.style.opacity}
 })
 fs.writeFileSync(dir+'/verse.json',JSON.stringify(versePage,null,1))
 assert(versePage.inView&&Number(versePage.opacity)>.97)
 assert.equal(versePage.rows.length,4)
 if(lang==='zh')assert.deepEqual(versePage.rows,verse.map(pair=>pair[1]))
 else assert(!/[\u4e00-\u9fa5]/.test(versePage.rows.join('')))
 await frame(61000,false)
 assert.equal((await state()).cabin.act,'verse60')
 await key('KeyE');await frame(870)
 const after=await state()
 assert(!after.cabin.act&&after.cabin.poem)
 await key('KeyQ');await frame(1150)
 assert.equal((await state()).cabin.act,'verse60')
 await key('Escape');await frame(230)
 assert.equal((await state()).mode,'pause')
 await click('#start');await frame(420)
 assert.equal((await state()).cabin.act,'verse60')
 await key('Space');await frame(700)
 assert(!(await state()).cabin.act)
 assert.equal((await state()).jump.jumps,0)
 assert(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)).cabin.poem,journal))
 console.log('PASS ·',lang,'four lines, reading past a minute, reopen, pause, resume, exit and checkpoint')
}finally{await dispose()}
