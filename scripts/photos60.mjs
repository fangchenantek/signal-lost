// Real game renders for the optional offline gallery. UI is hidden via a
// temporary style on the test page only. No external art or debug cameras.
import {session} from './session60.mjs'
import assert from 'node:assert/strict'
const args=process.argv.slice(2),opt=k=>args.find(a=>a.startsWith(k+'='))?.slice(k.length+1)
const {p,click,frame,shot,select,key,state,dispose}=await session({out:opt('out')||'art60',lang:'zh',file:opt('file'),width:1920,height:1080})
async function clean(){
 return p.addStyleTag({content:'body> :not(canvas:first-of-type){opacity:0!important;pointer-events:none!important}'})
}
async function turn(yaw,pitch){
 await p.evaluate(([a,b])=>{
  const s=__sim(),q=s.cabin||s
  const turn=Math.atan2(Math.sin(q.yaw-a),Math.cos(q.yaw-a))
  window.dispatchEvent(new MouseEvent('mousemove',{bubbles:true,buttons:2,movementX:Math.round(turn/.0021),movementY:Math.round((q.pitch-b)/.0021)}))
 },[yaw,pitch])
 await frame(350)
}
try{
 if(!args.includes('rooms')){
  await frame(12)
  await shot('title')
  const style=await clean()
  for(const time of [0,17,38,65,82]){
   await p.evaluate(t=>{const now=performance.now.bind(performance);performance.now=()=>now()+1000*t;advanceTime(0);performance.now=now},time)
   await shot('cover-'+time)
  }
  await style.evaluate(e=>e.remove())
  if(!args.includes('hero')){
  await click('#start')
  const cut=await clean()
  let t=0
  for(const [ms,name] of [[3550,'bow'],[7030,'pod'],[13680,'flare'],[26200,'call'],[30700,'answer'],[39900,'wake']]){
   await frame(ms-t);await shot(name);t=ms
  }
  await cut.evaluate(e=>e.remove())
  await frame(1740);await shot('tutorial')
  await key('KeyW',944);await frame(120);await key('KeyE');await frame(1380);await shot('hand')
  await select('d3');await clean()
  await key('Digit2');await turn(-1.793,-.092);await key('KeyW',1100);await frame(1050)
  assert.equal((await state()).mode,'play')
  await shot('saber')
  if(args.includes('air')){await key('Space');await p.evaluate(()=>window.dispatchEvent(new MouseEvent('mousemove',{movementX:0,movementY:168,buttons:2})));await frame(86)}
  await p.evaluate(()=>document.querySelector('canvas').dispatchEvent(new MouseEvent('mousedown',{button:0,buttons:1,bubbles:true})))
  for(const [ms,name] of [[112,'first'],[114,'swing'],[98,'edge'],[260,'hit']]){
   await frame(ms);await shot(name)
  }
  }
 }
 if(!args.includes('start')&&!args.includes('hero')){
  await select('c5');await clean();await frame(810)
  for(const [a,b,n] of [[.055,-.135,'cabin'],[.608,-.129,'tank'],[-.48,-.15,'quarters']]){
   await turn(a,b);await shot(n)
  }
  await turn(-.296,-.111);await key('KeyW',825);await turn(.183,-.258);await shot('desk')
  await select('c18');await clean();await frame(1200)
  for(const [a,b,n] of [[.25,.09,'ice'],[-1.57,-.088,'lockers'],[2.89,-.118,'lab']]){
   await turn(a,b);await shot(n)
  }
  await select('c26');await clean();await frame(620)
  for(const [a,b,n] of [[-1.614,-.15,'hoist'],[-2.055,-.31,'cryo'],[-2.344,-.416,'look']]){
   await turn(a,b);await shot(n)
  }
 }
}finally{await dispose()}
