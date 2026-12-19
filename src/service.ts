import {cabinet} from './layout'
import * as T from 'three'
import {emblem} from './brand'
import {box,group,batch,texture,tube} from './art'
import {casting,pipe,strut} from './industry'
import {finish} from './materials'

// Stamped access panels. All labels share an atlas and sit on a recessed backing.
const steel=finish(0x697985),pale=finish(0xd6d4c5,'paint'),ink=finish(0x16212a),black=finish(0x0e151d),safety=finish(0xbd5423,'paint')
const legend=new T.MeshBasicMaterial({map:texture(1024,1024,c=>{
 const copy=['NE  /  AIR RECYCLING','CAUTION    压差','E9   SERVICE BUS','COOLANT   LOW TEMP','O₂    LIFE SUPPORT','MAIN   BREAKER','NE   /   QUARANTINE','RESCUE    09']
 for(let i=0;i<8;i++){
  c.save();c.translate(i%2*512,Math.floor(i/2)*256)
  c.fillStyle=i%2?'#c17936':'#1c2b38';c.fillRect(0,0,512,256)
  c.fillStyle=i%2?'#211b14':'#bdd0d8'
  c.font='bold 38px Consolas, Microsoft YaHei';if(i===2)emblem(c,18,9,56);c.fillText(copy[i],i===2?89:22,54,402)
  c.fillRect(22,73,468,5)
  c.font='24px Consolas';c.fillText('S / N   26 - 0'+(14+i)+' - E9    '+(128+i)+' KPa',24,118)
  c.font='bold 23px Microsoft YaHei';c.fillText(['气体循环','自动舱门','主控通路','液冷支路','生命保障','维护接口','隔离单元','应急电源'][i],24,167)
  for(let j=0;j<47;j++)c.fillRect(224+j*5.5,138,1+(j*17+i)%4,40)
  for(let j=0;j<19;j++){c.beginPath();c.moveTo(22+j*25,232);c.lineTo(39+j*25,203);c.lineTo(53+j*25,203);c.lineTo(36+j*25,232);c.fill()}
  c.restore()
 }
})})
export function plate(g,id,x,y,z,w){
 const geo=new T.PlaneGeometry(),uv=geo.attributes.uv
 for(let j=0;j<4;j++)uv.setXY(j,(id%2+.007+.986*uv.getX(j))/2,(3-Math.floor(id/2)+.012+.976*uv.getY(j))/4)
 box(g,legend,x,y,z,w,w*.5,1,geo)
}
function cassette(type){
 const g=new T.Group()
 casting(g,black,0,1.62,0,1.76,3.21,.24,.061)
 casting(g,steel,0,1.65,.124,1.687,3.046,.095)
 for(let s of [-1,1]){
  box(g,ink,s*.747,1.65,.176,.07,2.98,.06)
  for(let j=0;j<6;j++){
   tube(g,j===2?safety:pale,s*.746,.34+.509*j,.224,.061,.049,.061).rotation.x=1.571
   tube(g,black,s*.746,.34+.509*j,.252,.031,.009,.031).rotation.x=1.571
  }
 }
 casting(g,black,0,1.71,.179,1.34,2.52,.118)
 for(let k=0;k<10;k++)box(g,k===2?safety:ink,.108*k-.49,.291,.185,.071,.113,.057)
 if(type===0||type===3){
  for(let j=0;j<4;j++){
   let x=-.47+j*.313
   tube(g,j===0?safety:j===3?pale:steel,x,1.76,.283,.183,2.318,.183)
   for(let h of [.76,2.1,2.68]){
    tube(g,black,x,h,.283,.218,.117,.218)
    tube(g,steel,x,h+.045,.283,.235,.029,.235)
   }
  }
  for(let j=0;j<3;j++)pipe(g,j===1?safety:ink,[[-.57,2.79,.34],[-.44+j*.055,2.12,.49],[-.093+j*.064,1.62,.451],[.34+j*.049,1.31,.372],[.51,.521,.31]],.022)
  casting(g,ink,0,1.09,.431,1.31,.51,.16)
  plate(g,type,0,1.096,.515,.73)
  for(let i=0;i<4;i++)box(g,i===2?'#ff9724':'#7cf5f5',.52,.97+.063*i,.52,.073,.027,.022)
 }else{
  for(let j=0;j<3;j++){
   const y=.937+j*.784
   casting(g,type===1?pale:steel,0,y,.259,1.272,.743,.14,.035)
   casting(g,ink,-.349,y,.34,.435,.563,.053)
   for(let k=0;k<6;k++)box(g,k===j?'#83d4fa':steel,-.35,y-.196+k*.078,.373,.316,.023,.027)
   if(j===1)plate(g,type===1?4:6,.223,y,.337,.581)
   else for(let k=0;k<4;k++){
    const x=.058+.129*k
    casting(g,ink,x,y,.339,.096,.321,.065)
    casting(g,j===2?safety:black,x,y+.045*(k%2?1:-1),.39,.075,.131,.067)
    box(g,k===1?'#ff7630':'#6bc7be',x,y+.213,.343,.073,.027,.018)
   }
  }
  for(let s of [-1,1])pipe(g,ink,[[.584*s,1.61,.338],[.54*s,1.61,.434],[.54*s,1.88,.434],[.584*s,1.88,.338]],.023)
 }
 batch(g);return g
}
const racks=[0,1,2,3].map(cassette)
export function module56(g,id){
 const m=racks[id].clone()
 g.add(m)
 return m
}
export function service(deck){
 const units=[]
 for(const [x,z,yaw,id] of [
  [46.14,66.52,0,0],[51.87,66.57,0,2],[60.14,66.52,0,1],[65.82,66.53,0,3],

  [43.54,47,1.57,0],[43.54,49,1.57,3],[68.46,49,-1.57,2],[68.46,47,-1.57,1],
  [50,53.55,3.142,0],[62,53.55,3.142,3],[46,53.54,3.142,2],
  [15,27.56,0,2],[17,27.56,0,0],[33.46,47,-1.57,3],[4.58,44,1.57,1],
  [80,28.6,0,1],[82,28.6,0,2],[97,51.51,3.142,3],[99,51.51,3.142,1],
  [50,2.53,0,0],[52,2.53,0,3],[60,2.53,0,0],[62,2.53,0,3],
  [97,3.53,0,2],[99,3.53,0,1],[102,18.45,3.142,3],[104,18.45,3.142,1]
 ]){
  const o=racks[id].clone()
  o.position.set(x,0,z);o.rotation.y=yaw;deck.add(o);units.push(o);cabinet(x,z,yaw,1.78,.73,.22)
 }
 return p=>{for(const o of units)o.visible=o.position.distanceToSquared(p)<23*23}
}
export function frameDetails(g,w,i){
 for(let s of [-1,1]){
  for(let j=0;j<3;j++){
   const x=s*(w*.5-.34),y=.51+j*1.33
   casting(g,ink,x,y,0,.224,.52,1.048)
   for(let k=0;k<3;k++)box(g,steel,x,y-.14+k*.14,0,.264,.051,1.084)
  }
  if(w>4){
   plate(g,s>0?1:2,s*(w*.5-.972),2.42,.382,.487)
   for(let k=0;k<6;k++)box(g,k===0?safety:steel,s*(.66+.092*k),2.342,.385,.041,.248,.02).rotation.z=-.49
  }
 }
}
