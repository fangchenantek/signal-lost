import {session,cuts,journal} from './session60.mjs'
import assert from 'node:assert/strict'
const flags=Object.fromEntries(process.argv.slice(2).map(s=>s.split('=')))
const {file='docs/index.html',lang='zh',w=1440,h=810,out='locks'}=flags
const ctx=await session({file,lang,out,width:+w,height:+h,storage:{[journal]:{version:1,cabin:{...cuts.c78,rescue36:1},deck:cuts.d17}}})
const {frame,state,shot,click,dir,p,dispose,key,select}=ctx
const cabin=async()=> (await state()).cabin
const snap=async(name,dt=1)=>{await frame(dt);if(!flags.noshot)await shot(name)}
try {
 async function restore(n){
  await p.evaluate(([k,cp])=>localStorage.setItem(k,JSON.stringify(cp)),[journal,{version:1,cabin:{...cuts.c78,rescue36:n},deck:cuts.d17}])
  await p.reload({waitUntil:'commit'});await ctx.ready();await click('#start')
 }
 if(!flags.after){
  await click('#start')
  await snap('pins',97)
  assert.equal((await cabin()).rescue36,1)
  await key('KeyV')
  let i=0
  while((await cabin()).rescue36===1&&i++<72)await frame(76,false)
  assert.equal((await cabin()).rescue36,2)
  for(const [j,m] of [122,281,114,116,127,192,297].entries())await snap('inner'+j,m)
  await key('KeyW',3091)
  const c=await cabin()
  console.log('front',c.z,c.yaw,c.pitch)
  await snap('passengers')
  if(c.z> -11.36)await key('KeyW',712)
  await key('KeyE')
  assert.equal((await cabin()).rescue36,3)
  await snap('guard',500)
  await snap('rear0',4494)
  await snap('rear1',440)
  await snap('rear2',445)
  await snap('rear3',1721)
 }
 if(!flags.before){
  await restore(5)
  await snap('back',330)
  await key('KeyW',5521)
  await snap('connector')
  await key('KeyE')
  await snap('entry',122)
  await snap('seal',1060)
  await snap('sealed',1160)
  console.log('transfer', (await cabin()).rescue36)
  await restore(8)
  await snap('return',780)
  await key('KeyW',674)
  await snap('front')
  await key('KeyE')
  for(let i=0;i<14;i++)await snap('verify'+i,425)
  const c=await cabin()
  console.log(c.rescue36,c.exterior?.cut,c.u);assert(c.rescue36===9&&c.access.safe)
 }
}finally{await dispose()}
