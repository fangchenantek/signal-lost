// Menu journeys use the real catalog and reload path. Check the initial pose,
// first rendered frame, save protection and return to the menu at each entry.
// Test a subset with "from=1 to=15" or "only=echo,branch55,post55".
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {session,journal,cuts} from './session60.mjs'
const flags=process.argv.slice(2),opt=k=>flags.find(a=>a.startsWith(k+'='))?.split('=')[1]
const lang=opt('lang')||'zh',watch=flags.includes('film')
const stored={[journal]:{version:1,deck:cuts.d6,cabin:cuts.c1},'e9-director32-main':cuts.d3,'e9-director32-cabin':cuts.c16}
const ctx=await session({lang,out:opt('out')||'scenes',file:opt('file'),channel:opt('browser')||'chrome',storage:stored,width:1280,height:720})
const {p,state,key,select,frame,ready,dir,dispose}=ctx
const labels=JSON.parse(fs.readFileSync('src/messages52.json'))
const ids=Object.keys(labels).filter(k=>k.startsWith('sc_')).slice(6).map(k=>k.slice(3)).filter(k=>!k.startsWith('sec'))
assert.equal(ids.length,69)
const all=[]
const only=opt('only')?.split(',')
const chosen=ids.filter((id,n)=>only?only.includes(id):n+1>=Number(opt('from')||1)&&n+1<=Number(opt('to')||ids.length))
const protectedSave=()=>p.evaluate(st=>Object.entries(st).every(([k,v])=>localStorage.getItem(k)===JSON.stringify(v)),stored)
const depth={echo:'echo',lift55:'lift',sever55:'sever',seal55:'seal',counter:'raid',branch55:'branch',sterile:'sterile',eject:'eject',check55:'verify'}
try{
 assert(chosen.length>0)
 const visible=await p.evaluate(()=>{
  const ids=[]
  document.getElementById('pick55').click()
  for(const tab of document.querySelectorAll('#scenes55 nav button')){
   tab.click();ids.push(...Array.from(document.querySelectorAll('#grid55 [data-id]'),k=>k.dataset.id))
  }
  document.querySelector('#dismiss55').click()
  return ids
 })
 assert.deepEqual(visible,ids)
 for(const id of chosen){
  const i=ids.indexOf(id)+1
  console.log('Entering',i,id)
  if(all.length){
   if(watch)await p.evaluate(()=>{if(!playback41.paused)document.getElementById('hold41').click()})
   else await key('Escape')
  }
  await select(id,watch);await frame(170)
  const s=await state(),c=s.cabin
  assert.equal(s.mode,'play',id)
  assert.equal(await protectedSave(),true,'Changed checkpoint '+id)
  assert.equal(await p.evaluate(()=>!!playback41.mode),watch)
  assert.equal(await p.locator('#loading32').isVisible(),false)
  const body=await p.evaluate(()=>document.body.innerText)
  assert(!/NaN|\bundefined\b/.test(body),'Invalid display at '+id+' '+body.slice(0,320))
  assert.equal(await p.evaluate(()=>!!document.querySelector('canvas').getContext('webgl2').isContextLost()),false)
  if(/^d\d+$/.test(id))assert(s.feet&&s.zone>=0&&s.hp>0,'Deck position at '+id)
  if(/^c\d+$/.test(id)&&id!=='c63')assert(c&&Number.isFinite(c.x)&&Number.isFinite(c.z),'Station at '+id)
  if(id==='pump')assert.equal(c.depth,'D02')
  if(/^r\d+$/.test(id))assert.equal(c.rescue36,Number(id.slice(1)),id)
  if(id in depth){assert.equal(c.depth,'X07');assert.equal(c.act,depth[id],id)}
  if(['end55','post55'].includes(id))assert.equal(c.act,'credits',id)
  if(['intro','dock55','awake55','jia55'].includes(id))assert(s.opening>=0,id)
  const entry={i,id,label:labels['sc_'+id][+(lang==='en')],lang,watch,area:c?.depth??c?.rescue36??s.zone??c?.h,opening:s.opening,action:c?.act||s.cinematic||s.selected||'',saved:true}
  if(id==='echo'){
   await frame(9400)
   const value=(await state()).cabin.echo
   assert.equal(value?.source,watch?'film':'crew')
   entry.comparison=value.source
  }
  if(id==='r11'){await frame(14200);assert.equal((await state()).cabin.rescue36,6)}
  if(id==='branch55'){
   await frame(110)
   if(!watch){await key('KeyV');await frame(120);assert(await p.locator('.bearing60:not([hidden]) b').isVisible())}
  }
  assert(await protectedSave())
  all.push(entry)
  fs.writeFileSync(dir+'/scenes.json',JSON.stringify(all,null,1))
  console.log('PASS',i,id,entry.action)
 }
 assert.equal(all.length,chosen.length)
 console.log('PASS ·',all.length,'scene entries',lang,watch?'cinema':'campaign')
}finally{await dispose()}
