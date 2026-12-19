import {session,cuts,journal} from './session60.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const flags=Object.fromEntries(process.argv.slice(2).map(s=>s.split('=')))
const {file='docs/index.html',lang='zh',w=1366,h=768,out='transfer',id='d3',t='3.141',level='1'}=flags
const KEY='e9-homebound-handoff-v1'
const saved={version:1,deck:{...cuts.d6,difficulty:1,density:2},cabin:cuts.c11}
const storage={[journal]:saved}
const a=await session({file,lang,width:+w,height:+h,out,storage})
const {p,state,shot,dir,select,click,key,ready,frame}=a
const read=async key=>p.evaluate(key=>localStorage.getItem(key),key)
const expectIntact=async()=>assert.equal(await read(journal),JSON.stringify(saved),'campaign changed')
const snap=async name=>{if(!flags.noimage)await shot(name)}
const rec={}
try{
 const buttons=p.locator('#difficulty>div button')
 assert.equal(await buttons.count(),4)
 assert.equal(await p.locator('#density').count(),0)
 for(const i of [-1,0,1,2,Number(level)]){
  await buttons.nth(i+1).click()
  const m=await state()
  assert.equal(m.level61,i)
  assert.equal(m.density,i<0?1:i)
 }
 await expectIntact()
 if(id==='watch')await click('#watch41');else await select(id,true)
 const run=async ms=>{for(let left=ms;left>0;left-=503)await frame(Math.min(left,503),false)}
 await run(1000*Number(t))
 await frame(1)
 const before=rec.before=await state()
 assert.equal(before.owner61,'watch')
 assert.equal(before.protection61,true)
 const stamp=await p.evaluate(()=>playback41.elapsed)
 const c=before.cabin
 console.log(id,stamp,c?.act||before.cinematic||before.selected,c?.rescue36,c?.combat?.total)
 await p.mouse.move(131,21)
 await snap('watch')
 await expectIntact()
 assert.equal(await read(KEY),null)
 if(flags.paused){
  await p.keyboard.press('Space')
  await frame(831)
  assert.equal(await p.evaluate(()=>playback41.paused),true)
  assert.deepEqual(await state(),before)
  await snap('paused')
 }
 if(flags.keyboard)await p.keyboard.press('y')
 else await p.locator('#take61').click()
 const live=rec.live=await state()
 assert.equal(live.owner61,'handoff');assert.equal(live.mode,'play')
 assert.equal(live.level61,+level);assert.equal(live.protection61,+level===-1)
 assert.equal(await p.evaluate(()=>!!playback41.mode||playback41.paused||document.body.classList.contains('watching')||!document.querySelector('#player41').hidden),false)
 for(const field of ['stage','feet','yaw','pitch','selected','ammo','hp','bugs','kills','time','q','opening','cinematic','filmTime','blade','swing','boss','sacs','cabin'])assert.deepEqual(live[field],before[field],'jump on transfer in '+field)
 await frame(53)
 await snap('live')
 await frame(184)
 assert.equal(await p.evaluate(()=>playback41.elapsed),stamp)
 const still=rec.still=await state()
 if(c?.combat?.active){
  assert.equal(still.cabin.combat.ammo,c.combat.ammo,'held fire on handoff')
  assert(Math.hypot(c.x-still.cabin.x,c.z-still.cabin.z)<.02,'lingering movement')
 }
 const loc=still.cabin||still.feet
 if(id==='r4'||id==='counter'||id==='r6'||id==='d3'||id==='d14'){
  await key('KeyD',230);await frame(25)
  const user=rec.user=await state(),there=user.cabin||user.feet
  if(Math.hypot(there.x-loc.x,there.z-loc.z)<.02){await key('KeyA',398);await frame(18)}
  const b=await state(),final=b.cabin||b.feet
  assert(Math.hypot(final.x-loc.x,final.z-loc.z)>.02,'player input blocked')
  if(b.cabin?.combat){
   const gun=b.cabin.combat.gun===1?2:1
   await key('Digit'+gun)
   assert.equal((await state()).cabin.combat.gun,gun)
  }
 }
 if(id==='r1'||id==='c76'){
  const m=await state()
  if(m.assist?.task&&!m.assist.active){
   await key('KeyV');await run(id==='r1'?6500:23900)
   const j=(await state()).cabin
   console.log('assisted',j.act,j.rescue36)
   assert(id==='r1'?j.rescue36===2:j.act!=='fly34')
  }
 }
 if(id==='watch'&&live.opening>=0){await key('Space');await frame(235);assert((await state()).opening<0)}
 await expectIntact()
 const side=JSON.parse(await read(KEY))
 if(id!=='watch')assert(side?.deck||side?.cabin,'missing secondary checkpoint')
 if(side){
  console.log('slot',side.deck?.name,side.cabin?.rescue36,side.cabin?.final60)
  if(id==='r4')assert.equal(side.cabin.rescue36,3)
  assert.equal((side.cabin||side.deck).difficulty,+level<0?1:+level)
 }
 await frame(22)
 await snap('manual')
 if(flags.resume){
  await p.keyboard.press('Escape')
  await frame(15)
  if((await state()).mode==='play')await key('Escape')
  assert.equal((await state()).mode,'pause')
  await snap('menu')
  await click('#records60')
  const withFile=p.waitForEvent('download',{timeout:12000})
  await p.locator('#desk60 [data-export]').click()
  const download=await withFile
  const cp=JSON.parse(fs.readFileSync(await download.path(),'utf8'))
  assert.deepEqual(cp.cabin,JSON.parse(await read(KEY)).cabin)
  assert.deepEqual(cp.deck,JSON.parse(await read(KEY)).deck)
  await p.locator('#desk60 [data-close]').click()
  await p.reload({waitUntil:'commit'});await ready();await frame(80)
  assert(await p.locator('#resume61').isVisible())
  await snap('both')
  await click('#resume61');await frame(96)
  const resumed=rec.resumed=await state()
  assert.equal(resumed.owner61,'handoff')
  assert.equal(resumed.level61,+level)
  await snap('resumed')
  await expectIntact()
 }
 console.log('PASS',id,level,lang,w,h)
}finally{fs.writeFileSync(dir+'/transfer.json',JSON.stringify(rec));await a.dispose()}
