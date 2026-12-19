// Drive the released game through keyboard and mouse events only. No film
// controller, coordinate injection, enemy removal or changes to saved state.
import {session,journal} from './session60.mjs'
import fs from 'node:fs'
import {observeLog60,auditLog60} from './ledger60.mjs'
import assert from 'node:assert/strict'
const arg=process.argv.slice(2),opt=k=>arg.find(a=>a.startsWith(k+'='))?.split('=')[1]
const name=opt('out')||'walk',mode=opt('mode')||'normal'
const ctx=await session({init:arg.includes('ledger')?observeLog60:undefined,out:name,lang:opt('lang'),width:+opt('w')||1366,height:+opt('h')||768,file:opt('file')})
const {p,ready,state,key,click,frame,shot,dispose,dir,select}=ctx
try{
 const d={immune:0,easy:1,normal:2,hard:3}[mode]
 await p.evaluate(i=>document.querySelectorAll('#difficulty > div button')[i].click(),d)
 if(opt('pick'))await select(opt('pick'))
 else {await click('#start');await frame(920);await key('Space')}
 await frame(90)
 await shot('start')
 const log=[]
 await p.evaluate(([medical,grounded])=>{
  const canvas=document.querySelector('canvas')
  let held=false,pressure=0,prevX,prevZ,goal='',retry=0,bossAge=0,dead=0,combatTime=0,last=0,report=[],moved=0,stuck=0,firstDodge=0,lastTry=0,close=0,rest=0,cp=''
  const fire=v=>{
   if(v===held)return
   held=v
   canvas.dispatchEvent(new MouseEvent(v?'mousedown':'mouseup',{button:0,buttons:v?1:0,bubbles:true}))
  }
  const dt=ms=>{advanceTime(ms,false);return ms}
  const press=__press
  const face=(s,x,y,z)=>{
   const a=Math.atan2(s.feet.x-x,s.feet.z-z),dy=y-s.feet.y-1.62-s.jump.height
   const b=Math.atan2(dy,Math.max(.06,Math.hypot(s.feet.x-x,s.feet.z-z)))
   const dx=Math.atan2(Math.sin(s.yaw-a),Math.cos(s.yaw-a))
   window.dispatchEvent(new MouseEvent('mousemove',{movementX:Math.round(dx/.0021),movementY:Math.round((s.pitch-b)/.0021),buttons:2,bubbles:true}))
  }
  function remember(s,action){
   report.push({action,sec:Math.round(s.time||0),goal:s.selected,health:s.hp,kills:s.kills,jump:s.jump?.jumps,evaded:s.jump?.evaded,chapter:s.cinematic,pos:s.feet,cp:s.checkpoint})
  }
  window.deckInputs=()=>{
   let start=performance.now()
   for(let i=0;i<65;i++){
    if(window.loading||performance.now()-start>1800)break
    const a=__sim()
    if(a.cabin||a.stage===5){fire(false);return {done:true,report}}
    if(a.mode==='pause'||a.mode==='dead'){fire(false);remember(a,'retry');if(++dead>5)throw Error('Repeated defeat');document.querySelector('#start').click();dt(350);continue}
    if(a.mode==='defeat'){fire(false);dt(750);continue}
    if(a.opening>=0){press('Space');continue}
    if(a.cinematic){
     fire(false);if(a.filmTime<.5)remember(a,'action')
     dt(760);if(__sim().cinematic===a.cinematic)press('Space')
     if(a.cinematic==='awake')dt(870)
     continue
    }
    if(a.sync>0){fire(false);dt(450);continue}
    const p=a.feet,k=a.selected
    if(medical&&(k==='hoist'&&!a.q.med||k==='west'&&!a.q.east)){
     press('KeyT')
     if(__sim().selected===k)throw Error('Cannot switch away from '+k)
     continue
    }
    if(cp!==a.checkpoint){cp=a.checkpoint;remember(a,'save')}
    if(k!==goal){remember(a,'route');goal=k;pressure=retry=stuck=0}
    const fighting=k==='cold'&&!a.q.slain&&a.zone===4
    if(fighting){
     if(bossAge>160)throw Error('Core protection still up')
     const h=a.boss.guards[0]||{x:56,y:4.45,z:12}
     press('Digit1')
     face(a,h.x,h.y,h.z)
     const shoot=a.boss.open||!!a.boss.guards.length
     if(!shoot&&a.ammo<17&&!a.reload)press('KeyR')
     fire(!!shoot)
     if(a.danger){__key('KeyD');dt(120);__key('KeyD',false)}
     else dt(145)
     bossAge+=.145
     if(bossAge<.17)return {shot:'queen',report}
     continue
    }
    const enemies=a.bugs.map(([v,h],i)=>({v,h,d:Math.hypot(v.x-p.x,v.z-p.z),m:a.threats[i],kind:a.kinds[i]})).filter(b=>b.m[0]&&(b.m[5]||stuck>=3&&b.d<3.2)&&!b.m[3]&&Math.abs(b.v.y-p.y)<1.14&&b.d<(k==='cold'?25:10)).sort((a,b)=>a.d-b.d)
    const e=enemies[0]
    if(e&&(e.d<2.95||pressure<(a.difficulty===2?18:8))){
     const wind=e.m[1],small=e.m[2]<1.04&&e.kind!=='carrier',blade=e.d<(a.blade?3.47:3.03),gun=blade?2:a.difficulty===2?1:e.d>(a.solid?4.6:5.2)?3:1
     const air=!grounded&&e.m[5]&&blade&&(small&&wind>.21&&wind<.5||a.difficulty===2&&a.jump.evaded>0)&&a.jump.height===0&&!a.jump.airborne
     if(air)press('Space')
     // A corner of the catwalk may interrupt the WALKABLE line while
     // the enemy is in full view. A ranged attack still uses the game's wall ray.
     const weapon=e.m[5]?gun:3
     if(!e.m[5]&&stuck===3){remember(a,'corner');stuck++}
     if((a.blade?2:a.solid?3:1)!==weapon){fire(false);press('Digit'+weapon)}
     face(a,e.v.x,e.v.y+e.m[2]*.78,e.v.z)
     const demo=!grounded&&e.m[5]&&small&&e.d<2.98&&!a.jump.evaded&&a.hp>48&&a.time-lastTry>2.45
     if(demo&&air)lastTry=a.time
     fire(!demo)
     combatTime+=.1;pressure+=.1
     const back=a.difficulty===2&&!demo&&e.d<(small?2.16:2.98)&&e.m[1]>.075
     const lateral=a.difficulty===2&&e.d>3&&enemies.some(b=>b.kind==='bile')
     if(lateral)__key('KeyA')
     if(back)__key('KeyS')
     dt(100)
     if(back)__key('KeyS',false)
     if(lateral)__key('KeyA',false)
     if(!firstDodge&&__sim().jump.evaded){firstDodge=1;return {shot:'evaded',report}}
     if(!close&&e.d<3.2){close=1;return {shot:'duel',report}}
     if(combatTime>440)throw Error('Unable to clear encounter')
     continue
    }
    fire(false)
    if(a.difficulty===2&&a.hp<82&&!e&&!a.active&&!a.danger&&rest<100){
     if(!rest)remember(a,'cover')
     rest+=.55;dt(550);continue
    }
    if(a.near===k&&(k!=='cold'||!a.bugs.some((b,i)=>a.threats[i][4]===4))){
     if(k==='sample'&&!a.scan)press('KeyQ')
     press('KeyE');dt(53)
     if(++retry>10)throw Error('Cannot activate '+k)
     if(retry===1)return {shot:'device-'+k,report}
     continue
    }
    if(k==='cold'&&a.near===k){
      const v=a.bugs[a.threats.findIndex(e=>e[4]===4)]?.[0]
      if(v){face(a,v.x,v.y+.86,v.z);__key('KeyW');dt(195);__key('KeyW',false);pressure=0;continue}
    }
    const route=a.routes[k]
    if(!route?.length)throw Error('No route to '+k)
    const [x,z,y]=route.find(([x,z])=>Math.hypot(x-p.x,z-p.z)>.28)||route.at(-1)
    const d=Math.hypot(x-p.x,z-p.z)
    if(prevX!==undefined&&Math.hypot(p.x-prevX,p.z-prevZ)<.011){if(++stuck>20)throw Error('Blocked at '+[p.x,p.z,k])}else stuck=0
    prevX=p.x;prevZ=p.z
    face(a,x,p.y+1.57,z)
    __key('KeyW');__key('ShiftLeft')
    const jumping=!grounded&&p.y>.01&&p.y<3.95&&a.time-last>2
    if(jumping){press('Space');last=a.time}
    moved+=dt(Math.max(30,Math.min(202,1000*d/5.4)))
    __key('KeyW',false);__key('ShiftLeft',false)
    if(pressure>8)pressure=0
    if(jumping&&a.jump.jumps<7)return {shot:'ramp-'+Math.floor(a.time),report}
   }
   return {report}
  }
 },[arg.includes('medical'),arg.includes('grounded')])
 for(let i=0;i<280;i++){
  await ready()
  const r=await p.evaluate(()=>deckInputs())
  if(r.done)await ready()
  for(const s of r.report.slice(log.length)){log.push(s);console.log(s.action,s.goal,s.health,s.kills,s.evaded)}
  fs.writeFileSync(dir+'/route.json',JSON.stringify(log,null,1))
  if(r.shot||r.done){await frame(1);await shot(r.shot||'released')}
  if(r.done)break
 }
 const a=await state()
 assert(a.stage===5||a.cabin)
 if(arg.includes('grounded'))assert(a.jump.jumps===0&&log.every(s=>!s.jump),'Ground-only main deck')
 assert.equal(await p.evaluate(()=>playback41.mode),'')
 if(!opt('pick')){
  assert(a.q?.rescue||a.cabin)
  assert(await p.evaluate(k=>!!localStorage.getItem(k),journal))
 }
 console.log('PASS',mode,a.kills,a.bladeKills,a.jump,'time',a.time)
 if(arg.includes('linked')){
  const {runCabin}=await import('./cabin60.mjs')
  await runCabin(ctx)
  await frame(49000);await shot('reel')
  await frame(70400);await shot('office')
  await frame(37500);await shot('back')
  assert((await state()).cabin.harbor.done)
  if(arg.includes('grounded')){
   const jumps=(await state()).jump.jumps
   assert.equal(jumps,0,'No platforming required anywhere in the campaign')
   console.log('PASS · grounded journey, no walking-mode jump required')
  }
  const data=await p.evaluate(k=>[JSON.parse(localStorage[k]).cabin.end36,window.__loadTimes60,playback41.mode],journal)
  assert.equal(data[0],true);assert.equal(data[2],'')
  if(arg.includes('ledger'))await auditLog60(p,dir)
  console.log('PASS · full campaign',data)
 }
}catch(e){
 const a=await state();console.log(JSON.stringify([a.mode,a.time,a.q,a.feet,a.yaw,a.zone,a.routes,a.bugs?.slice(0,3),a.boss,a.hp,a.kills,a.jump]).slice(0,970))
 await frame(8);await shot('failed');throw e
}finally{await dispose()}

