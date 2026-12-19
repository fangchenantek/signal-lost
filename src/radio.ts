import {downlink} from './link47'
import channels from './channels47.json'
import baseVoice from './recordings.opus.json'
import {decodeVoices} from './decode45'
import cabinVoice from './clips31.opus.json'
import englishAudio from './locale/voice.en.json'
const clips={...baseVoice,...cabinVoice}
if(document.documentElement.lang==='en'){
 for(const [id,clip] of Object.entries(clips)){
  if(englishAudio[id]) clip[3]=englishAudio[id]
 }
}
let sounds
export async function prepareVoices(){
 sounds=await decodeVoices(clips)
 if([...sounds.values()].some(clip=>clip.silent)){
  const message=document.getElementById('codec60')
  message.textContent='部分语音无法播放，已保留字幕。建议用新版 Chrome 或 Edge。'
  message.hidden=false
 }
}
export function radio(ctx,out,voice=(on:boolean)=>{}){
 const sub=document.getElementById('sub'),speaker=document.getElementById('speaker'),words=document.getElementById('words')
 const mix=ctx.createGain(),lo=ctx.createBiquadFilter(),hi=ctx.createBiquadFilter(),compress=ctx.createDynamicsCompressor()
 lo.type='highpass';lo.frequency.value=85;hi.frequency.value=9850
 compress.threshold.value=-21;compress.ratio.value=3;mix.gain.value=1.12
 lo.connect(hi).connect(compress).connect(mix).connect(out)
 // An intercepted conversation must not stop the public address source.
 const pa=ctx.createGain(),filter=ctx.createBiquadFilter()
 filter.type='bandpass';filter.frequency.value=1670;filter.Q.value=.65
 filter.connect(pa).connect(out);pa.gain.value=0
 let air=null,report='',age=0,level=0,length=0
 function duck(v){
  if(v===level)return
  level=v;pa.gain.setTargetAtTime(v,ctx.currentTime,v<pa.gain.value?.066:.22)
 }
 const broadcast={
  get id(){return report},get gain(){return pa.gain.value},
  play(id){
   const clip=sounds.get(id)
   if(!clip||report)return false
   const a=ctx.createBufferSource()
   air=a;report=id;age=0;length=clip.buf.duration/clip.speed
   a.buffer=clip.buf;a.playbackRate.value=clip.speed;a.connect(filter)
   a.onended=()=>{if(a===air){air=null;report='';duck(0)}}
   duck(.81);a.start();return true
  },
  tick(dt){if(report&&(age+=dt)>length+.15)this.clear()},
  duck(low){duck(report?(low?.122:.81):0)},
  clear(){
   if(air){air.onended=null;air.stop(ctx.currentTime+.18)}
   air=null;report='';duck(0)
  }
 }
 let node,key='',elapsed=0,paused=false,resumeHidden=false
 function silence(){
  node?.stop();node=null
 }
 function clear(){
  if(key)voice(false)
  silence();key='';sub.hidden=true;paused=false
 }
 function play(id,offset=0){
  clear()
  const clip=sounds.get(id)
  if(!clip||offset*clip.speed>=clip.buf.duration)return
  key=id;elapsed=offset
  speaker.textContent=id==='distress'||id==='mayday'?'应急广播':['舰载系统','老方','佳佳','夏天明','老夏'][clip.role]
  speaker.style.color=clip.role?'#ffb36b':'#86ecff'
  words.textContent=clip.words;sub.hidden=false
  node=ctx.createBufferSource();node.buffer=clip.buf;node.playbackRate.value=clip.speed;if(clip.role===0){
   const band=ctx.createBiquadFilter();band.type='bandpass';band.frequency.value=1520;band.Q.value=id==='distress'||id==='mayday'?1.6:.53
   node.connect(band).connect(lo)
  }else if(clip.role===1){
   const bass=ctx.createBiquadFilter();bass.type='lowshelf';bass.frequency.value=335;bass.gain.value=1.2
   node.connect(bass).connect(lo)
  }else if(id==='power35'){
   const band=ctx.createBiquadFilter();band.type='lowpass';band.frequency.value=1180
   node.connect(band).connect(lo)
  }else if(channels[id])downlink(ctx,node,lo,offset,channels[id]===2)
  else node.connect(lo)
  voice(!clip.silent);node.start(0,offset*clip.speed)
 }
 // Interception panels, the pod and credits supply their own captions.
 // Preserve that choice across a pause even when the voice is restarted.
 function pause(){if(!paused)resumeHidden=sub.hidden;paused=true;silence();sub.hidden=true}
 function resume(){
  if(paused&&key){
   play(key,elapsed)
   if(resumeHidden)sub.hidden=true
  }
  paused=false
 }
 function tick(dt){
  if(!key||paused)return
  elapsed+=dt
  if(elapsed>sounds.get(key).buf.duration/sounds.get(key).speed+.24)clear()
 }
 // Symmetric 60 ms window on the same PCM as the subtitle clock.
 function mouth(){
  const clip=sounds.get(key)
  if(!clip||paused)return 0
  const {buf}=clip,x=buf.getChannelData(0),mid=Math.floor(elapsed*buf.sampleRate),window=Math.round(.03*buf.sampleRate)
  let energy=0
  for(let j=Math.max(0,mid-window);j<Math.min(x.length,mid+window);j+=4)energy+=x[j]*x[j]
  return Math.min(1,Math.sqrt(energy*2/window)*7.4)
 }
 return {broadcast,get role(){return sounds.get(key)?.role},get level(){return mouth()},get mouth(){return sounds.get(key)?.role===2?mouth():0},get jia(){return sounds.get(key)?.role===2},get elapsed(){return elapsed},play,tick,clear,pause,resume,get key(){return key}}
}
