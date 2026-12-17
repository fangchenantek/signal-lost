// Procedural, mono source with stereo early reflections and the deck's shared reverb.
export function voices(ctx,out,room){
 const rate=32000,bank=new Map(),tau=2*Math.PI
 const {sin,exp,tanh}=Math
 function synth(kind){
  if(bank.has(kind))return bank.get(kind)
  const duration={arc:.56,tempest:.88,ignite:1.16,fall:.46,swap:.22,idle:2}[kind]
  const b=ctx.createBuffer(2,Math.round(rate*duration),rate)
  let seed=7166,lo=0,mid=0,hi=0,a=0,beta=0,glint=0,peak=0
  const dry=new Float32Array(b.length)
  for(let i=0;i<b.length;i++){
   const t=i/rate,d=t-.19,n=(seed=Math.imul(seed,1664525)+1013904223|0)/2147483648
   lo+=.038*(n-lo);mid+=.21*(n-mid);hi+=.78*(n-hi)
   const bass=lo*6,body=(mid-lo)*3,air=hi-mid
   let v=0
   if(kind==='arc'){
    a+=tau*(93+540*exp(-t*22)+1530*exp(-t*107))/rate
    beta+=tau*(53+188*exp(-t*60))/rate
    glint+=tau*(361+1147*exp(-t*15))/rate
    v=.73*sin(beta)*exp(-t*17)+.53*sin(a+2.4*exp(-t*24)*sin(a*1.34))*exp(-t*15)
     +(.48*air+.35*body)*exp(-t*38)+.135*sin(a*2.013+.4*sin(45*t))*exp(-t*9)
     +.105*sin(tau*(242*t+10*(1-exp(-t*28))))*exp(-t*8)
     +.18*sin(glint+.75*sin(glint*1.49))*exp(-t*10)
     +.079*sin(glint*.494+.21*body)*exp(-t*6)
   }else if(kind==='tempest'){
    a+=tau*(45+160*exp(-t*51)+28*exp(-t*9))/rate
    const k=t-.083
    v=(.77*body+.58*air)*exp(-t*43)+(.74*sin(a)+.38*bass)*exp(-t*10)
      +.52*body*exp(-t*18)+.18*sin(2.42*a+.34*body)*exp(-t*12)
      +.061*(sin(4134*t)+sin(6178*t))*exp(-t*7)
      +.27*bass*exp(-t*6.5)+.083*sin(a*1.45)*exp(-t*5.1)
      +(k>0?(.34*air+.25*body)*exp(-k*83)+.045*sin(9734*k)*exp(-k*10):0)
   }else if(kind==='idle'){
    v=(.58*sin(tau*85*t)+.31*sin(tau*170*t+.6*sin(tau*4*t))+.2*sin(tau*172*t)+.11*sin(tau*340*t))*(.93+.07*sin(tau*6*t))
   }else if(kind==='ignite'){
    const rise=Math.min(t/.19,1),u=Math.max(0,d)
    a+=tau*(85+rise**2*(344*exp(-u*13)+84*exp(-u*4)))/rate
    glint+=tau*(107+rise**1.6*(547+190*(1-exp(-u*14))))/rate
    beta+=tau*(45+136*exp(-u*31))/rate
    v=(.13*sin(a+.81*sin(2.03*a))+.11*sin(2*a)+.27*air+.26*body)*(.18+.82*rise)*exp(-u*13)
      +.42*(air+body)*exp(-t*77)
      +(d>0?.71*sin(beta)*exp(-u*11)+(.47*bass+.27*air)*exp(-u*12)
      +.37*sin(a+1.8*sin(.5*a))*exp(-u*4.3)+.15*sin(2*a+.6*sin(37*t))*exp(-u*3.8):0)
      +rise*(.145*sin(glint+.62*sin(.5*glint))+.065*sin(1.498*glint))*exp(-u*5.9)
      +rise*rise*(.22*bass+.09*body+.08*air)*exp(-u*4.65)
      +rise*.20*sin(85*tau*t+1.7*sin(170*tau*t))*exp(-u*2.64)
      +rise**3*(.21*sin(a*1.99+.5*body+1.1*sin(29*t))+.14*sin(a*3.01+.2*air+.83*sin(t*45)))*exp(-u*3.08)
   }else if(kind==='swap'){
    v=(.66*body+.26*air+sin(1862*t))*exp(-t*48)
      +(t>.094?(.42*air+.53*body+sin(1007*t))*exp(-(t-.094)*54):0)
   }else{
    a+=tau*(42+176*exp(-t*10))/rate
    v=(sin(a+1.5*sin(2*a))+.92*body+.62*bass+.53*air)*exp(-t*10)
   }
   dry[i]=kind==='idle'?v:tanh(1.5*v)*Math.min(1,t*920,(duration-t)*23)
  }
  for(let ch=0;ch<2;ch++){
   const data=b.getChannelData(ch)
   for(let i=0;i<b.length;i++){
    const sample=dry[i]+(kind==='idle'?0:.18*(dry[i-(ch?926:651)]||0)+.11*(dry[i-(ch?2045:2428)]||0)+.103*(dry[i-(ch?4265:3656)]||0)+.049*(dry[i-(ch?5977:6534)]||0))
    data[i]=sample;peak=Math.max(peak,Math.abs(sample))
   }
  }
  for(let ch=0;ch<2;ch++){const data=b.getChannelData(ch);for(let i=0;i<b.length;i++)data[i]/=peak}
  bank.set(kind,b);return b
 }
 function play(kind,amp,detune=0){
  const src=ctx.createBufferSource(),env=ctx.createGain()
  src.buffer=synth(kind);src.loop=kind==='idle'
  src.detune.value=detune;env.gain.value=amp
  src.connect(env).connect(out)
  if(room&&!src.loop)env.connect(room)
  src.start()
  return ()=>{const t=ctx.currentTime;env.gain.setTargetAtTime(0,t,.011);src.stop(t+.066)}
 }
 let stop=null,hum=null
 return {
  pulse(){play('arc',.45,Math.random()*84-42)},
  tempest(){play('tempest',.56,Math.random()*106-53)},
  draw(on){
   stop?.();stop=null
   if(on)stop=play('ignite',.51)
   else if(hum)play('fall',.225)
   else play('swap',.108)
  },
  bladeActive(active){
   if(active&&!hum)hum=play('idle',.056)
   if(!active){hum?.();hum=null;stop?.();stop=null}
  }
 }
}
