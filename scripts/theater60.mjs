// Uninterrupted real-time theater smoke test for a standalone game.
// Never calls advanceTime, intercepts rAF or drives the pilot. Optional
// "clips" reads short excerpts of the game graph only. No device capture.
import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const args=process.argv.slice(2),opt=k=>args.find(a=>a.startsWith(k+'='))?.slice(k.length+1)
const lang=opt('lang')||'zh',dir='proof/'+(opt('out')||'theater'),file=opt('file')||'docs/index.html'
const key='e9-homebound-autosave-v1',slot=JSON.stringify({version:1,deck:JSON.parse(fs.readFileSync('src/cuts55.json')).d6,cabin:null})
const profile=+(opt('profile')||1)
fs.mkdirSync(dir,{recursive:true})
const b=await chromium.launch({channel:opt('channel')||'chrome',args:['--enable-gpu','--enable-unsafe-swiftshader']})
const result={file,lang,profile,sha256:createHash('sha256').update(fs.readFileSync(file)).digest('hex'),browser:b.version(),timeline:[],errors:[],passed:false}
const p=await b.newPage({offline:true,locale:lang==='zh'?'zh-CN':'en-US',viewport:{width:1280,height:720}})
p.on('pageerror',e=>result.errors.push(e.message))
p.on('console',m=>{if(m.type()==='error')result.errors.push(m.text().slice(0,240))})
p.on('request',q=>{if(!/^(file|blob|data|about):/.test(q.url()))result.errors.push(q.url())})
const save=()=>fs.writeFileSync(dir+'/theater.json',JSON.stringify(result,null,1))
await p.addInitScript(({key,slot,clips})=>{
 localStorage.setItem(key,slot)
 const link=AudioNode.prototype.connect
 const bus=window.__readBus60={excerpts:{},taken:{}}
 AudioNode.prototype.connect=function(destination,...rest){
  const handle=link.apply(this,arguments)
  if(destination instanceof AudioDestinationNode&&this instanceof DynamicsCompressorNode){
   bus.audio=this.context
   if(clips&&typeof MediaRecorder!=='undefined'){
    const source=this
    bus.capture=tag=>{
     if(bus.taken[tag])return
     bus.taken[tag]=true
     const sink=source.context.createMediaStreamDestination()
     link.call(source,sink)
     const rec=new MediaRecorder(sink.stream,{mimeType:'audio/webm;codecs=opus',audioBitsPerSecond:80000})
     rec.ondataavailable=async e=>{
      const reader=new FileReader()
      reader.onload=()=>{bus.excerpts[tag]=reader.result.split(',')[1]}
      reader.readAsDataURL(e.data)
     }
     rec.onstop=()=>{source.disconnect(sink);sink.stream.getTracks().forEach(t=>t.stop())}
     rec.start()
     setTimeout(()=>rec.stop(),7900)
    }
   }
  }
  return handle
 }
},{key,slot,clips:args.includes('clips')})
try{
 await p.goto(pathToFileURL(file).href,{waitUntil:'commit',timeout:160000})
 await p.waitForFunction(()=>window.booted&&!window.loading,null,{polling:125,timeout:180000})
 await p.locator('#quality').click()
 await p.locator('#graphics58 nav button').nth(profile).click()
 await p.locator('#graphics58 .g58close').first().click()
 await p.locator('#watch41').click()
 await p.waitForFunction(()=>window.playback41?.mode==='watch')
 const t0=Date.now()
 result.started=new Date(t0).toISOString()
 let count=0,progress=0,advanced=t0,previous=-1,last=-40
 const round=v=>Math.round(v*100)/100
 while(Date.now()-t0<2700000){
  const q=await p.evaluate(({key,slot,previous})=>{
   const f=playback41,g=JSON.parse(render_game_to_text()),e=__readBus60
   const t=f.elapsed,id=f.scene
   if(id==='opening'&&t>23.95&&t<28)e.capture?.('opening')
   if(id==='amp')e.capture?.('amp')
   if(id==='echo52/echo')e.capture?.('echo')
   if(id==='credits')e.capture?.('credits')
   if(!e.gl)e.gl=document.querySelector('canvas').getContext('webgl2')
   const excerpts=e.excerpts;e.excerpts={}
   return {scene:id,elapsed:t,playing:f.mode,done:f.done,paused:f.paused,loading:!!window.loading,history:f.history.slice(previous),hits:f.hits,shots:f.shots,locked:document.hidden,contextLost:e.gl.isContextLost(),audio:e.audio?.state,currentTime:e.audio?.currentTime,
    source:g.cabin?.echo?.source,harbor:g.cabin?.harbor,save:localStorage.getItem(key)===slot,excerpts}
  },{key,slot,previous:count})
  const elapsed=round((Date.now()-t0)/1000),t=round(q.elapsed)
  for(const [name,data] of Object.entries(q.excerpts))fs.writeFileSync(dir+'/'+name+'.webm',Buffer.from(data,'base64'))
  if(q.history.length){for(const id of q.history)result.timeline.push([elapsed,t,id]);count+=q.history.length}
  if(q.source)result.echo=q.source
  if(q.elapsed>previous){previous=q.elapsed;advanced=Date.now()}
  assert(q.save&&!q.locked&&!q.contextLost&&!q.paused&&q.playing==='watch','Playback state '+JSON.stringify([q.save,q.paused,q.scene,q.locked,q.playing]))
  assert(Date.now()-advanced<150000,'Stalled in '+q.scene)
  if(q.done||elapsed-last>=30||q.loading&&!progress){
   progress=q.loading
   last=elapsed
   result.current={elapsed,game:t,audio:round(q.currentTime),audioState:q.audio,scene:q.scene,count,hits:q.hits,shots:q.shots,protected:q.save,loading:q.loading,done:q.done,harbor:q.harbor}
   console.log(elapsed,t,q.scene,count,q.audio,q.loading?'connecting':'');save()
  }
  if(q.done){
   const scenes=result.timeline.map(r=>r[2])
   assert(q.harbor?.done&&q.harbor.lit)
   assert(q.hits.every(x=>x>0)&&q.currentTime>1200)
   for(const k of ['opening','echo','departure','home35','poem','fly34','rescue 4','rescue 6','echo52/echo','echo52/verify','credits'])assert(scenes.includes(k),'No '+k)
   assert.equal(scenes.filter(s=>s==='echo52/valve').length,3)
   assert.deepEqual(result.errors,[])
   result.passed=true;console.log('PASS · uninterrupted offline screening',elapsed,t,count)
   break
  }
  await p.waitForTimeout(801)
 }
 assert(result.passed,'Did not reach homecoming')
}finally{save();await b.close()}
