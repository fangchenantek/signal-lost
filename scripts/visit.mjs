import {session,cuts,journal} from './session60.mjs'
import assert from 'node:assert/strict'
const arg=process.argv.slice(2)
const opt=k=>arg.find(a=>a.startsWith(k+'='))?.split('=')[1]
const storage={}
if(opt('old'))storage['e9-director32-main']=cuts[opt('old')]
if(opt('deck'))storage[journal]={version:1,deck:cuts[opt('deck')]}
if(opt('cabin'))storage[journal]={version:1,cabin:cuts[opt('cabin')]}
if(opt('quality'))storage['signal-quality']=opt('quality')
if(opt('x07'))storage[journal]={version:1,cabin:{...cuts.c78,rescue36:10,final60:opt('x07'),duct60:opt('duct')?+opt('duct'):undefined}}
const {p,b,key,ready,frame,state,shot,click,select,dispose}=await session({file:opt('file'),lang:opt('lang'),storage,out:opt('out'),width:+opt('w')||1440,height:+opt('h')||810,channel:opt('browser')||'chrome'})
try{
 for(const a of arg.filter(f=>!f.includes('='))){
  const [what,val,extra]=a.split(':')
  if(what==='shot'){await frame(12);await shot(val)}
  else if(what==='pick')await select(val,extra==='film')
  else if(what==='set')await p.setViewportSize({width:+val,height:+extra})
  else if(what==='key')await key(val,+extra||0)
  else if(what==='down'||what==='up')await p.evaluate(([k,d])=>__key(k,d),[val,what==='down'])
  else if(what==='click')await click('#'+val)
  else if(what==='move')await p.evaluate(([x,y])=>window.dispatchEvent(new MouseEvent('mousemove',{movementX:x,movementY:y,buttons:2})),[+val,+extra])
  else if(what==='wait')await p.waitForTimeout(+val)
  else if(what==='print'){
   const s=await state(),c=s.cabin
   console.log(JSON.stringify(val?val.split(',').map(f=>f.split('.').reduce((v,k)=>v?.[k],s)):[s.mode,s.goal,s.feet,s.jump,s.assist,s.selected,s.q,c?.near,c?.act,c?.x,c?.z,c?.u,c?.combat?.targets?.length,c?.echo,c?.depth,c?.charge,c?.ops]).slice(0,1080))
  }
  else if(what==='text')console.log(await p.locator('#'+val).textContent())
  else if(what==='load') {await p.reload({waitUntil:'commit'});await ready()}
  else if(what==='status')await p.evaluate(()=>window.stop55=false)
  else if(what==='lock')await p.evaluate(()=>window.stop55=true)
  else if(what==='mouse')await p.mouse[val]({button:extra??'left'})
  else if(what==='act')assert.equal((await state()).cabin.act,val)
  else if(what==='time')await frame(+val,false)
  else if(what==='photo')await shot(val)
  else if(what==='title')await p.evaluate(t=>{const now=performance.now.bind(performance);performance.now=()=>now()+1000*t;advanceTime(0);performance.now=now},+val)
  else if(!isNaN(+what)){await frame(+what);if(val)await shot(val)}
  else throw Error('Unknown '+a)
 }
}finally{await dispose()}
