// Test the preset selected on the title screen *after* shader warm-up.
// Real rAF. Start with a clean profile per preset, skip intro, approach
// the first door and enter it, then cycle the three presets in place.
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {pathToFileURL} from 'node:url'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const options=Object.fromEntries(process.argv.slice(2).map(s=>s.split('=')))
const file=options.file||'docs/index.html',out='proof/'+(options.out||'switch')
fs.mkdirSync(out,{recursive:true})
const sequence=(options.order||'210').split('').map(Number)
for(const profile of sequence){
 const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu','--enable-unsafe-swiftshader']})
 const p=await browser.newPage({offline:true,viewport:{width:1280,height:720},locale:'zh-CN'})
 const measurement={file,hash:createHash('sha256').update(fs.readFileSync(file)).digest('hex'),profile,errors:[],results:[]}
 p.on('pageerror',e=>measurement.errors.push(e.message))
 p.on('console',m=>{if(m.type()==='error')measurement.errors.push(m.text().slice(0,150))})
 const write=()=>fs.writeFileSync(out+'/'+profile+'.json',JSON.stringify(measurement,null,1))
 await p.addInitScript(()=>{
  const gl=WebGL2RenderingContext.prototype,link=gl.linkProgram
  const info=window.__st={last:0,phase:'title',count:0,stats:{}}
  gl.linkProgram=function(){info.count++;return link.apply(this,arguments)}
  const sample=()=>{
   const now=performance.now(),k=info.phase
   if(!info.stats[k])info.stats[k]={at:Math.round(now),ms:[],start:info.count}
   if(info.last>0){info.stats[k].ms.push(Math.round((now-info.last)*10)/10)}
   info.stats[k].end=info.count
   info.last=now;requestAnimationFrame(sample)
  }
  requestAnimationFrame(sample)
  window.__s=()=>JSON.parse(render_game_to_text())
 })
 const wait=(fn,timeout=35000)=>p.waitForFunction(fn,null,{polling:55,timeout})
 const mark=s=>p.evaluate(k=>{__st.phase=k},s)
 try{
  await p.goto(pathToFileURL(file).href,{waitUntil:'commit',timeout:150000})
  await wait(()=>window.booted&&!window.loading,150000)
  await mark('setup')
  if(profile!==2){
   await p.locator('#quality').click()
   await p.locator('#graphics58 nav button').nth(profile).click()
   await p.locator('#graphics58 .g58close').first().click()
  }
  await p.waitForTimeout(540)
  await mark('opening')
  await p.locator('#start').click()
  await wait(()=>__s().opening>=1.1)
  await mark('handoff')
  await p.keyboard.press('Space')
  await wait(()=>__s().opening<0&&__s().time>.55)
  assert.equal((await p.evaluate(()=>__s().quality)),profile)
  await mark('walk')
  await p.keyboard.down('w')
  try{await wait(()=>__s().near==='awake')}finally{await p.keyboard.up('w')}
  await mark('door')
  await p.keyboard.press('e')
  await wait(()=>__s().q?.awake&&!__s().cinematic)
  await p.waitForTimeout(1150)
  for(let i=0;i<3;i++){
   const level=(profile+i+1)%3
   await mark('preset-'+level)
   await p.keyboard.press('g')
   await p.waitForTimeout(1300)
   await p.waitForFunction(n=>__s().quality===n,level,{timeout:30000})
   await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true)))))
  }
  const stats=await p.evaluate(()=>__st.stats)
  for(const [k,v] of Object.entries(stats)){
   const t=v.ms.sort((a,b)=>a-b)
   measurement.results.push({phase:k,at:v.at,links:v.end-v.start,frames:t.length,max:t.at(-1),p95:t[Math.floor(t.length*.95)],over100:t.filter(w=>w>100)})
  }
  console.log(profile,measurement.results.map(r=>[r.phase,r.links,r.max].join(' ')).join(' / '))
  assert(!measurement.errors.length)
 }finally{write();await browser.close()}
}
