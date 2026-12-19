// Exercise campaign controls from inside an actual offline build. The tests
// use the deck itinerary as stage directions. Input still goes through the
// game's mouse and keyboard handlers, including station proximity checks.
import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {build} from 'esbuild'
import {manualControls60} from './pilotHands60.mjs'
import {session,cuts,journal} from './session60.mjs'
export async function runCabin(link=null){
const flags=process.argv.slice(2),opt=k=>flags.find(a=>a.startsWith(k+'='))?.slice(k.length+1)
const lang=opt('lang')||'zh',entry=opt('entry')||'c1'
const bundle=await build({entryPoints:['src/route41.ts'],format:'esm',bundle:true,write:false})
const {walk41:path}=await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].contents).toString('base64'))
const course=(await build({entryPoints:['src/course35.ts'],format:'iife',globalName:'crew60',bundle:true,write:false})).outputFiles[0].text
const difficulty=+(opt('mode')??1)
const wp=link?0:opt('waypoint')??cuts[entry]?.waypoint??0
const c=entry.startsWith('r')?{...cuts.c78,rescue36:+entry.slice(1)}:entry.startsWith('x-')?{...cuts.c78,rescue36:10,final60:entry.slice(2)}:{...cuts[entry]}
const storage=entry==='first'?{}:{[journal]:{version:1,deck:cuts.d17,cabin:{...c,difficulty:Math.max(0,difficulty),density:Math.max(0,difficulty),invulnerable:difficulty<0}}}
const {p,state,frame,shot,click,select,key,ready,dir,dispose}=link||await session({storage,lang,out:opt('out')||'path',width:+opt('w')||1280,height:+opt('h')||720,file:opt('file')})
const lines=[]
let step=+wp,lastShot=0
const inputs=()=>{
 window.face60=(x,z,pitch=-.06)=>{
  const q=__sim().cabin
  const yaw=Math.atan2(q.x-x,q.z-z),a=Math.atan2(Math.sin(q.yaw-yaw),Math.cos(q.yaw-yaw))
  window.dispatchEvent(new MouseEvent('mousemove',{buttons:2,bubbles:true,movementX:Math.round(a/.0021),movementY:Math.round((q.pitch-pitch)/.0021)}))
 }
 window.fire60=on=>document.querySelector('canvas').dispatchEvent(new MouseEvent(on?'mousedown':'mouseup',{button:0,buttons:on?1:0,bubbles:true}))
 window.step60=(x,z)=>{
  const q=__sim().cabin
  const d=Math.hypot(q.x-x,q.z-z)
  if(d<.075)return true
  face60(x,z)
  const v=q.depth?2.84:q.rescue36?2.71:2.53
  __key('KeyW');advanceTime(Math.min(215,d/v*1000),false);__key('KeyW',false)
  return false
 }
 window.aim60=(q,enemy)=>{
  const [x,y,z,,kind]=enemy
  face60(x,z,Math.atan2(y+(kind==='ram'?1.045:.64)-9.59-__sim().jump.height,Math.hypot(q.x-x,q.z-z)))
 }
 window.fight60=()=>{
  let fired=false
  for(let i=0;i<21;i++){
   const s=__sim(),q=s.cabin,a=q?.combat
   if(!a||a.dead||s.mode!=='play'||q.depth&&q.act!=='raid'||q.rescue36&&q.rescue36!==4)break
   const d=o=>Math.hypot(q.x-o[0],q.z-o[2])
   const e=a.targets.filter(e=>e[5]&&e[1]<9.3&&d(e)<(q.depth?28:q.clear33?12.5:17)&&(!q.clear33||crew60.clear(q.x,q.z,e[0],e[2]))).sort((x,y)=>d(x)-d(y))[0]
   if(e){
    aim60(q,e)
    if(!fired){fire60(true);fired=true}
   }else if(!q.depth&&!q.rescue36&&q.clear33){if(fired)fire60(false);return 'move'}
   else if(fired){fire60(false);fired=false}
   advanceTime(92,false)
  }
  if(fired)fire60(false)
  return 'wait'
 }
}
async function move(x,z){return p.evaluate(([x,z])=>step60(x,z),[x,z])}
async function sample(id){
 const s=await state(),c=s.cabin
 const saved=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)||'{}').cabin,journal)
 if(flags.includes('trace'))await p.evaluate(id=>__diag60.stamp.push([Math.round(performance.now()),id]),id)
 const row=[step,id,c?.x?.toFixed(1),c?.z?.toFixed(1),c?.act,c?.near,c?.rescue36,c?.depth,saved?.final60,saved?.rescue36,s.assist?.task]
 lines.push(row);console.log(step,id,c?.act||c?.near||'-',saved?.final60??saved?.rescue36??'')
 fs.writeFileSync(dir+'/campaign.json',JSON.stringify(lines,null,1))
 if(id==='start'||id==='failed'||(!flags.includes('fast')&&/^(locker|poem|jog|repair|label|radio34|bus34|fly34|micro|combat|echo|verify|valve|home35|rescue(1|4|6|10)|credits)$/.test(id))){
  await frame(8);await shot(String(++lastShot).padStart(2,'0')+'-'+id)
  if(id==='rescue4'){
   const monitor=await p.evaluate(()=>{
    const a=document.querySelector('#evacCam60'),b=document.querySelector('#feed58')
    if(!a||a.hidden)return {active:false}
    const l=a.getBoundingClientRect(),r=b.getBoundingClientRect()
    const data=a.getContext('2d').getImageData(0,0,a.width,a.height).data
    let m=0,m2=0,n=0
    for(let i=1;i<data.length;i+=36){m+=data[i];m2+=data[i]*data[i];n++}
    return {active:true,overlap:!b.hidden&&l.left<r.right&&l.right>r.left&&l.top<r.bottom&&l.bottom>r.top,sd:Math.sqrt(m2/n-(m/n)**2)}
   })
   console.log('Rear camera',monitor)
   assert(monitor.active&&monitor.sd>8&&!monitor.overlap)
  }
 }
}
try{
 if(link){
  if(!(await state()).cabin)await key('Space')
  assert.equal((await state()).cabin.act,'home35')
 }else if(entry==='first')await select('home')
 else await click('#start')
 await p.addScriptTag({content:course});await p.evaluate(inputs);await frame(112)
 await sample('start')
 let stalls=0,last='',retries=0,lastStage=''
 const manual=flags.includes('manual')
 const guideChecks=[],guided=flags.includes('guided')
 const controls=new Set(),bearings=new Set(),takeovers=new Set()
 const swap=flags.includes('swap')
 if(manual)await p.evaluate(manualControls60)
 async function led(q){
  if(!q.guide60){await key('KeyV');await frame(20)}
  else await frame(4)
  const current=(await state()).cabin
  if(current.act||current.depth||current.rescue36)return
  const g=current.guide60
  if(!g||!g.visible)throw Error('Missing guide at '+current.near+' '+JSON.stringify([current.x,current.z]))
  const id=g.stage
  const station=path.find(a=>a[2]===id)
  const arrival=id==='pump'?[48.8,-11.1]:id==='defend'?[25.14,-8.71]:station
  if(lastStage!==id){
   step++;lastStage=id
   console.log('Guidance',step,id,g.distance.toFixed(2),g.corners.length)
   guideChecks.push({at:[current.x,current.z],goal:id,path:g.corners,distance:g.distance})
   fs.writeFileSync(dir+'/guidance.json',JSON.stringify(guideChecks,null,1))
   if(['log','lift','hoist','holo','tape','gate34','radio34','bus34','bulk35'].includes(id)&&!flags.includes('fast'))await shot(step+'-guide-'+id)
   const last=g.corners.at(-1)
   if(last&&!current.combat)assert(Math.hypot(last[0]-arrival[0],last[1]-arrival[1])<.51,'incomplete guidance to '+id+' · '+JSON.stringify(g))
  }
  if(!arrival)throw Error('missing station '+id)
  const d=Math.hypot(current.x-arrival[0],current.z-arrival[1])
  if(d>.31&&!current.sealed34&&!(await p.locator('#lead60').evaluate(el=>el.classList.contains('at60')))){
   const [x,z]=d<.6?arrival:g.waypoint
   if(flags.includes('look')&&!guideChecks.at(-1).shown&&g.distance>4){
    await p.evaluate(([x,z])=>face60(x,z,-.29),[x,z])
    await frame(55);await shot('trail-'+step+'-'+id);guideChecks.at(-1).shown=true
   }
   await move(x,z);return
  }
  if(current.combat)return
  if(['pump','defend'].includes(id))throw Error('uncrossed threshold '+id)
  const [,,,X,Z]=station
  await p.evaluate(([x,z])=>{face60(x,z);advanceTime(110,false)},[X,Z])
  await frame(8)
  if(!(await state()).cabin.guide60?.visible)throw Error('No device indicator '+id)
  await key(id==='beam'||id==='label'?'KeyQ':id==='plots33'?'KeyR':'KeyE')
  await frame(85,false)
  const next=(await state()).cabin
  if(!next.act&&!next.rescue36)throw Error('Cannot engage '+id+' while facing '+next.near)
 }
 const progress=new Set(),reloads=new Set()
 for(let loop=0;loop<4000;loop++){
  await ready()
  const s=await state(),q=s.cabin
  if(s.mode==='defeat'){if(++retries>5)throw Error('Too many defeats');await frame(5500,false);continue}
  if(s.mode!=='play')throw Error('Mode '+s.mode)
  if(!q)throw Error('Not on cabin deck')
  const id=q.rescue36?'rescue'+q.rescue36:q.act||(q.combat?'combat':'')
  const desc=[step,id,q.depth,q.duct].join('/')
  if(desc!==last){
   last=desc;stalls=0
   if(id){
    if(!q.combat&&!q.rescue36&&id!=='credits'&&id!=='lift'&&id!=='command'&&id!=='valve'){
     const lead={locker:32200,home35:9900,poem:15600,micro:2530,label:2480,jog:1840,radio34:3070,bus34:2800,fly34:2990}
     await frame(lead[id]||780,false)
    }
    await sample(id);progress.add(id)
    if((id==='branch'||id==='purge')&&q.depth==='X07'&&entry!=='first'){
     const saved=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)).cabin,journal)
     assert.equal(saved.final60,'branch55');assert.equal(saved.duct60,q.duct)
     if(flags.includes('interrupt')&&q.duct>0&&!reloads.has(q.duct)){
      reloads.add(q.duct)
      await p.reload({waitUntil:'commit',timeout:120000});await ready()
      assert((await p.locator('#tagline44').textContent()).includes(q.duct+' / 3'))
      await click('#start');await p.addScriptTag({content:course});await p.evaluate(inputs);if(manual)await p.evaluate(manualControls60);await frame(420)
      const after=(await state()).cabin
      assert.equal(after.duct,q.duct);assert.equal(after.act,id)
      await shot('back-at-'+q.duct);console.log('PASS resume after valve',q.duct)
      continue
     }
    }
   }
  }else if(++stalls>(manual&&id==='fly34'?155:75))throw Error('Stalled at '+desc)
  if(id==='credits'){
   assert.equal(await p.evaluate(()=>playback41.mode),'')
   if(entry!=='first')assert.equal((await p.evaluate(k=>JSON.parse(localStorage.getItem(k)).cabin,journal)).end36,true)
   if(guided&&link)assert.equal(bearings.size,9,'Full trip must include all three transfer legs, pump, lift, three ducts and discharge')
   if(swap&&link)assert.equal(takeovers.size,10,'Missing a V takeover')
   if(manual&&link)assert.equal(controls.size,10,'Missing one or more manual tasks')
   console.log('PASS · credits via keyboard and mouse',manual?Array.from(controls):'contextual assists',progress.size,'distinct actions',retries,'retries')
   break
  }
  if(guided&&(['branch','pump','return','purge'].includes(id)||[2,5,8].includes(q.rescue36))&&!bearings.has(desc)){
   const icon=p.locator('.bearing60:not([hidden])')
   bearings.add(desc)
   await frame(15);await key('KeyV');await frame(20)
   assert.equal(await icon.count(),1,'Bearing missing '+desc)
   const ok=await icon.evaluate(n=>{
    const b=n.querySelector('b').getBoundingClientRect()
    return b.left>0&&b.right<innerWidth&&b.top>0&&b.bottom<innerHeight&&b.width>4
   })
   assert(ok,'Direction out of frame '+desc)
   if(!flags.includes('fast'))await shot('bearing-'+id+'-'+(q.duct||0))
   await key('KeyH');await frame(28)
   assert.equal(await icon.locator('b').isVisible(),false)
   await key('KeyH');await frame(30)
   assert(await icon.locator('b').isVisible())
   console.log('PASS · bearing',desc)
  }
  if(swap&&s.assist&&!takeovers.has(s.assist.task)){
   const task=s.assist.task
   if(!s.assist.active)await key('KeyV')
   assert.equal((await state()).assist?.active,true,'Start assist '+task)
   await frame(55,false)
   await key('KeyV')
   assert.equal((await state()).assist?.active,false,'Reclaim '+task)
   await frame(74,false)
   const after=await state()
   assert.equal(after.assist?.task,task)
   assert.equal(after.assist.active,false)
   await key('KeyV')
   assert.equal((await state()).assist?.active,true,'Re-enable '+task)
   takeovers.add(task)
   console.log('PASS · yield, reclaim, return',task)
   fs.writeFileSync(dir+'/takeovers.json',JSON.stringify([...takeovers]))
   continue
  }
  if(manual&&s.assist){
   if(!controls.has(s.assist.task)){
    controls.add(s.assist.task);console.log('Hands ·',s.assist.task)
    fs.writeFileSync(dir+'/pilot.json',JSON.stringify([...controls],null,1))
   }
   await p.evaluate(()=>hands60())
   continue
  }
  if(q.depth){
   if(id==='raid'){
    const status=await p.evaluate(()=>fight60())
    if(stalls>30)throw Error('Raid stalled '+status)
   }else if(id==='sever'){
    if(!s.assist?.active)await key('KeyV')
    await frame(970,false)
   }else if(id==='echo'){
    if(swap){
     await frame(9440-q.u*1000)
     assert.equal((await state()).cabin.echo?.source,'crew')
     console.log('PASS · no input required at 09')
     await frame(10200,false)
     continue
    }
    await frame(5660)
    if(!flags.includes('fast'))await shot('echo-isolated')
    await key('KeyE')
    await frame(895)
    await shot('echo-matched')
    assert.equal((await state()).cabin.echo?.source,'pilot')
    await frame(12800,false)
   }else if(id==='valve'&&q.u<1&&!flags.includes('fast')){
    for(const [at,shotName] of [[3.68,'screen'],[3.86,'face'],[4.43,'half'],[5.3,'lock']]){
     const c=await state();await frame((at-c.cabin.u)*1000)
     if(q.duct===0||shotName==='lock'||q.duct===2&&shotName==='screen')await shot('shutter-'+q.duct+'-'+shotName)
    }
   }else if(id==='verify'&&q.u<2){
    await frame(6300)
    if(!flags.includes('fast'))await shot('ten')
   }else if(['branch','pump','return','purge'].includes(id)){
    const [x,z]=id==='branch'?[[4.73,-11.95],[-4.73,-7.86],[4.73,3.39]][q.duct]:[0,id==='pump'?-9:id==='return'?-23.4:4.08]
    if(await move(x,z)){
     if(id==='branch'&&manual){await key('KeyQ');await frame(1520,false);assert((await state()).cabin.trace>=1.28)}
     await key('KeyE');await frame(1470,false)
    }
   }else await frame(1050,false)
   continue
  }
  if(q.rescue36){
   const n=q.rescue36
   if(n===1||n===6){
    if(!s.assist?.active)await key('KeyV')
    await frame(680,false)
   }else if(n===4)await p.evaluate(()=>fight60())
   else if([2,5,8].includes(n)){
    if(n===8&&q.u>4){await frame(440,false);continue}
    if(await move(0,n===2?-12.72:n===5?1.13:5.12)){await key('KeyE');await frame(1400,false)}
   }else if(n===10)await key('KeyE')
   else await frame(1000,false)
   continue
  }
  if(q.combat){
   const how=await p.evaluate(()=>fight60())
   if(how!=='move')continue
  }
  if(q.act){
   if(s.assist){
    if(!s.assist.active){
     if(q.act==='radio34'){await frame(1000,false);await key('KeyD',2080)}
     if(q.act==='label'){await frame(2000,false);await key('KeyD');await key('KeyE')}
     if(q.act==='bus34'){await frame(1000,false);await key('KeyS');await key('KeyE')}
     await key('KeyV')
    }
    await frame(842,false)
   }else if(['tank','view35','cockpit35'].includes(id)){await key('KeyE');await frame(125,false)}
   else await frame(1210,false)
   continue
  }
  if(guided){await led(q);continue}
  if(step>=path.length){if(q.sealed34){await key('KeyE');await frame(120,false);continue}throw Error('Unexpected route end')}
  const [x,z,station,tx,tz]=path[step]
  if(!await move(x,z))continue
  if(station&&station!=='defend'){
   await p.evaluate(([x,z])=>{face60(x,z);advanceTime(100,false)},[tx,tz])
   const command=['gear','view35','plots33','scope33'].includes(station)?'KeyR':station==='label'||station==='beam'?'KeyQ':'KeyE'
   await key(command);await frame(70,false)
   const after=await state()
   if(!after.cabin?.act&&!after.cabin?.rescue36)throw Error('Could not engage '+station+' near '+after.cabin?.near)
  }
  step++
 }
 assert.equal((await state()).cabin.act,'credits')
}catch(e){
 const c=(await state()).cabin
 console.log('Context',step,JSON.stringify([c?.x,c?.z,c?.yaw,c?.act,c?.u,c?.near,c?.depth,c?.duct,c?.combat?.targets?.slice(0,3),c?.ops,c?.hooks]).slice(0,560))
 await sample('failed');throw e
}finally{if(!link)await dispose()}
}
if(import.meta.url===pathToFileURL(process.argv[1]).href)await runCabin()
