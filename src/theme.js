// 一个人去流浪 · Alone in Orbit. D minor, 80 BPM, 32 bars.
// Scheduled on the audio clock. Paused time never advances the arrangement.
export function theme(ctx,output){
 const bus=ctx.createGain(),pad=ctx.createGain(),beat=ctx.createGain()
 const delay=ctx.createDelay(1),echo=ctx.createGain(),feedback=ctx.createGain(),high=ctx.createBiquadFilter()
 delay.delayTime.value=.5625;echo.gain.value=.24;feedback.gain.value=.37
 high.frequency.value=3200
 pad.connect(bus);pad.connect(delay);delay.connect(high);high.connect(echo).connect(bus)
 high.connect(feedback).connect(delay);beat.connect(bus);bus.connect(output)
 bus.gain.value=.001;beat.gain.value=.4
 const hz=n=>440*2**((n-69)/12)
 const waves=[
  [38,45,50,53,57,64],[34,41,50,53,57,60],
  [29,41,48,52,57,60],[36,43,48,52,55,62],
  [31,43,50,53,58,62],[33,45,52,55,57,61],
  [38,45,50,53,57,62],[36,43,48,50,55,60]
 ]
 const chart=[0,1,2,7,0,4,1,5,0,1,2,3,4,1,5,5,1,3,6,0,4,1,3,5,0,1,2,7,4,5,6,0]
 // Each line spans two bars, played on the glass voice.
 const lead=[
 [[0,69,3],[3,72,1],[4,76,1.5],[5.5,74,2.5]],
 [[1,69,2],[3,65,1],[4,67,3]],
 [[0,62,1.5],[1.5,65,.5],[2,69,2],[5,70,1],[6,67,2]],
 [[0,65,2],[2,64,2],[4,61,3]],
 [[0,74,2],[2,76,1],[3,77,1],[4,81,2],[7,79,1]],
 [[0,77,1.5],[1.5,76,1.5],[3,72,1],[4,74,3]],
 [[0,70,2],[2,69,1],[3,67,1],[4,65,2],[6,62,2]],
 [[0,64,3],[3,65,1],[4,64,1],[5,61,2.5]],
 [[0,65,2],[2,69,2],[4,72,1.5],[5.5,67,2]],
 [[0,69,2],[2,74,3],[5,72,1],[6,69,1],[7,65,1]],
 [[0,67,1.5],[1.5,70,.5],[2,74,2],[4,77,3]],
 [[0,76,1],[1,72,1],[2,67,2],[4,69,1],[5,73,2.5]],
 [[0,81,2.5],[2.5,79,.5],[3,76,1],[4,77,2],[6,74,2]],
 [[0,72,1.5],[1.5,69,1.5],[3,65,1],[4,67,3]],
 [[0,70,2],[2,67,2],[4,64,2],[6,61,2]],
 [[0,62,4],[4,69,1],[5,64,1],[6,62,2]]
 ]
 let active=new Set()
 function note(dest,t,f,len,vol,pan,kind='sine',attack=.012,end=0){
  const o=ctx.createOscillator(),g=ctx.createGain(),p=ctx.createStereoPanner()
  o.type=kind;o.frequency.value=f
  if(end){o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+len*.43)}
  g.gain.setValueAtTime(.00001,t);g.gain.linearRampToValueAtTime(vol,t+attack)
  g.gain.exponentialRampToValueAtTime(.00001,t+len)
  p.pan.value=pan;o.connect(g).connect(p).connect(dest)
  active.add(o);o.onended=()=>active.delete(o);o.start(t);o.stop(t+len+.01)
 }
 function glass(t,n,d,v){
  const f=hz(n)
  note(pad,t,f,d*.82+1.78,.091*v,-.12,'sine',.028)
  note(pad,t+.014,f*1.002,d*.72+1.37,.054*v,.34,'triangle',.124)
  note(pad,t,f*2.003,1.05,.023*v,.48)
  note(pad,t,f*3.011,.62,.012*v,-.58)
 }
 function bar(k,t){
  k=k%32
  const chord=waves[chart[k]],energy=k<4?.26:k<8?.49:k<16?.78:k<24?1:k<30?.68:.12
  chord.forEach((n,i)=>{
   const f=hz(n),vol=i===0?.138:i===1?.07:.037
   note(pad,t,f,5.8,vol,i%2?.32:-.32,'sine',.48+i*.13)
   if(i>1)note(pad,t+.045,f*.996,5.1,vol*.57,i%2?-.69:.69,'triangle',.9)
  })
  for(let [at,n,d] of lead[k>>1])if((at>=4)===(k%2===1))glass(t+.75*(at%4),n,d,.91)
  if(k>2&&k<31){
   const arp=[1,3,4,2,5,4,3,2]
   for(let i=0;i<8;i++){
    const start=t+i*.375
    note(pad,start,hz(chord[arp[i]]+12),.88,.044*energy,i%2?.6:-.6,'triangle')
    if(i===0||i===4||energy>.7&&i===7){
     note(beat,start,136,.56,.26*energy,0,'sine',.006,43)
     note(beat,start,hz(chord[0]),.66,.127*energy,0,'triangle')
    }
    if(i%2)for(let f of [3261,4877,6718])note(beat,start,f,.098,.014*energy,i===3?-.5:.46,'sine',.002,f*.72)
    if((i===2||i===6)&&energy>.6)for(let f of [184,278,811])note(beat,start,f,.29,.061*energy,-.12,'triangle',.004,f*.48)
   }
  }
 }
 let next=0,k=0,running=false,lastMix='',coda=false
 function stop(){
  if(!running&&!coda)return
  running=coda=false
  const now=ctx.currentTime
  bus.gain.cancelScheduledValues(now);bus.gain.setTargetAtTime(.00001,now,.055)
  for(const o of active)o.stop(now+.22)
  active.clear();lastMix=''
 }
 function play(talk,fight){
  const now=ctx.currentTime
  if(!running){running=true;next=now+.03;lastMix=''}
  const mix=Number(talk)+2*Number(fight)
  if(lastMix!==mix){
   lastMix=mix;bus.gain.setTargetAtTime(talk?.21:fight?.72:.57,now,talk?.065:.52)
   beat.gain.setTargetAtTime(fight?1.12:.48,now,.33)
  }
  if(next<now)next=now+.01
  while(next<now+.34){bar(k++,next);next+=3}
 }
 function departure(){
  stop();coda=true
  const t=ctx.currentTime+.3
  bus.gain.setTargetAtTime(.31,t,.25)
  for(let [a,n,d] of [[0,69,2],[1.3,72,1],[2.44,76,1],[3.2,74,2],[5.1,65,2],[6.3,64,1],[10.65,62,3]])glass(t+a,n,d,1)
  bus.gain.setTargetAtTime(.094,t+6.95,.22)
  bus.gain.setTargetAtTime(.35,t+10.42,.12)
 }
 return {play,stop,departure,bar,preview(){bus.gain.value=.87;beat.gain.value=.88;for(let k=0;k<32;k++)bar(k,k*3)}}
}
