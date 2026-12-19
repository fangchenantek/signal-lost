// Real browser clock. Use the very same exposed checkpoint and three attackers
// for each preset. No screenshots, clock overrides or simulated film pilot.
import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const [tag='motion',file='docs/index.html',loops=2,w=1280,h=720,ms=8000]=process.argv.slice(2)
const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu','--enable-unsafe-swiftshader']})
const storage={...JSON.parse(fs.readFileSync('src/cuts55.json')).d3,invulnerable:true,density:1,difficulty:1}
storage.feet=[85.4,0,71.74];storage.yaw=-1.72;storage.pitch=-.24
const page=await browser.newPage({offline:true,locale:'zh-CN',viewport:{width:+w,height:+h}})
const errors=[]
page.on('pageerror',e=>errors.push(e.message))
page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,145))})
await page.addInitScript(cp=>{
 localStorage.setItem('e9-director32-main',JSON.stringify(cp))
 localStorage.setItem('signal-graphics58',JSON.stringify({fps:false}))
 window.__s=()=>JSON.parse(render_game_to_text())
 window.__tap=code=>{for(const e of ['keydown','keyup'])dispatchEvent(new KeyboardEvent(e,{code,key:code,bubbles:true,cancelable:true}))}
},storage)
const results=[]
try{
 await page.goto(pathToFileURL(file).href,{waitUntil:'commit',timeout:150000})
 await page.waitForFunction(()=>window.booted&&!window.loading,null,{polling:60,timeout:150000})
 const device=await page.evaluate(()=>{
  const gl=[...document.querySelectorAll('canvas')].find(c=>c.getContext('webgl2'))?.getContext('webgl2')
  const info=gl?.getExtension('WEBGL_debug_renderer_info')
  return info?gl.getParameter(info.UNMASKED_RENDERER_WEBGL):'WebGL2'
 })
 console.log(device)
 for(let round=0;round<+loops;round++){
  for(const detail of (round%2?[0,1,2]:[2,1,0])){
   const r=await page.evaluate(async ({detail,ms})=>{
    const wait=t=>new Promise(r=>setTimeout(r,t))
    if(__s().mode==='play'){
     __tap('Escape')
     await wait(330) // Wait for the previous lock's asynchronous release.
    }
    document.querySelector('#restore').click()
    await wait(190)
    if(__s().mode!=='play')throw Error('Checkpoint did not resume')
    for(let i=0;__s().quality!==detail&&i<3;i++)__tap('KeyG')
    await wait(1800)
    const from=__s()
    const dt=[],encounters=[]
    let last=performance.now(),start=last,test=start,shoot=false
    await new Promise(resolve=>{
     const frame=()=>{
      const now=performance.now()
      dt.push(now-last);last=now
      if(now>=test){
       const s=__s()
       encounters.push([Math.round(now-start),s.active,s.bugs.length,s.hp,s.ammo,s.mode,s.radio])
       test+=700
      }
      if(!shoot&&now-start>ms*.6){
       shoot=true;__tap('KeyQ')
      }
      if(now-start<ms)requestAnimationFrame(frame)
      else resolve()
     }
     requestAnimationFrame(frame)
    })
    const n=dt.length
    dt.sort((a,b)=>a-b)
    const round=x=>Math.round(x*10)/10
    return {detail:from.quality,area:from.zone,feet:from.feet,duration:Math.round(last-start),count:n,invulnerable:from.invulnerable,
      hz:round(n*1000/(last-start)),p50:round(dt[n>>1]),p95:round(dt[Math.floor(n*.95)]),worst:round(dt.at(-1)),over100:dt.filter(x=>x>100).length,encounters}
   },{detail,ms:+ms})
   const {encounters,...summary}=r;console.log(round,JSON.stringify(summary),encounters.at(-1))
   assert(r.invulnerable&&r.detail===detail&&encounters.every(q=>q[5]==='play'))
   assert(encounters.some(q=>q[1]>0),'no active attackers in this sample')
   results.push({round,...r})
   fs.writeFileSync('proof/'+tag+'.json',JSON.stringify({device,file,w:+w,h:+h,results,errors},null,1))
  }
 }
 assert.deepEqual(errors,[])
}finally{await browser.close()}
