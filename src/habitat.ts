import * as T from 'three'
import {box,tube,group,glow,batch,label,texture,V} from './art'
import {casting,strut,pipe} from './industry'
import {weather} from './wreck'
import {rooms} from './layout'
import {finish} from './materials'
const chalk=finish(0xc3cbc8,'paint'),rim=finish(0x526070),rubber=finish(0x14202b),orange=finish(0xbc4a1e,'paint')
const ice='#aff9ff',gold='#ffae5e',white='#f7fbff'
function schematic(heading,id){
 return texture(1024,512,c=>{
  const b=c.createLinearGradient(0,0,1024,512);b.addColorStop(0,'#144055');b.addColorStop(.7,'#05141f');b.addColorStop(1,'#153a53')
  c.fillStyle=b;c.fillRect(0,0,1024,512)
  c.fillStyle='#33718c';for(let x=0;x<1024;x+=18)for(let y=0;y<512;y+=18)c.fillRect(x,y,2,2)
  c.fillStyle='#c8f9ff';c.font='bold 41px monospace';c.fillText(heading,37,64)
  c.fillStyle='#f8ae6a';c.font='bold 37px monospace';c.fillText('0'+id+'   /   09',768,64)
  c.fillStyle='#6cedfc';c.fillRect(32,89,954,3)
  c.save();c.translate(313,296)
  c.strokeStyle='#52c9ec';c.lineWidth=2
  for(let i=0;i<7;i++){
   c.beginPath();c.ellipse(0,0,38+i*32,28+i*21,-.34,0,7);c.stroke()
   c.fillStyle=i===3?'#ff9421':'#99fbff';c.fillRect(-22-i*29,-25-i*7,11,11)
  }
  for(let i=0;i<60;i++){c.rotate(Math.PI/30);c.fillRect(161,0,i%5?4:13,2)}
  c.restore()
  c.font='23px monospace'
  for(let [j,s] of ['CABIN PRESSURE','OXYGEN MIX','LINK QUALITY','POWER BUS','DECK TEMP'].entries()){
   let y=144+j*65;c.fillStyle=ice;c.fillText(s,608,y)
   c.fillText(['101 kPa','21.0 %','87.3 %','28.6 V','19.2 C'][j],862,y)
   for(let k=0;k<39;k++){
    c.fillStyle=k<36-j*3?(j===2?gold:'#4bc6de'):'#215066';c.fillRect(608+9*k,y+9,7,10)
   }
  }
  c.fillStyle='#b5ecfc';c.fillText('TELEMETRY    /    NEW EARTH',604,477)
 })
}
const panels=['ORBITAL TRACK','LIFE SUPPORT','PRESSURE LOCK','CREW STATUS'].map((s,i)=>new T.MeshBasicMaterial({map:schematic(s,i+1)}))
function screen(g,x,y,z,w,m,slope=0){
 const h=w*.5
 casting(g,rubber,x,y,z,w+.16,h+.16,.11,.05).rotation.x=slope
 box(g,m,x,y-.06*Math.sin(slope),z+.061*Math.cos(slope),w,h,1,new T.PlaneGeometry).rotation.x=slope
}
export function station(panel){
 casting(panel,rubber,0,.143,0,1.76,.282,.86,.085)
 for(let s of [-1,1]){
  casting(panel,chalk,s*.648,.72,0,.21,1.31,.72,.072)
  casting(panel,orange,s*.7,1.46,0,.15,.87,.7)
  for(let a of [-1,1]){
   box(panel,ice,s*.7,1.46,a*.36,.03,.52,.018)
   for(let j=0;j<7;j++)box(panel,rim,s*.48,.43+j*.064,a*.298,.15,.036,.04)
   casting(panel,rubber,0,1.029,a*.372,1.4,.124,.33)
   for(let j=0;j<10;j++)box(panel,j===1?gold:j%3?rim:ice,j*.122-.55,1.1,a*.426,.105,.014,.081)
  }
 }
 for(let a of [-1,1])box(panel,panels[2],0,.642,.299*a,.704,.381,1,new T.PlaneGeometry).rotation.y=a===1?0:Math.PI
}
function bulkhead(g,x,z,w,h,base,band,thick=.34){
 const cross=(m,a,b,r,d)=>box(g,m,x+(a[0]+b[0])/2,base+(a[1]+b[1])/2,z,Math.hypot(a[0]-b[0],a[1]-b[1])+.02,r,d).rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0])
 for(let s of [-1,1]){
  const side=(w/2-.24)*s,knee=(w/2-1.41)*s
  const path=[[side-s*.5,.02],[side,.69],[side,h-1.34],[knee,h-.29],[0,h-.29]]
  for(let j=0;j<4;j++){
   cross(rubber,path[j],path[j+1],.44,thick)
   cross(j===0?rim:chalk,path[j],path[j+1],.31,thick+.057)
  }
  for(let f of [-1,1]){
   const q=z+f*(thick*.5+.045)
   strut(g,band,[x+side,h-1.38+base,q],[x+knee,h-.34+base,q],.063,.055)
   box(g,rubber,x+side,base+1.45,q,.31,1.54,.076)
   box(g,ice,x+side,base+1.56,q+f*.043,.078,1.08,.021)
   box(g,orange,x+side,base+.74,q,.36,.18,.06)
  }
 }
 box(g,rubber,x,base+h-.54,z,1.84,.197,thick+.079)
 box(g,white,x,base+h-.65,z,1.46,.047,thick*.83)
}
function tunnel(deck,i){
 let [l,n,r,b]=rooms[i],east=r-l>b-n,span=east?r-l:b-n,w=east?b-n:r-l
 const g=group(deck);g.position.set((l+r)/2,0,(n+b)/2);g.rotation.y=east?Math.PI/2:0
 const base=i===13?4:0,h=i===7||i===8?7.93:4.48
 const count=Math.ceil(span/3.54),step=span/count
 for(let j=0;j<=count;j++){
  const z=-span/2+step*j,gap=i===11&&[16,96,56].some(x=>Math.abs(g.position.x+z-x)<3.5)
  if(!gap&&!(i===6&&Math.abs(z)<2.95))bulkhead(g,0,z,w,h,base,i===12?gold:ice)
  if(j===count)break
  if(i===11&&Math.abs(z+step/2)<4.5)continue
  const center=z+step/2
  for(let s of [-1,1]){
   box(g,rubber,s*1.31,base+h-.04,center,2.656,.2,step)
   box(g,rim,s*.81,base+h-.18,center,1.18,.26,step-.04)
   for(let k=0;k<3;k++)tube(g,k===1?orange:rim,s*(1.49+k*.19),base+h-.45,center,.143,step,.143).rotation.x=1.57
   box(g,ice,s*1.09,base+h-.329,center,.046,.022,step*.68)
   if(i!==11&&!(i===6&&Math.abs(center)<3)){
    const marked=i===6&&j===count-1?weather(chalk,s===1?2:0):(j+i+s)%3===0?weather(chalk,i%4):chalk
    box(g,marked,s*(w/2-.18),base+1.9,center,.094,2.08,step-.4)
    box(g,rubber,s*(w/2-.24),base+1.64,center,.087,.6,step-.52)
    for(let k=0;k<7;k++)box(g,k===0?gold:rim,s*(w/2-.29),base+1.64,center+k*.132-.37,.035,.31,.062)
   }
  }
 }
 batch(g)
 return g
}
export function habitat(deck,lamp){
 const corridors=[6,7,8,11,12,13].map(i=>[tunnel(deck,i),rooms[i]])
 const home=group(deck),hub=group(deck)
 // Concave overhead pressure shell and recessed observation windows
 for(let x of [45.5,48.8,52.46,59.54,63.21,66.5]){
  for(let s of [-1,1]){
   strut(home,rubber,[x,3.21,72+5.78*s],[x,5.97,72+3.11*s],.49,.5)
   strut(home,chalk,[x,3.21,72+5.63*s],[x,5.92,72+2.91*s],.31,.56)
   strut(home,ice,[x,3.53,72+5.19*s],[x,5.69,72+3.039*s],.058,.32)
  }
  box(home,rim,x,5.96,72,.56,.428,6.23)
 }
 for(let s of [-1,1]){
  for(let j=0;j<7;j++){
   const x=46.58+j*3.14
   box(home,rubber,x,4.93,72+s*4.59,3.14,.24,3.956).rotation.x=s*.81
   box(home,rim,x,6.17,72+s*1.51,3.122,.34,3.15)
   box(home,rubber,x,5.93,72+s*2.18,2.73,.232,.72)
   box(home,white,x,5.79,72+s*2.18,2.56,.06,.28)
  }
  for(let x of [49.12,62.88]){
   const display=group(home);display.position.set(x,0,s===1?77.41:66.55);display.rotation.y=s===1?Math.PI:0
   screen(display,0,2.22,0,3.31,panels[x<55?0:1])
   for(let k of [-1,1]){
    screen(display,k*1.002,1.04,.128,1.68,panels[k===1?2:3],-.37)
    casting(display,chalk,2*k,1.77,-.12,.43,3.45,.42)
    box(display,ice,k*2,2.456,.111,.05,1.29,.037)
   }
   box(display,rubber,0,.48,0,4,.88,.48)
   batch(display)
  }
 }
 for(let z of [66.59,69,72,75,77.41]){
  strut(home,chalk,[45.38,.1,z],[45.38,3.6,z],.29,.44)
  strut(home,rim,[45.38,3.6,z],[47.3,6.12,z],.43,.334)
  strut(home,white,[45.66,3.48,z],[46.97,5.17,z],.064,.186)
  box(home,orange,45.38,1.11,z,.55,.33,.45)
 }
 box(home,rubber,45.34,.34,72,.84,.66,12)
 box(home,ice,45.77,.64,72,.028,.055,11.94)
 bulkhead(home,56,66.64,6.47,4.56,0,ice,.54)
 label(home,'01   /   TRANSIT',56,4.213,66.963,2.29,.248)
 for(let s of [-1,1]){
  const x=56+s*3.27
  casting(home,chalk,x,1.8,66.41,.74,3.76,.63)
  for(let j=0;j<8;j++)box(home,j===5?gold:rubber,x,.69+j*.13,66.74,.45,.078,.03)
  lamp(x,3.62,67.52,0x8bc6ff,42)
 }
 batch(home)
 // Transfer hub. The launch rail is carried by a circular navigation gantry.
 for(let k=0;k<3;k++){
  box(hub,k===1?ice:rim,56,8.96+k*.28,38,1,1,1,new T.TorusGeometry(4.64+k*.44,k===1?.045:.174,8,72)).rotation.x=1.571
 }
 for(let j=0;j<36;j++){
  const a=j*Math.PI/18,u=Math.sin(a),v=Math.cos(a)
  box(hub,j%6?chalk:orange,56+u*4.99,9.22,38+v*4.99,.23,.66,1.02).rotation.y=a
  box(hub,j%6?ice:gold,56+u*4.97,8.874,38+v*4.97,.08,.034,.39).rotation.y=a
 }
 for(let s of [-1,1]){
  for(let j=0;j<6;j++){
   const z=31.96+4*j,x=56+12.48*s
   strut(hub,chalk,[x,6.39,z],[x-3.48*s,9.46,z],.58,.44)
   strut(hub,ice,[x-.53*s,6.46,z],[x-3.41*s,9.03,z],.11,.34)
   box(hub,rim,x-1.77*s,8.24,z,4.74,.24,3.96).rotation.z=-s*.714
  }
  const a=56+s*8.75
  for(let j=0;j<3;j++){
   const x=a+(j-1)*1.48
   casting(hub,chalk,x,3.96,42.035,1.41,.87,.29,.09)
   box(hub,rubber,x,3.96,42.19,1.12,.57,.04)
   for(let k=0;k<8;k++)box(hub,k===0?gold:rim,x-.43+k*.12,3.96,42.24,.065,.41,.057)
  }
  label(hub,s>0?'B   /   BIO LAB':'A   /   FREIGHT',a,3.96,42.29,3.66,.46)
  for(let j=0;j<2;j++)screen(hub,56+s*10.7,1.95+j*1.47,30.56,2.69,panels[j])
 }
 batch(hub)
 const shells=[2,3,4,5].map(i=>{
  const [l,n,r,b]=rooms[i],g=group(deck),len=r-l,count=Math.ceil(len/4.6)
  for(let s of [-1,1]){
   const z=s===1?b:n
   for(let j=0;j<count;j++){
    const x=l+(j+.5)*len/count,w=len/count
    if(i===4&&s===1&&Math.abs(x-56)<4)continue
    box(g,rubber,x,8.82,z-s*1.06,w-.024,.42,3.34).rotation.x=s*.73
    strut(g,chalk,[x-w*.46,7.21,z-s*.16],[x-w*.46,9.74,z-s*2.94],.292,.38)
    for(let k=0;k<3;k++){
     box(g,k===0?rim:rubber,x,8.03+k*.33,z-s*(.92+k*.36),w-.46,.14,.34).rotation.x=s*.73
    }
    box(g,i===2?gold:ice,x,8.59,z-s*1.85,w*.64,.069,.097).rotation.x=s*.73
    if(j%2===0&&i!==2){
     const monitor=group(g)
     monitor.position.set(x,5.91,z-s*.61);monitor.rotation.y=s===1?Math.PI:0
     if(i===4&&s<0&&Math.abs(x-56)<5||i===3&&s<0&&Math.abs(x-93)<5||i===5&&s<0&&x>94)continue
     screen(monitor,0,0,0,2.47,panels[(j+i)%4],.16)
     batch(monitor)
    }
   }
  }
  batch(g);return {g,l,n,r,b}
 })
 return (p)=>{
  for(let o of shells)o.g.visible=p.x>o.l-31&&p.x<o.r+31&&p.z>o.n-31&&p.z<o.b+31
  home.visible=Math.abs(p.x-56)<33&&p.z>40
  hub.visible=Math.abs(p.x-56)<38&&p.z>7&&p.z<74
  for(let [g,[l,n,r,b]] of corridors)g.visible=p.x>l-33&&p.x<r+33&&p.z>n-33&&p.z<b+33
 }
}
