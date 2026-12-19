// Long, serial rAF samples in the standalone game. No time manipulation,
// image capture, debug GPU queries in the hot loop, or other concurrent runs.
// Usage: node scripts/field60.mjs file=docs/index.html out=field
import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const options=Object.fromEntries(process.argv.slice(2).map(s=>s.split('=')))
const file=options.file||'docs/index.html',out='proof/'+(options.out||'field'),size=+(options.ms||30000)
const cases=(options.scenes||'d0,c56,c76,r4').split(',')
const w=+(options.w||1280),h=+(options.h||720)
fs.mkdirSync(out,{recursive:true})
const browser=await chromium.launch({channel:options.channel||'chrome',args:['--enable-gpu','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']})
const record={file,sha256:createHash('sha256').update(fs.readFileSync(file)).digest('hex'),version:browser.version(),w,h,errors:[],samples:[]}
const write=()=>fs.writeFileSync(out+'/field.json',JSON.stringify(record,null,1))
const context=await browser.newContext({offline:true,locale:'zh-CN',viewport:{width:w,height:h}})
const p=await context.newPage()
p.on('console',m=>{if(m.type()==='error')record.errors.push(m.text().slice(0,240))})
p.on('pageerror',e=>record.errors.push(e.message))
p.on('request',q=>{if(!/^(file|blob|data|about):/.test(q.url()))record.errors.push(q.url())})
await p.addInitScript(()=>{
 window.__state60=()=>JSON.parse(render_game_to_text())
 window.__read60=()=>{
  const s=__state60(),c=s.cabin
  return {mode:s.mode,hidden:document.hidden,loading:!!window.loading,quality:JSON.parse(localStorage.getItem('signal-graphics58')||'{}').detail??2,objective:s.selected,zone:s.zone,targets:c?.combat?.targets?.length,dead:c?.combat?.dead,health:c?.combat?.hp,act:c?.act,crew:c?.crew,rescue:c?.rescue36,time:c?.u}
 }
})
const wait=(fn,timeout=90000)=>p.waitForFunction(fn,null,{timeout,polling:55})
async function scene(id,detail){
 // Open the actual scene picker to exercise difficulty and display settings.
 await p.goto(pathToFileURL(file).href,{waitUntil:'commit',timeout:180000})
 await wait(()=>window.booted&&!window.loading,180000)
 if(!record.gpu){
  record.gpu=await p.evaluate(()=>{
   const gl=document.querySelector('canvas').getContext('webgl2'),ex=gl?.getExtension('WEBGL_debug_renderer_info')
   return ex?gl.getParameter(ex.UNMASKED_RENDERER_WEBGL):'WebGL 2'
  })
  console.log(record.gpu)
 }
 await p.evaluate(([id,detail])=>{
  document.querySelector('#difficulty>div button').click()
  document.querySelector('#quality').click()
  document.querySelectorAll('#graphics58 nav button')[detail].click()
  document.querySelector('#graphics58').close()
  document.querySelector('#pick55').click()
  for(const b of document.querySelectorAll('#scenes55 nav button')){
   b.click()
   const entry=document.getElementById('s55_'+id)
   if(entry){entry.click();document.querySelector('#play55').click();return}
  }
  throw Error('Cannot find '+id)
 },[id,detail])
 await wait(()=>!window.loading&&__state60().mode==='play',180000)
 if(id==='c56'){
  await p.keyboard.down('w')
  try{await wait(()=>__read60().targets>0,10000)}finally{await p.keyboard.up('w')}
 }else if(id==='c76'){
  await wait(()=>__state60().cabin?.near==='fly34'||__read60().act==='fly34',8000)
  if(await p.evaluate(()=>__read60().act!=='fly34'))await p.keyboard.press('e')
  await wait(()=>__read60().act==='fly34',6000)
 }else if(id==='r4')await wait(()=>__read60().rescue===4&&__read60().targets>0,15000)
 else if(id!=='d0')throw Error(id)
}
try{
 for(const [idx,id] of cases.entries()){
  const order=options.order?options.order.split('').map(Number):idx%2?[0,1,2]:[2,1,0]
  for(const [i,detail] of order.entries()){
   console.log('Preparing',id,detail)
   // Restart the escort so the rear-view camera is showing at the start
   // of every trial. A steady view is maintained for the other scenes.
   if(!i||id==='r4')await scene(id,detail)
   else for(let j=0;j<3&&await p.evaluate(()=>__read60().quality)!==detail;j++)await p.keyboard.press('g')
   await p.waitForTimeout(2100)
   const sample=await p.evaluate(async ms=>{
    const canvas=document.querySelector('canvas')
    const raster=[canvas.width,canvas.height]
    const check=[__read60()],dt=[]
    const frame=()=>new Promise(r=>requestAnimationFrame(()=>r(performance.now())))
    const start=await frame()
    let last=start,test=start+2000
    for(;;){
     const now=await frame()
     dt.push(now-last);last=now
     if(now>=test){test+=2000;check.push(__read60())}
     if(now-start>=ms)break
    }
    check.push(__read60())
    dt.sort((a,b)=>a-b)
    const r=v=>Math.round(v*10)/10,pc=x=>r(dt[Math.floor(x*dt.length)])
    return {raster,frames:dt.length,ms:Math.round(last-start),hz:r(dt.length*1000/(last-start)),p50:pc(.5),p95:pc(.95),p99:pc(.99),max:r(dt.at(-1)),over50:dt.filter(t=>t>50).length,over100:dt.filter(t=>t>100).length,check}
   },size)
   const ok=sample.check.every(v=>v.mode==='play'&&!v.hidden&&!v.loading&&v.quality===detail&&
     (id==='d0'?v.objective==='awake':id==='c76'?v.act==='fly34':v.targets>0&&!v.dead&&v.health===100&&(id!=='r4'||v.rescue===4)))
   record.samples.push({id,detail,ok,...sample});write()
   console.log('Sample',id,detail,sample.hz,sample.p95,sample.max,sample.over100,ok)
   if(!ok)console.log('State',sample.check[0],sample.check.at(-1))
   assert(ok,'Unexpected scene, quality or combat state')
   assert.equal(record.errors.length,0)
  }
 }
 console.log('PASS',record.samples.length,'real-time samples')
}finally{write();await browser.close()}
