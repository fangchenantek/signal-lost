import { chromium } from 'playwright'
import {measureStages} from './diagnose60.mjs'
import { pathToFileURL } from 'node:url'
import fs from 'node:fs'
import assert from 'node:assert/strict'
export const journal='e9-homebound-autosave-v1'
export const cuts=JSON.parse(fs.readFileSync('src/cuts55.json'))
export async function session({lang='zh',out='shots',width=1440,height=810,storage={},file='docs/index.html',channel='chrome',reducedMotion='no-preference',init}={}){
 const dir='proof/'+out
 fs.mkdirSync(dir,{recursive:true})
 const b=await chromium.launch({channel,args:['--enable-gpu','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']})
 const p=await b.newPage({locale:lang==='en'?'en-US':'zh-CN',viewport:{width,height},offline:true,reducedMotion})
 if(init)await p.addInitScript(init)
 const log=[],errors=[]
 const diag=process.argv.includes('trace')
 if(diag)await p.addInitScript(measureStages)
 const fail=e=>{const s=String(e).slice(0,530);console.error('Runtime error',s);errors.push(s)}
 p.on('pageerror',e=>fail(e.stack))
 p.on('request',r=>{if(!/^(file|data|blob|about):/.test(r.url()))fail(r.url())})
 p.on('console',m=>{if(m.type()==='error')fail(m.text())})
 await p.addInitScript(st=>{
  if(!sessionStorage.getItem('testinit')){
   for(const [k,v] of Object.entries(st))localStorage.setItem(k,typeof v==='string'?v:JSON.stringify(v))
   sessionStorage.setItem('testinit','1')
  }
  let loading=false,t0
  window.__loadTimes60=[]
  Object.defineProperty(window,'loading',{configurable:true,get:()=>loading,set:v=>{
   if(v&&!loading)t0=performance.now()
   if(!v&&loading)window.__loadTimes60.push(Math.round(performance.now()-t0))
   loading=v
  }})
  const r=requestAnimationFrame
  window.requestAnimationFrame=f=>r(t=>{if(!window.stop55)f(t)})
  window.__sim=()=>JSON.parse(render_game_to_text())
  window.__key=(code,down=true)=>window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code,key:code,bubbles:true,cancelable:true}))
  window.__press=code=>{__key(code);__key(code,false)}
  window.__record=()=>{const s=__sim();const c=s.cabin
   return {mode:s.mode,scene:playback41.scene,act:c?.act||s.cinematic,point:c?.rescue36||s.selected,chapter:c?.depth,t:c?.u??s.opening,voice:c?.voice||s.radio,j:s.jump?.height,assist:s.assist,echo:c?.echo,feet:c?[c.x,c.z,c.h]:s.feet}
  }
 },storage)
 const ready=async()=>{await p.waitForFunction(()=>window.booted&&!window.loading,null,{timeout:180000,polling:65});await p.evaluate(()=>{window.stop55=true})}
 const frame=async(ms=0,draw=true)=>{const load=await p.evaluate(([m,d])=>{advanceTime(m,d);return !!window.loading},[ms,draw]);if(load){await ready();await p.evaluate(()=>advanceTime(0, true))}}
 const key=async(code,ms=0)=>{await p.evaluate(c=>__key(c),code);if(ms)await frame(ms,false);await p.evaluate(c=>__key(c,false),code);await ready()}
 const click=async(id)=>{await p.evaluate(id=>document.querySelector(id).click(),id);await ready()}
 const shot=async name=>{
  const g=await p.evaluate(()=>__record());log.push({name,...g})
  await p.screenshot({path:dir+'/'+name+'.jpg',quality:93,timeout:30000})
  fs.writeFileSync(dir+'/shots.json',JSON.stringify(log,null,1))
  console.log(name,g.mode,g.act??g.point??'-',+g.t?.toFixed(2),g.assist?.active??'',g.voice??'')
 }
 const state=()=>p.evaluate(()=>__sim())
 const select=async(id,film=false)=>{
  const reload=(await state()).mode!=='home'
  const loaded=reload?p.waitForEvent('load',{timeout:120000}):Promise.resolve()
  await p.evaluate(([id,film])=>{
   document.querySelector('#pick55').click()
   for(const tab of document.querySelectorAll('#scenes55 nav button')){
    tab.click();if(document.querySelector('[data-id="'+id+'"]'))break
   }
   const row=document.querySelector('[data-id="'+id+'"]')
   if(!row)throw Error('No selection '+id)
   row.click();document.getElementById(film?'watch55':'play55').click()
  },[id,film])
  await loaded
  await p.waitForFunction(()=>window.booted&&!window.loading&&window.__sim().mode==='play',null,{timeout:180000,polling:100})
  await ready()
 }
 const open=async()=>{await p.goto(pathToFileURL(file).href,{waitUntil:'commit',timeout:120000});await ready()}
 const dispose=async()=>{if(diag)fs.writeFileSync(dir+'/driver.json',JSON.stringify(await p.evaluate(()=>window.__diag60),null,1));fs.writeFileSync(dir+'/phases.json',JSON.stringify(await p.evaluate(()=>window.__loadTimes60).catch(()=>[])));await b.close();fs.writeFileSync(dir+'/errors.json',JSON.stringify(errors));assert.deepEqual(errors,[])}
 try{await open()}catch(e){await b.close();throw e}
 return {p,b,key,state,frame,shot,click,select,open,ready,errors,dispose,dir}
}
