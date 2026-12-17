// Same signal path in the game and listening comparison. Distress flutter is
// indexed to the original line clock, so pausing does not restart the effect.
export function downlink(ctx,node,out,offset=0,urgent=false){
 const eq=(type,hz,q,db=0)=>{
  const b=ctx.createBiquadFilter()
  b.type=type;b.frequency.value=hz;b.Q.value=q;b.gain.value=db
  return b
 }
 const gate=ctx.createGain(),now=ctx.currentTime
 const base=urgent?1.06:1.02
 gate.gain.setValueAtTime(base,now)
 if(urgent)for(const mark of [.31,1.39,1.435,3.07]){
  if(mark<offset)continue
  const t=now+mark-offset
  gate.gain.setValueAtTime(base,t)
  gate.gain.linearRampToValueAtTime(.43,t+.006)
  gate.gain.linearRampToValueAtTime(base,t+.026)
 }
 const air=ctx.createBuffer(1,Math.round(.115*ctx.sampleRate),ctx.sampleRate)
 const samples=air.getChannelData(0)
 for(let i=0;i<samples.length;i++){
  const phase=i/samples.length
  samples[i]=(Math.random()-.5)*(urgent?.067:.032)*Math.sin(phase*Math.PI)*Math.exp(-phase*3.5)
 }
 // A brief squelch when the channel opens. Route through the same filters.
 const input=ctx.createGain()
 node.connect(input)
 if(!offset){
  const click=ctx.createBufferSource()
  click.buffer=air;click.connect(input);click.start()
 }
 input.connect(eq('highpass',urgent?295:205,.66))
  .connect(eq('peaking',2100,1.1,urgent?2.8:1.6))
  .connect(eq('lowpass',urgent?3870:5350,.69))
  .connect(gate).connect(out)
}
