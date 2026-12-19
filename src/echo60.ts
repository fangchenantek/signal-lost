// Telemetry uses simulation seconds everywhere, including the duplicated sound.
// The horizontal axis runs from the past at left to "now" at the right edge.
export const echoTiming = {delay:.184, frequency:.91, unplug:5.5, assist:8.22, confirm:9, exit:19}
const {delay,frequency,unplug,assist,confirm}=echoTiming
const clamp=(x:number)=>Math.max(0,Math.min(1,x))
const ease=(x:number)=>clamp(x)**2*(3-2*clamp(x))
const teal='#70f8e7',ember='#ffa46c',white='#def6ff',dim='#89b8cc'
const px=206
export function trace60(seconds:number,copy=false){
 const time=seconds-(copy?delay:0)
 const a=time*frequency
 const p=a-Math.floor(a)
 return 56*Math.exp(-((p-.412)**2)*1221)-23*Math.exp(-((p-.463)**2)*921)+10*Math.exp(-((p-.68)**2)*181)
}
export function echoInstrument(tone){
 let source='',compareAt=-1,ack=false
 function reset(){source='';compareAt=-1;ack=false}
 function compare(u:number,who='pilot'){
  if(compareAt>=0||u<unplug||u>=confirm)return false
  compareAt=u;source=who
  tone(534,.15,1008,.047,'triangle')
  return true
 }
 function tick(u,dt,film){
  if(u>=assist&&compareAt<0)compare(u,film?'film':'crew')
  const hit=(lag:number)=>Math.floor((u-lag)*frequency-.412)>Math.floor((u-dt-lag)*frequency-.412)
  if(hit(0)&&u<unplug)tone(98,.18,38,.085)
  if(hit(delay))tone(147,.144,48,.074)
  if(!ack&&compareAt>=0&&u-compareAt>=.56){
   ack=true;tone(894,.23,709,.05,'triangle');tone(447,.23,532,.04,'triangle')
  }
 }
 function paint(c:CanvasRenderingContext2D,u,film,msg){
  const lost=u>=unplug, overlay=compareAt>=0
  const amount=overlay?ease((u-compareAt)/.56):0
  const left=45,right=755
  function text(s,x,y,size=22,color=white,width=1031-x){
   c.fillStyle=color;c.font='600 '+size+'px "Consolas","Microsoft YaHei",sans-serif'
   c.fillText(s,x,y,width)
  }
  c.save()
  const bg=c.createLinearGradient(0,10,0,454);bg.addColorStop(0,'#0c2f40');bg.addColorStop(1,'#03131f')
  c.fillStyle=bg;c.fillRect(12,12,1056,516)
  text('NE   /   09      •      BIO TELEMETRY',44,57,23,dim)
  text('X–07    /    '+(lost?'ISOLATED':'LINKED'),790,57,21,lost?ember:teal)
  c.fillStyle='#83d8ed33';c.fillRect(44,77,990,2)
  c.fillStyle='#031624';c.fillRect(left,96,right-left,257)
  for(let x=left;x<right;x+=22){c.fillStyle='#75cde21a';c.fillRect(x,96,1,257)}
  for(let y=98;y<353;y+=21){c.fillStyle='#75cde21a';c.fillRect(left,y,right-left,1)}
  c.fillStyle='#85c4d144';c.fillRect(775,97,1,257)
  function wave(y,lag,color,flat=false,ghost=false){
   c.save();c.lineWidth=ghost?2.2:3.7;c.strokeStyle=color;c.lineJoin='round'
   c.beginPath()
   for(let x=left;x<=right;x++){
    const a=u+(x-right)/px-lag
    c.lineTo(x,y-(flat?0:trace60(a)))
   }
   if(ghost)c.setLineDash([6,5])
   else {c.shadowColor=color;c.shadowBlur=7}
   c.stroke()
   if(!ghost){c.fillStyle=color;c.beginPath();c.arc(right,y-(flat?0:trace60(u-lag)),5,0,7);c.fill()}
   c.restore()
  }
  wave(180,0,lost?'#597c89':teal,lost)
  wave(309,delay,ember)
  if(overlay){
   // The retained line shows what the sensor read before disconnection.
   wave(180,0,'#8cfaedb0',false,true)
   wave(309,delay*amount,'#b7fff8',false,true)
   const peak=(Math.floor(u*frequency-.412-.417)+.412)/frequency
   const x=right+(peak-u)*px
   c.strokeStyle=teal;c.lineWidth=1.65;c.beginPath()
   c.moveTo(x,135);c.lineTo(x,218);c.lineTo(x+delay*px,218);c.lineTo(x+delay*px,258);c.stroke()
   if(ack)text('+184 ms',x-107,226,21,white,102)
  }
  c.fillStyle='#061724ef';c.fillRect(46,96,319,37);c.fillRect(46,227,207,36)
  text(lost?'09   /   传感器已摘下':'09   /   SENSOR     55 BPM',58,122,21,lost?dim:teal,293)
  text('X–07   /   SIGNAL',58,252,18,ember)
  // Place the live feed inside the console, leaving both tracks unobscured.
  const screen=document.getElementById('feed58')
  if(screen&&!screen.hidden){
   const face=screen.querySelector('canvas')
   c.drawImage(face,0,19,416,245,800,91,231,136)
   c.fillStyle='#00101cbb';c.fillRect(800,198,231,29)
   c.fillStyle=teal;c.fillRect(808,207,9,9)
   text(screen.querySelector('strong').textContent,829,219,18,white,195)
  }else{
   text(lost?'传感器已摘下':'九号信标',802,129,23,dim)
   text(lost?'OFFLINE':'55 BPM',802,177,38,lost?'#96adbc':teal)
  }
  text(overlay?'07-A   /   REF':'X–07   /   RX',802,254,20,ember)
  if(ack)text('+184 ms',802,306,41,ember)
  else if(lost){
   c.fillStyle=overlay?'#0c5360':'#733c25';c.fillRect(800,265,231,66)
   c.strokeStyle=overlay?teal:ember;c.strokeRect(800,265,231,66)
   text(overlay?'比对中':film?'07-A':'E   比对玻片',816,306,26,white,197)
   if(overlay){c.fillStyle=teal;c.fillRect(800,328,231*amount,4)}
  }else text('LIVE',802,306,40,ember)
  text(msg(u<5?'wave1':u<9?'wave2':u<14?'wave3':'wave4'),45,423,31,white)
  if(ack){
   text(u<11?'07-A    /    波形吻合':'10 BEACONS    /    11 PULSES',45,489,21,teal)
   text(u<11?(source==='pilot'?'手动比对':'自动比对'):'LAB   →   RETURN AIR   →   D–02',593,489,21,ember)
  }else text(lost&&!film&&!overlay?'按 E 或单击调出玻片记录':'NEW EARTH       /       QUARANTINE  CHANNEL',45,489,21,dim)
  c.restore()
 }
 return {reset,compare,tick,paint,get tap(){return compareAt},get aligned(){return ack},
  text:()=>({source,compareAt,aligned:ack,lag:ack?delay:null})}
}

// A small repeat of the same readout on the isolation panels. The last
// return line drops to zero only once the physical seal has closed.
export function isolationTrace(c,u,i){
 const last=i===2
 const fade=last?1-ease((u-3.05)/.22):1
 c.save()
 c.fillStyle='#052032';c.fillRect(425,22,590,62)
 c.lineWidth=3;c.strokeStyle=fade?ember:teal;c.beginPath()
 for(let x=432;x<=811;x++)c.lineTo(x,62-trace60(u+(x-810)/135,true)*.49*fade)
 c.stroke()
 c.fillStyle=fade?ember:teal;c.font='bold 24px Consolas'
 c.fillText(fade?'+184 ms':'0    /    CLEAR',841,63,157)
 c.restore()
}
