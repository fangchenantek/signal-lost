// Compare actual WebGL output in different builds without saving screenshots.
// Dark or missing shadow maps, a frozen shadow when changing preset and a
// failed first render are visible in these samples. HUD is a separate layer.
import {session,cuts,journal} from './session60.mjs'
import {createHash} from 'node:crypto'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const arg=process.argv.slice(2),get=k=>arg.find(a=>a.startsWith(k+'='))?.slice(k.length+1)
const root=get('out')||'light',source=get('before'),file=get('file')||'docs/index.html'
const steps=(get('levels')||'20120').split('').map(Number)
const card={version:1,deck:{...cuts[get('pose')||'d0'],invulnerable:true,difficulty:1,density:1},cabin:null}
const storage={[journal]:card}
const data={}
const mean=list=>list.reduce((t,k)=>t+k,0)/list.length
const round=v=>Math.round(v*10000)/10000
const compare=(a,b)=>{
 assert(a.length===b.length)
 const diff=a.map((x,i)=>Math.abs(x-b[i])).sort((x,y)=>x-y)
 return {mean:round(mean(diff)),p95:diff[Math.floor(diff.length*.95)],over12:diff.filter(d=>d>12).length,over40:diff.filter(d=>d>40).length}
}
let reference
for(const [name,f] of [['ref',source],['test',file]]){
 if(!f)continue
 const {p,click,state,key,ready,dispose}=await session({file:f,storage,out:root+'/'+name,width:1280,height:720})
 const runs=[],buffer={}
 try{
  await click('#start')
  for(const [i,detail] of steps.entries()){
   for(let j=0;j<3&&(await state()).quality!==detail;j++)await key('KeyG')
   const saved=i===steps.length-1
   if(saved){
    await p.reload({waitUntil:'commit',timeout:120000});await ready()
    await click('#start')
   }
   assert.equal((await state()).quality,detail)
   const r=await p.evaluate(()=>{
    const canvas=document.querySelector('canvas'),gl=canvas.getContext('webgl2')
    advanceTime(0,true);advanceTime(0,true)
    const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight
    const pixels=new Uint8Array(w*h*4)
    gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,pixels)
    const samples=[]
    for(let j=0;j<72;j++)for(let i=0;i<128;i++){
     const x=Math.floor((i+.5)*w/128),y=Math.floor((j+.5)*h/72)
     const k=4*(y*w+x)
     samples.push(pixels[k],pixels[k+1],pixels[k+2])
    }
    return {samples,w,h,error:gl.getError()}
   })
   const {samples,...meta}=r
   const row={i,detail,saved,...meta,mean:round(mean(samples)),min:Math.min(...samples),max:Math.max(...samples)}
   if(reference)row.versus=compare(samples,reference[i])
   const equal=runs.find(v=>v.detail===detail)
   if(equal)row.repeat=compare(samples,buffer[equal.i])
   console.log(name,JSON.stringify(row));runs.push(row)
   assert(r.error===0&&row.mean>10&&row.max>128)
   buffer[i]=samples
  }
  data[name]={file:f,hash:createHash('sha256').update(fs.readFileSync(f)).digest('hex'),runs}
  fs.writeFileSync('proof/'+root+'/light.json',JSON.stringify(data,null,1))
  if(!reference)reference=buffer
 }finally{await dispose()}
}
if(source)assert(data.test.runs.every(r=>r.versus.mean<2.5&&r.versus.over40<.01*27648))
console.log('PASS · drawing, live changes and cold start with a saved preset')
