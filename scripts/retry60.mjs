// No combat cheats. Enter using normal checkpoints and let incoming attacks land.
import {session,journal,cuts} from './session60.mjs'
import assert from 'node:assert/strict'
const args=process.argv.slice(2),opt=k=>args.find(a=>a.startsWith(k+'='))?.slice(k.length+1)
const lang=opt('lang')||'zh'
const initial={...cuts.d3,difficulty:2,density:2,hp:92,ammo:18}
const {p,key,state,frame,shot,click,ready,dispose}=await session({lang,out:opt('out')||'retry-'+lang,storage:{[journal]:{version:1,deck:initial}},file:opt('file'),width:1280,height:720})
const start=async cp=>{
 if(cp){
  await p.evaluate(([k,deck,cabin])=>localStorage.setItem(k,JSON.stringify({version:1,deck,cabin})),[journal,initial,{...cuts.c78,difficulty:2,density:2,...cp}])
  await p.reload({waitUntil:'commit'});await ready()
 }
 await click('#start');await frame(70)
}
const slot=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),journal)
const pass=name=>console.log('PASS',name)
const death=async (place)=>{
 let q
 for(let s=0;s<112;s++){
  q=await state()
  if(q.mode==='defeat')break
  await frame(740,false)
 }
 assert(q.mode==='defeat',place+' should have fallen '+JSON.stringify(q).slice(0,690))
 await frame(1340);await shot('fallen-'+place)
 await key('Escape');await key('Space');await key('KeyE')
 assert.equal((await state()).mode,'defeat')
 await frame(5120);await shot('retry-'+place)
 return state()
}
try{
 await start()
 const original=await slot()
 await p.evaluate(()=>{__press('Escape');document.getElementById('start').click()})
 await p.waitForTimeout(240);assert.equal((await state()).mode,'play')
 pass('instant resume after surrendering pointer lock')
 await key('Space');await frame(180);const mid=await state()
 assert(mid.jump.airborne);assert(mid.jump.height>.47)
 await key('Escape');await frame(1200)
 assert.equal((await state()).mode,'pause');assert.equal((await state()).jump.height,mid.jump.height)
 await click('#start');await key('Space');await frame(494)
 assert(!(await state()).jump.airborne)
 assert.equal((await state()).jump.jumps,1)
 pass('pause freezes airborne movement, double jump blocked')
 await key('KeyD',1510)
 const dead=await death('deck')
 assert.equal(dead.mode,'dead');assert.equal(dead.checkpoint,'card')
 await click('#start');await frame(60)
 const reset=await state()
 assert.equal(reset.mode,'play');assert.equal(reset.hp,initial.hp);assert.equal(reset.ammo,18)
 assert.equal(reset.difficulty,2);assert.equal(reset.density,2);assert.equal(reset.jump.height,0)
 assert.deepEqual(await slot(),original)
 assert(Math.abs(reset.feet.x-initial.feet[0])<.02)
 pass('defeat restores exact deck, equipment and difficulty')
 if(!args.includes('short')){
  for(const cp of [{rescue36:3},{rescue36:6},{rescue36:10,final60:'counter'}]){
   const id=cp.final60||'pod'+cp.rescue36
   await start(cp);await frame(650)
   const active=await state()
   const before=await slot()
   await key('Escape');await frame(120);assert.equal((await state()).mode,'pause')
   await click('#start');await frame(42);await shot('resume-'+id)
   assert.equal((await state()).cabin.act,active.cabin.act)
   assert(await p.locator('#sub').isHidden(),'room captions must remain single on resume')
   const next=await death(id)
   assert.equal(next.mode,'play')
   const c=next.cabin
   if(cp.final60){
    assert.equal(c.act,'raid');assert.equal(c.wave,1);assert.equal(c.depth,'X07')
   }else{
    assert.equal(c.rescue36,cp.rescue36)
    if(cp.rescue36===6){assert.equal(c.hp,100);assert.deepEqual(c.chains,[7,7])}
   }
   assert.equal(next.jump.height,0)
   const after=await slot()
   assert.equal(before.cabin.final60,after.cabin.final60)
   assert.equal(before.cabin.rescue36,after.cabin.rescue36)
   assert.deepEqual(before.deck,after.deck)
   pass(id+' retries local encounter after death')
  }
 }
}finally{await dispose()}
