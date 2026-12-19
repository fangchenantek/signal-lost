// One continuous engine bed per AudioContext. No broadband loop or reverb send.
export function engineBed(ctx:BaseAudioContext,master:AudioNode){
 const bus=ctx.createGain(),t=ctx.currentTime
 bus.gain.setValueAtTime(0,t)
 bus.gain.linearRampToValueAtTime(1,t+1.25)
 bus.connect(master)
 for(const [hz,level] of [[46,.0058],[92.17,.0024],[137.91,.0011]]){
  const rotor=ctx.createOscillator(),trim=ctx.createGain()
  rotor.type='sine';rotor.frequency.value=hz
  trim.gain.value=level
  rotor.connect(trim).connect(bus);rotor.start(t)
 }
}
