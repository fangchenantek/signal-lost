// Replay a real catwalk contact from the zero-jump campaign. The camera
// and feet stay still. A visible target within blade reach should take damage.
// "inspect" permits the uncorrected version for comparison.
import {session,journal,cuts} from './session60.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const args=process.argv.slice(2),opt=k=>args.find(a=>a.startsWith(k+'='))?.slice(k.length+1)
const locked=args.includes('locked')
const feet=locked?[56,4,28.13]:[58.71142775937181,4,39.74913522285358],enemy=locked?[56,25.35,true,4,12,13,false,'base']:[56.2223091913219,38.748283288654946,true,4,12,1,false,'base']
const yaw=Math.atan2(feet[0]-enemy[0],feet[2]-enemy[1])
const cp={...cuts.d12,q:{...cuts.d12.q,med:!locked},feet,yaw,pitch:-.166,invulnerable:true,difficulty:0,density:0,bugs:[enemy],kills:14,blade:true}
const storage={[journal]:{version:1,deck:cp,cabin:null}}
const {dir,p,frame,state,shot,click,key,dispose}=await session({file:opt('file'),storage,out:opt('out')||'corner',width:1366,height:768})
const rows=[]
try{
 await click('#start');await frame(55)
 const row=async label=>{
  const s=await state()
  const snapshot={label,pos:s.feet,blade:s.blade,hp:s.bugs[0]?.[1]??0,enemy:s.bugs[0]?.[0],kill:s.kills,visiblePath:s.threats?.[0]?.[5],chain:s.chain,swing:s.swing}
  rows.push(snapshot);console.log(label,snapshot.hp,snapshot.visiblePath,snapshot.chain,snapshot.swing)
  fs.writeFileSync(dir+'/contact.json',JSON.stringify(rows,null,1))
 }
 await row('before')
 await shot('approach')
 const hold=v=>p.evaluate(v=>document.querySelector('canvas').dispatchEvent(new MouseEvent(v?'mousedown':'mouseup',{button:0,buttons:v?1:0,bubbles:true})),v)
 await hold(true)
 for(let i=0;i<4;i++){await frame(i===0?481:i===3?740:540);await row('stroke-'+(i+1));if(!i)await shot('blade')}
 await hold(false)
 const dmg=rows[0].hp-rows.at(-1).hp
 if(!dmg){
  await key('Digit3');await frame(640)
  await hold(true);await frame(1220);await hold(false)
  await row('range')
 }
 assert(rows[0].blade)
 if(!args.includes('inspect')){
  if(locked)assert(rows.every(r=>r.hp===rows[0].hp),'A locked door must block both blade and shots')
  else assert(rows[1].hp<rows[0].hp,'Blade cannot reach the visible target on the first cut')
 }
 console.log('Damage',dmg)
}finally{await dispose()}
