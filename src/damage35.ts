import * as T from 'three'
import {at,bevel,black,steel,lamp,flatten} from './atelier'
import {box,glow} from './art'
import words from './lines31.json'
const P=Math.PI
export function alarms(ui,ac,master,comms,front=false){
 const panel=document.createElement('div')
 const pa=comms.broadcast
 panel.id=front?'deck54':'dc35';panel.hidden=true;ui.append(panel)
 panel.innerHTML='<b>◈　损管广播　 /　 DC–04</b><span></span>'
 const bus=ac.createGain(),lights=[]
 bus.gain.value=0;bus.connect(master)
 function prepare(deck,upper){
  const stations=upper?[[15,10.71,-3.42,0],[18,10.88,8.91,P],[22.36,10.91,-8.68,-P/2],[32,11.13,-6.27,P],[48.79,11.01,-6.6,P],[58.8,11.51,-30.63,0],[68.8,11.01,-6.6,P],[81.49,11.89,-8.7,-P/2],[86.39,11.63,-11.91,P/2],[86.39,11.63,-5.49,P/2],[91.9,11.91,-15.05,0],[91.9,11.91,-2.35,P],[98.96,11.791,-10.88,-P/2],[98.96,11.791,-6.52,-P/2],[95.57,10.96,-15.01,0],[95.57,10.96,-2.39,P]]:
   [[2.47,2.738,-3.42,0],[-1.61,2.743,3.37,P],[7.99,2.681,.861,P],[11.24,2.52,-1.25,-P/2],[0,3.07,4.32,0]]
  for(const [x,y,z,rot] of stations){
   const a=at(deck,x,y,z,rot),cage=at(a,0,0,0)
   bevel(cage,black,0,0,0,.769,.208,.123)
   bevel(cage,steel,0,0,.074,.648,.155,.1)
   for(let i=-2;i<=2;i++)box(cage,black,i*.101,0,.17,.017,.133,.021)
   flatten(cage)
   const lens=box(a,'#ee4626',0,0,.134,.546,.095,.065)
   lens.material=lens.material.clone()
   const halo=glow(a,0xff350f,0,0,.204,2.39,.91,.54)
   const l=lamp(a,0xff1e06,0,-.14,.581,3.8,5.81)
   lights.push({lens,halo,l,offset:.072*x+.024*z,power:!upper?3.2:x>82?24:14})
  }
 }
 let next=0,report=0,zone=-1,idx=0,voice='',failed=false
 function ping(start,len,hz,end,vol){
  const o=ac.createOscillator(),g=ac.createGain()
  o.frequency.setValueAtTime(hz,start);o.frequency.exponentialRampToValueAtTime(end,start+len*.82)
  g.gain.setValueAtTime(.00001,start);g.gain.linearRampToValueAtTime(vol,start+.035);g.gain.setValueAtTime(vol*.78,start+len*.63);g.gain.exponentialRampToValueAtTime(.00001,start+len)
  o.connect(g).connect(bus);o.start(start);o.stop(start+len+.03)
 }
 function stop(){
  pa.duck(true)
  panel.hidden=true
 }
 let paused=false
 function pause(){if(paused)return;paused=true;stop();bus.gain.setTargetAtTime(0,ac.currentTime,.08)}
 function reset(){pause();voice='';report=next=idx=0;zone=-1;failed=false}
 function update(t,dt,x,h,act,combat,state,fail,hide){
  paused=false
  const now=ac.currentTime
  const z=front?6:state.sealed34?5:h<4?0:x<23?1:x<42?2:x<82?3:4
  if(z!==zone){
   zone=z;idx=0;next=t+.12;report=t+(z===5?.29:z>=3?.91:1.91)
  }
  const urgent=act==='fly34'&&fail>0
  const free=(!act||act==='view35')&&!combat&&!(state.on&&z===0)
  if(voice&&pa.id!==voice)voice=''
  pa.duck(!free||!!comms.key)
  if(!free)report=Math.max(report,t+.85)
  const cycles=[['hull35','cargo35','leak35'],['med35','leak35','cargo35'],['cargo35','med35','hull35'],['leak35','med35','hull35'],['hull35','drive35','leak35','cargo35','med35'],['lock35','drive35','hull35'],['hull35','cargo35','med35','leak35','drive35']][z]
  if(urgent&&!failed&&!pa.id&&!comms.key){voice='fail35';pa.play(voice)}
  if(!urgent&&free&&t>report&&!comms.key&&!pa.id){
   voice=cycles[idx++%cycles.length];pa.play(voice)
   panel.lastElementChild.textContent=words[voice][1];report=t+(front?21.8:z>=3?12.7:18.4)
  }
  failed=urgent
  panel.hidden=!voice||!!comms.key||hide||!!act&&act!=='view35'||!!combat
  const duck=!!act&&act!=='view35'||!!comms.key||combat
  bus.gain.setTargetAtTime((front?.42:z===0?(state.on?.04:.43):z===4?1:.79)*(duck?.18:1),now,.044)
  if(t>=next&&ac.state==='running'){
   next=t+(front?10.64:z===4?3.61:z===0?9.84:5.69)
   for(let j=0;j<2;j++){
    const a=now+j*.376
    ping(a,.341,j?590:441,j?607:469,.068);ping(a,.336,j?1182:884,j?1214:938,.013)
   }
   if(z<4||Math.floor(t)%3===0)ping(now+.85,1.24,88,26,.116)
  }
  for(const {lens,halo,l,offset,power} of lights){
   const a=(t+offset)%(z===4?1.94:2.618)
   const v=Math.exp(-(((a-.271)*7)**2))+.65*Math.exp(-(((a-.754)*8)**2))
   lens.material.color.setRGB(.132+v,.008+.119*v,.009+.044*v)
   halo.material.opacity=.061+.872*v;l.intensity=.076+power*v
  }
 }
 return {prepare,reset,pause,stop,update,get voice(){return voice}}
}
