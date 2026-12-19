import assert from 'node:assert/strict'
import fs from 'node:fs'
import {session,journal,cuts} from './session60.mjs'
const arg=process.argv.slice(2),opt=k=>arg.find(i=>i.startsWith(k+'='))?.split('=')[1]
const lang=opt('lang')||'zh',film=arg.includes('film')
const storage={[journal]:{version:1,deck:cuts.d5??cuts.d6,cabin:cuts.c1}}
const {p,frame,key,state,select,dir,shot,dispose}=await session({lang,out:opt('out')||'print-'+lang,width:+opt('w')||1440,height:+opt('h')||810,storage,file:opt('file'),reducedMotion:arg.includes('still')?'reduce':'no-preference'})
try{
 await select('post55',film)
 await frame(60000)
 await shot('message')
 await frame(10060)
 const before=(await state()).cabin.harbor
 assert.equal(before.source,'pending')
 assert.equal(await p.locator('[data-light]').isVisible(),!film)
 await shot('waiting')
 if(!film)await p.keyboard.press('e')
 await frame(8890)
 const after=(await state()).cabin.harbor
 assert.equal(after.source,film?'auto':'pilot')
 assert(after.done);assert.equal(await p.evaluate(()=>playback41.done),film)
 await shot('home')
 const dl=p.waitForEvent('download',{timeout:16000})
 await p.keyboard.press('p')
 const file=await dl
 assert.equal(file.suggestedFilename(),lang==='zh'?'深空失联-归航.png':'Signal-Lost-Homebound.png')
 await file.saveAs(dir+'/card.png')
 const b=fs.readFileSync(dir+'/card.png')
 assert.equal(b.readUint32BE(16),1920);assert.equal(b.readUint32BE(20),1080);assert(b.length>200000)
 assert.equal(await p.evaluate(k=>localStorage[k],journal),JSON.stringify(storage[journal]))
 if(!film){
  await p.keyboard.press('r');await frame(420)
  assert.equal((await state()).cabin.harbor,null)
  assert.equal(await p.locator('[data-p]').isVisible(),false)
  await frame(77000);assert((await state()).cabin.harbor.done)
 }
 console.log('PASS',lang,after.source,film?'film':'campaign',b.length,'bytes / 1920x1080 / prior save intact')
}finally{await dispose()}
