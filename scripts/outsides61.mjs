import {session,cuts,journal} from './session60.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const flags=Object.fromEntries(process.argv.slice(2).map(s=>s.split('=')))
const {act='r9',file='docs/index.html',lang='zh',w=1440,h=810,out=act}=flags
const store={version:1,cabin:{...cuts.c78,rescue36:act==='r9'?9:10,...(act==='r9'?{}:{final60:'sterile'})},deck:cuts.d17}
const ctx=await session({file,lang,out,width:+w,height:+h,storage:{[journal]:store}})
const {frame,state,shot,click,dir,p,dispose}=ctx
try{
 await click('#start');await frame(87);if(act==='ash')await frame(15600,false)
 const q=[],samples=flags.only?.split(',').map(Number)||[.24,1.42,1.82,2.72,3.2,3.65,4.11,5.24,6.61,7.11,8.54,9.2,10.35,11.48,12.23,13.61,13.92,14.44,14.7,14.89,14.99,15.32,15.47,15.56,15.69,15.8,15.93,16.18,16.47,16.97,17.5,18.14,19.64,21.3,23.47,24.2]
 for(const t of samples){
  const g=(await state()).cabin
  await frame(Math.max(0,t-g.u)*1000)
  const c=(await state()).cabin,E=c.exterior
  if(!E?.cut)console.error('actual',c.act,c.rescue36,c.u)
  assert(E?.cut&&Math.abs(E.time-t)<.09)
  if(!flags.noimage)await shot(act+'-'+String(Math.round(100*t)).padStart(4,'0'))
  const info=await p.evaluate(()=>({text:document.querySelector('.scope37')?.innerText,invalid:document.body.innerText.match(/undefined|NaN|\[object Object\]/)?.[0]}))
  assert(!info.invalid)
  q.push({...E,...info})
 }
 assert(q.every(e=>e.locked&&e.forward.every((v,i)=>v===q[0].forward[i])))
 fs.writeFileSync(dir+'/blocking.json',JSON.stringify(q,null,1))
 const impact=q.find(e=>e.breach)
 if(impact){
  const {local,axis,origin,contact}=impact
  console.log('IMPACT',local,axis)
  assert(Math.hypot(axis[1],axis[2])>.12)
  if(act==='r9')assert(Math.abs(local[0])<4.7&&Math.hypot(local[1],local[2])>2.64)
  assert(Math.hypot(...contact.map((v,i)=>v-origin[i]-axis[i]*impact.muzzleToTarget))<.005)
 }
 if(!flags.only){await frame(555);const g=(await state()).cabin;assert(act==='r9'?g.rescue36===10:g.act==='verify')}
 console.log('PASS',act,q.length,lang,w,h)
}finally{await dispose()}
