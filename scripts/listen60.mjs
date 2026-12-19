// Capture only the game's Web Audio graph. No microphone, OS audio or network.
import {session,cuts,journal} from './session60.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const args=process.argv.slice(2),opt=k=>args.find(a=>a.startsWith(k+'='))?.slice(k.length+1)
const lang=opt('lang')||'zh',name=opt('out')||'sound-'+lang
const storage={[journal]:{version:1,cabin:{...cuts.c12,logged:false,on:true,volume:.86}}}
function measure(){
 const tap=AudioNode.prototype.connect
 const probe=window.__ear={}
 const target=AudioParam.prototype.setTargetAtTime
 AudioParam.prototype.setTargetAtTime=function(value,...rest){
  if(value===.586){probe.ducks=(probe.ducks||0)+1;if(probe.flat)value=1}
  return target.call(this,value,...rest)
 }
 AudioNode.prototype.connect=function(o,...channels){
  const ret=tap.apply(this,arguments)
  if(o instanceof AudioDestinationNode&&this instanceof DynamicsCompressorNode){
   const ctx=this.context,analyse=from=>{
    const a=ctx.createAnalyser();a.fftSize=2048;tap.call(from,a)
    return a
   }
   probe.ctx=ctx;probe.main=analyse(this);probe.meter=analyse
   if(probe.master)probe.before=analyse(probe.master)
  }
  if(o instanceof DynamicsCompressorNode&&o.threshold.value===-7&&this instanceof GainNode){
   probe.master=this
  }
  if(probe.ctx===this.context&&o===probe.master&&this instanceof GainNode&&Math.abs(this.gain.value-1.12)<.0005){
   probe.radio=probe.meter(this)
  }
  return ret
 }
}
const {p,key,click,select,frame,shot,dispose,dir,state}=await session({storage,out:name,lang,init:measure,file:opt('file'),width:1280,height:720})
const all={}
async function take(title,seconds,gun=false){
 const {rows,rate,ducks}=await p.evaluate(async ({seconds,gun,flat})=>{
  __ear.flat=flat;__ear.ducks=0
  if(!__ear.radio||!__ear.main||!__ear.before)throw Error('Audio connection missing '+Object.keys(__ear))
  const rms=s=>20*Math.log10(Math.max(1e-6,Math.sqrt(s/2048)))
  const read=()=>{const a=new Float32Array(2048);return a}
  const a=read(),b=read(),c=read(),rows=[]
  let t0=performance.now(),prev=t0,id,fire=false
  const hold=on=>document.querySelector('canvas').dispatchEvent(new MouseEvent(on?'mousedown':'mouseup',{button:0,buttons:on?1:0,bubbles:true}))
  while(performance.now()-t0<seconds*1000){
   await new Promise(done=>setTimeout(done,26))
   let now=performance.now()
   const delta=now-prev;prev=now
   const t=(now-t0)/1000
   if(gun&&fire!==(t>.047&&t<seconds-.36)){fire=!fire;hold(fire)}
   advanceTime(delta,true)
   __ear.main.getFloatTimeDomainData(a)
   __ear.before.getFloatTimeDomainData(b)
   __ear.radio.getFloatTimeDomainData(c)
   let main=0,voice=0,background=0,peak=0
   for(let i=0;i<a.length;i++){main+=a[i]*a[i];voice+=c[i]*c[i];background+=(b[i]-c[i])**2;peak=Math.max(peak,Math.abs(a[i]))}
   const s=__sim()
   id=s.cabin?.voice||s.radio||''
   if(!id&&!document.querySelector('#sub').hidden)id=document.querySelector('#speaker').textContent
   rows.push([+t.toFixed(3),id,+rms(main).toFixed(1),+rms(voice).toFixed(1),+rms(background).toFixed(1),+peak.toFixed(4),s.cabin?.combat?.ammo])
  }
  if(fire)hold(false)
  return {rows,rate:__ear.ctx.sampleRate,ducks:__ear.ducks}
 },{seconds,gun,flat:title==='flat'})
 const active=rows.filter(r=>r[3]>-36)
 const mid=v=>v.sort((a,b)=>a-b)[Math.floor(v.length/2)]
 const ammo=rows.map(r=>r[6]).filter(Number.isFinite)
 const shots=ammo.reduce((count,r,i)=>count+(i?Math.max(0,ammo[i-1]-r):0),0)
 if(gun){assert(shots>=16,'pump sample requires actual shots, got '+shots);assert(ducks>0)}
 const summary={rate,shots,ducks,ids:[...new Set(rows.map(r=>r[1]).filter(Boolean))],windows:rows.length,active:active.length,peak:Math.max(...rows.map(r=>r[5])),median:mid(rows.map(r=>r[2])),voice:mid(active.map(r=>r[3])),background:mid(active.map(r=>r[4])),lead:mid(active.map(r=>+(r[3]-r[4]).toFixed(1)))}
 all[title]={summary,rows};console.log(title,JSON.stringify(summary))
 fs.writeFileSync(dir+'/audio.json',JSON.stringify(all))
 if(!active.length)console.log(title,'NO SPEECH',JSON.stringify(await p.evaluate(()=>__record())))
}
const has=k=>!opt('scene')||opt('scene').split(',').includes(k)
try{
 if(has('cabin')){
  await click('#start');await frame(2120);await key('KeyE');await frame(450)
  assert.equal((await state()).cabin.act,'log')
  await frame(23750)
  await take('cabin',6.1)
 }
 if(has('intro')){
  await select('jia55');await take('intro',7.6)
 }
 if(has('pump')){
  for(const id of (args.includes('ab')?['flat','pump']:['pump'])){
   await select('pump');await frame(5630);assert.equal((await state()).cabin.act,'raid')
   await take(id,6.5,true)
  }
 }
 if(has('name')){
  await select('r9');await take('name',6.11)
 }
 if(has('ending')){
  await select('end55');await frame(8800)
  await take('ending',15.3)
 }
 const valid=Object.values(all).every(t=>t.summary.active>3&&t.summary.peak>0&&t.summary.peak<1.0)
 console.log('CHECK speech and post-compressor peaks',valid)
 assert(valid)
}finally{await dispose()}
