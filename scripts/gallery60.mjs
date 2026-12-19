import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import path from 'node:path'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const [file='docs/preview.html',name='preview']=process.argv.slice(2)
const b=await chromium.launch({channel:'chrome'})
try{
 const p=await b.newPage({locale:'zh-CN',offline:true,viewport:{width:1440,height:810}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('request',r=>{if(!/^(file|data|blob):/.test(r.url()))errors.push(r.url())})
 const dir='proof/'+name
 fs.mkdirSync(dir,{recursive:true})
 const shot=async id=>p.screenshot({path:dir+'/'+id+'.jpg',fullPage:true,quality:92})
 await p.goto(pathToFileURL(file).href)
 await p.evaluate(()=>Promise.all([...document.images].filter(i=>i.src).map(i=>i.decode())))
 assert.equal(await p.locator('.thumb').count(),6)
 await shot('poster')
 for(const [w,h] of [[1440,810],[1280,720],[960,540],[390,844],[360,800]]){
  await p.setViewportSize({width:w,height:h})
  const bounds=await p.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.scrollHeight,document.getElementById('play').getBoundingClientRect().bottom])
  console.log(w,h,bounds)
  assert(bounds[0]<=w+1,'Browser is wider than viewport')
  assert(bounds[2]<=h,'Game start below fold')
  assert(await p.locator('#download').isVisible())
  assert(await p.locator('#download').getAttribute('download')==='E9-v61.html')
  assert.equal(await p.locator('#download').getAttribute('href'),(await p.locator('#play').getAttribute('href')).split('?')[0])
  if(w===390||w===960)await shot('poster-'+w)
 }
 await p.setViewportSize({width:1440,height:810})
 await p.click('#how');await shot('help');await p.keyboard.press('Escape')
 assert(!await p.locator('#help').isVisible())
 await p.click('.thumb:nth-child(4)');await shot('blade')
 for(let i=0;i<6;i++){await p.keyboard.press('ArrowRight');await p.evaluate(()=>document.getElementById('still').decode())}
 assert.equal(await p.locator('#subject').textContent(),'近身战')
 await p.keyboard.press('Escape')
 const active=()=>p.locator('#call').getAttribute('aria-pressed')
 for(const lang of ['zh','en']){
  if(lang==='en')await p.click('#lang')
  const href=await p.locator('#play').getAttribute('href')
  assert(href.endsWith('lang='+lang)&&fs.existsSync(path.join(path.dirname(file),href.split('?')[0])))
  await p.click('#call')
  await p.waitForTimeout(790)
  assert.equal(await active(),'true')
  await shot('incoming-'+lang)
  if(lang==='zh'){
   await p.waitForFunction(()=>document.querySelector('#caption strong')?.textContent==='老方',null,{timeout:11000})
   await p.waitForFunction(()=>document.querySelector('#call').getAttribute('aria-pressed')==='false',null,{timeout:11000})
  }else{
   await p.click('#call');assert.equal(await active(),'false')
   await p.setViewportSize({width:390,height:844});await shot('phone-en')
  }
 }
 assert.deepEqual(errors,[])
 console.log('PASS · six frames, keyboard, guide, two languages, offline voice playback and sibling game path')
}finally{await b.close()}
