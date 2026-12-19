// Exercise live resize without changing progress or camera position. Read
// the very arcs submitted to Canvas and compare them with the projected port.
import {session,cuts,journal} from './session60.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const flags=Object.fromEntries(process.argv.slice(2).map(s=>s.split('=')))
const {file='docs/index.html',lang='zh',out='scope',phase='deck'}=flags
const scales=flags.sizes?flags.sizes.split(',').map(p=>p.split('x').map(Number)):[[1920,1080],[2560,1080],[3440,1440],[1920,1080]]
const init=()=>{
 const original=CanvasRenderingContext2D.prototype.arc
 window.__arcs=[]
 CanvasRenderingContext2D.prototype.arc=function(x,y,r,...rest){
  if(this.canvas.id==='ops34'&&(r===13||r===8)){
   const m=this.getTransform(),rect=this.canvas.getBoundingClientRect()
   const fx=rect.width/this.canvas.width,fy=rect.height/this.canvas.height
   __arcs.push({x:(m.a*x+m.c*y+m.e)*fx+rect.left,y:(m.b*x+m.d*y+m.f)*fy+rect.top,rx:m.a*r*fx,ry:m.d*r*fy,r})
  }
  return original.call(this,x,y,r,...rest)
 }
}
const a=await session({file,lang,out,width:scales[0][0],height:scales[0][1],init})
const {p,state,frame,shot,dir,click,select,key}=a
const results=[]
const inspect=async(id,w,h,i=0)=>{
 await p.setViewportSize({width:w,height:h})
 await p.evaluate(()=>{dispatchEvent(new Event('resize'));__arcs.length=0})
 await frame(0)
 const {viewport61:v,cabin,mode}=await state()
 const info=await p.evaluate(()=>{
  const rect=s=>{
   const o=document.querySelector(s);if(!o)return null
   const r=o.getBoundingClientRect(),style=getComputedStyle(o)
   if(!r.width||style.visibility==='hidden')return null
   return [r.left,r.top,r.right,r.bottom].map(v=>+v.toFixed(1))
  }
  const ids=['#feed58','#evacCam60','#task','#task31','#stats','#chart','#charge','#kit','#ev36 b','#ops34','#ev36 .rear36','#start','#watch41','#menu main','#menu header','#menu footer','#player41','#transfer61','#act31','#say31','#end36']
  const rects=Object.fromEntries(ids.map(id=>[id,rect(id)]).filter(([,a])=>a))
  return {arcs:__arcs.slice(-2),rects,fail:document.body.innerText.match(/NaN|undefined|\[object Object\]/)?.[0]}
 })
 const m={id,w,h,mode,v,...info}
 results.push(m)
 if(!flags.noshot)await shot(id+'-'+w+(i===3?'-repeat':''))
 assert(!info.fail)
 assert.deepEqual(v.css,[w,h])
 if(w<=3840&&h<=1440)assert.deepEqual(v.buffer,[w,h])
 assert(Math.abs(v.buffer[0]/v.buffer[1]-w/h)<.002)
 if(v.projection){
  const [ratio,f,sx,sy]=v.projection
  assert(Math.abs(ratio-w/h)<.00001&&Math.abs(sx*w-sy*h)<.002)
  m.vertical=f;m.horizontal=2*Math.atan(Math.tan(f*Math.PI/360)*w/h)*180/Math.PI
 }
 if(cabin?.act==='fly34'){
  const [ax,ay]=cabin.berth.projected
  const ring=info.arcs.find(i=>i.r===13),cross=info.arcs.find(i=>i.r===8)
  assert(ring&&cross)
  m.error=Math.hypot(ring.x-(1+ax)*w/2,ring.y-(1-ay)*h/2)
  assert(Math.hypot(cross.x-w/2,cross.y-h/2)<.01)
  assert(Math.abs(ring.rx-ring.ry)<.001)
  assert(m.error<.05,'reticle miss '+m.error)
 }
 const rects=info.rects
 for(const x of Object.values(rects))if(x[0]<-1||x[1]<-1||x[2]>w+1||x[3]>h+1)console.log('OUTSIDE',id,w,x)
 const clash=(first,second)=>{
  const p=rects[first],q=rects[second]
  if(p&&q)assert(p[0]>=q[2]||q[0]>=p[2]||p[1]>=q[3]||q[1]>=p[3],'overlap: '+first+' '+second)
 }
 clash('#evacCam60','#feed58');clash('#feed58','#chart');clash('#menu main','#menu header');clash('#menu main','#menu footer')
 console.log(id,w,h,m.horizontal?.toFixed(2),m.error?.toFixed(4))
}
const across=async(id,sizes=scales)=>{for(const [i,[w,h]] of sizes.entries())await inspect(id,w,h,i)}
try{
 if(phase==='deck'){
  await across('title')
  await select('d3')
  await frame(1150)
  await across('walk')
  const r=results.filter(q=>q.id==='walk')
  assert.equal(r[0].vertical,r[1].vertical);assert(r[1].horizontal>r[0].horizontal)
  await p.evaluate(()=>__key('KeyZ'));await frame(470)
  await across('sight',scales.slice(0,3))
 }else if(phase==='flight'){
  await select('c76');await frame(771);await key('KeyE');await frame(1771)
  assert.equal((await state()).cabin.act,'fly34')
  await across('capture')
  await key('KeyV')
  for(let i=0;i<74&&(await state()).cabin.act!=='clamp34';i++)await frame(342,false)
  assert.equal((await state()).cabin.act,'clamp34')
  await frame((8.7-(await state()).cabin.u)*1000)
  await across('moored',scales.slice(1,3))
  await frame(944);await key('KeyE');await frame(1320)
  assert.equal((await state()).cabin.act,'seal34')
  await across('iris',scales.slice(0,3))
 }else if(phase==='rescue'){
  await select('r4');await frame(1422)
  await across('crossfire')
  const both=results.filter(x=>x.rects['#feed58']&&x.rects['#evacCam60'])
  assert.equal(both.length,scales.length)
 }else if(phase==='return'){
  await select('r9')
  for(const [m,id] of [[.33,'mooring'],[4.12,'release'],[14.735,'salvo'],[15.59,'hit'],[16.71,'blast'],[22.31,'retained']]){
   await frame((m-(await state()).cabin.u)*1000)
   await across(id,scales.slice(1,3))
  }
 }else{
  await select(phase)
  await frame(Number(flags.ms)||1900)
  await across('scene'+phase)
 }
 console.log('PASS',phase,lang,results.length)
}finally{
 fs.writeFileSync(dir+'/geometry.json',JSON.stringify(results,null,2))
 await a.dispose()
}
