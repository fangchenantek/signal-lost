// Fault injection belongs to the test browser. Do not change any user profile.
import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {session,cuts,journal} from './session60.mjs'
const opt=k=>process.argv.find(a=>a.startsWith(k+'='))?.split('=')[1]
const file=opt('file')||'docs/index.html',out=opt('out')||'unavailable'
const dir='proof/'+out
fs.mkdirSync(dir,{recursive:true})
const b=await chromium.launch({channel:'chrome',args:['--disable-webgl']})
const result=[]
try{
 for(const [locale,width,height,kind] of [['zh-CN',1280,720,'WEBGL 2'],['en-US',800,520,'WEBGL 2'],['zh-CN',800,480,'WEB AUDIO'],['en-US',960,540,'WEB AUDIO']]){
  const p=await b.newPage({offline:true,locale,viewport:{width,height}})
  await p.addInitScript(([kind,journal])=>{
   if(kind==='WEB AUDIO')window.OfflineAudioContext=undefined
   if(!localStorage.getItem(journal))localStorage.setItem(journal,'unchanged')
  },[kind,journal])
  const ready=()=>p.waitForSelector('#loading32[data-offline60] button',{timeout:16000})
  await p.goto(pathToFileURL(file).href,{waitUntil:'commit'});await ready()
  const status=await p.locator('#loading32 b').textContent()
  const text=await p.locator('#loading32 span').textContent()
  assert.equal(status,kind)
  assert.equal(/[一-龥]/.test(text),locale==='zh-CN')
  const codeBox=await p.locator('#loading32 b').boundingBox(),words=await p.locator('#loading32 span').boundingBox()
  assert(codeBox.y+codeBox.height<=words.y+1)
  const button=p.locator('#loading32 button'),bounds=await button.boundingBox()
  assert(bounds.y>0&&bounds.y+bounds.height<height&&bounds.x+bounds.width<width)
  await p.screenshot({path:dir+'/'+locale+'-'+kind+'.jpg',quality:91})
  const reload=p.waitForEvent('load',{timeout:15000})
  await button.click();await reload;await ready()
  assert.equal(await p.evaluate(k=>localStorage.getItem(k),journal),'unchanged')
  result.push({locale,kind,text,retry:true})
  await p.close()
 }
}finally{await b.close()}
fs.writeFileSync(dir+'/failures.json',JSON.stringify(result,null,1))
console.log('PASS · four simulated unavailable graphics/audio starts, retries, no writes')
const storage={[journal]:{version:1,cabin:{...cuts.c78,rescue36:10,final60:'echo'}}}
const {p,frame,shot,click,state,key,dispose}=await session({lang:opt('lang'),file,out,storage,init:()=>{
 window.nMissing=0
 OfflineAudioContext.prototype.decodeAudioData=async()=>{window.nMissing++;throw new DOMException('Unsupported codec','EncodingError')}
}})
try{
 await frame(453);await shot('silent')
 assert(await p.locator('#codec60').isVisible())
 const calls=await p.evaluate(()=>nMissing)
 assert.equal(calls,180)
 await click('#start');await frame(5500)
 await shot('cue')
 const a=await state()
 assert.equal(a.cabin.voice,'v58wave2')
 assert(!(await p.locator('#codec60').isVisible()))
 await key('KeyE');await frame(668)
 assert.equal((await state()).cabin.echo.source,'pilot')
 await frame(13430,false)
 assert.equal((await state()).cabin.act,'lift')
 console.log('PASS ·',calls,'voice failures, timed cue, interactive comparison and next scene')
}finally{await dispose()}
