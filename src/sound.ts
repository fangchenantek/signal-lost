import {voices} from './score27'
import * as T from 'three'
// All sounds come from a short noise bank and envelopes. Camera space is -Z forward.
export function ambience(ctx,master,cam){
 const buf=ctx.createBuffer(1,ctx.sampleRate*1.7,ctx.sampleRate)
 const data=buf.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 const echo=ctx.createConvolver(),ir=ctx.createBuffer(2,ctx.sampleRate*1.34,ctx.sampleRate)
 for(let ch=0;ch<2;ch++){
  const a=ir.getChannelData(ch)
  for(let i=900;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length)**4
 }
 echo.buffer=ir;const room=ctx.createGain();room.gain.value=.31;echo.connect(room).connect(master)
 const listener=new T.Vector3()
 function layer(at,frequency,end,len,amp,q=1,type='bandpass',delay=0){
  const t=ctx.currentTime+delay,s=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),env=ctx.createGain()
  s.buffer=buf
  filter.type=type;filter.Q.value=q
  filter.frequency.setValueAtTime(frequency,t);filter.frequency.exponentialRampToValueAtTime(end,t+len)
  env.gain.setValueAtTime(.001,t);env.gain.linearRampToValueAtTime(amp,t+.007);env.gain.exponentialRampToValueAtTime(.0001,t+len)
  s.connect(filter).connect(env)
  let output=env
  if(at){
   cam.worldToLocal(listener.copy(at))
   const p=ctx.createPanner()
   p.panningModel='equalpower';p.refDistance=2.8;p.rolloffFactor=.82
   p.positionX.value=listener.x;p.positionY.value=listener.y;p.positionZ.value=listener.z
   env.connect(p);output=p
  }
  output.connect(master);output.connect(echo);s.start(t,0,len)
 }
 // Pitch contour and throat modulation share the same room send as the claws.
 function voice(at,delay,f,peak,end,len,vol,throat=0){
  const t=ctx.currentTime+delay,o=ctx.createOscillator(),amp=ctx.createGain(),pan=ctx.createStereoPanner()
  o.type=throat?'sawtooth':'sine'
  o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(peak,t+len*.32);o.frequency.exponentialRampToValueAtTime(end,t+len)
  if(at){
   cam.worldToLocal(listener.copy(at))
   pan.pan.value=listener.x/Math.max(1,listener.length())
   vol*=Math.min(1,3.9/Math.max(1,listener.length()))
  }
  amp.gain.setValueAtTime(.0001,t);amp.gain.linearRampToValueAtTime(vol,t+len*.11);amp.gain.linearRampToValueAtTime(vol*.81,t+len*.56);amp.gain.exponentialRampToValueAtTime(.0001,t+len)
  if(throat){
   const m=ctx.createOscillator(),depth=ctx.createGain(),filter=ctx.createBiquadFilter()
   m.frequency.setValueAtTime(throat,t);m.frequency.linearRampToValueAtTime(throat*.48,t+len)
   depth.gain.value=f*.43;m.connect(depth).connect(o.frequency);m.start(t);m.stop(t+len)
   filter.type='lowpass';filter.Q.value=3;filter.frequency.setValueAtTime(peak*5,t);filter.frequency.exponentialRampToValueAtTime(end*4,t+len)
   o.connect(filter).connect(amp)
  }else o.connect(amp)
  amp.connect(pan);pan.connect(master);pan.connect(echo);o.start(t);o.stop(t+len)
 }
 let lastCall=-10,lastClaw=-10
 return {
  ...voices(ctx,master,echo),
  slash(contact){
   if(contact){voice(null,0,408,131,41,.26,.21,42);layer(null,3600,130,.23,.43,2);return}
   voice(null,0,82,254,63,.395,.155,24)
   voice(null,.028,180,511,115,.29,.048)
   layer(null,682,4520,.27,.49,1.4);layer(null,2600,155,.3,.65,1.6,'bandpass',.064)
  },
  alarm(kind){
   const pattern=kind==='core'?[[0,184,415,.74],[.84,184,415,.74],[1.68,184,415,.74]]:
    kind==='evac'?[[0,659,659,.21],[.27,880,880,.23],[.68,659,659,.21],[.95,880,880,.23]]:
    kind==='lift'?[[0,539,493,.24],[.47,539,493,.24],[.94,539,493,.24]]:
    [[0,422,764,.52],[.55,764,422,.58],[1.23,422,764,.52],[1.78,764,422,.58]]
   for(let [d,f,h,l] of pattern){
    voice(null,d,f,h,h,l,.054);voice(null,d,f*2.013,h*2.013,h*2.013,l,.016)
    layer(null,1500,530,.12,.057,2,'bandpass',d)
   }
  },
  leak(at,k){layer(at,4300,1700,.72,.095*k,1.12);layer(at,450,330,.58,.05*k,.82)},
  launch(){layer(null,235,48,3.24,.44,1.6,'lowpass');layer(null,3400,260,2.4,.21,1.1)},
  hoist(at){layer(at,71,321,1.94,1.8,7);layer(at,1760,247,2.05,.78,4);layer(at,350,56,.44,1.7,2)},
  door(at){layer(at,1180,160,1.34,.34);layer(at,285,48,1.26,.71,3)},
  crack(at){layer(at,3500,650,.24,.3,2);layer(at,730,83,.51,.48,1.5)},
  scuttle(at,heavy=false){
   if(ctx.currentTime-lastClaw<.046)return
   lastClaw=ctx.currentTime
   const k=(heavy?.72:1)*(.9+Math.random()*.21)
   layer(at,5320*k,1310,.071,.32,2.1)
   layer(at,2110*k,624,.118,.24,5,'bandpass',.026)
   layer(at,627*k,126,.18,heavy?.42:.25,2,'bandpass',.013)
   layer(at,4700*k,1740,.094,.18,1.9,'bandpass',.074)
   voice(at,.002,1290*k,870*k,619,.082,.039)
  },
  cry(at,kind='alert',heavy=false){
   if(ctx.currentTime-lastCall<.15&&kind!=='fall')return
   lastCall=ctx.currentTime
   const k=(heavy?.62:1)*(.9+Math.random()*.2),l=kind==='fall'?1.13:kind==='strike'?.45:.89
   const f=kind==='fall'?345:kind==='strike'?176:98,h=kind==='fall'?210:kind==='strike'?545:383
   voice(at,0,f*k,h*k,61*k,l,.133,46*k)
   voice(at,.043,f*k*.49,h*k*.48,39*k,l*1.1,.148,29*k)
   layer(at,h*5,254,l,.48,3);layer(at,760,118,l*1.1,.51,2)
   if(kind!=='fall')layer(at,3700,1320,l*.56,.24,3,'bandpass',l*.22)
  },
  spark(at){layer(at,5200,1160,.18,.25,2)},
  step(){layer(null,680,160,.17,.16);layer(null,168,57,.26,.28,1.2);layer(null,3190,880,.107,.074,2.8)},
  scan(){layer(null,310,6200,.94,.12,3)}
 }
}
