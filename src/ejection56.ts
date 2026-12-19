import {T,P,at,box,tube,bevel,print,flatten,coal,copper,dark,silver,white,amber,cold,link,rubber} from './hull53'

const S=T.MathUtils.smoothstep

// Ventral canister rail. In local coordinates the diverging axis is +Z.
export function well(parent){
 const g=at(parent,0,0,0),station=at(g,0,0,0),doors=[],piston=at(g,0,0,0)
 const ring=(m,r,z,d)=>box(station,m,0,0,z,1,1,1,new T.TorusGeometry(r,d,8,64))
 tube(station,rubber,0,0,.06,5.8,.16,5.8).rotation.x=P/2
 for(let i=0;i<7;i++)ring(i===4?cold:i%2?silver:coal,2.32,.26+i*.84,.097)
 for(let j=0;j<24;j++){
  const f=at(station,0,0,0);f.rotation.z=j*P/12
  bevel(f,dark,0,2.54,2.87,.693,.4,5.72)
  box(f,j%3?coal:cold,0,2.319,2.933,.087,.031,4.971)
  bevel(f,j%6?white:copper,0,2.835,5.519,.679,.952,.391)
  box(f,coal,0,2.89,5.718,.521,.498,.061)
  for(let k=-2;k<=2;k++)box(f,j%6||k?amber:cold,.084*k,2.908,5.756,.041,.31,.022).rotation.z=.25
  if(j%3===0){
   bevel(f,silver,0,2.16,2.718,.472,.191,5.231)
   bevel(f,copper,0,2.076,2.71,.268,.111,4.639)
   tube(piston,silver,0,1.34,-1.851,.23,4.279,.23).rotation.x=P/2
  }
 }
 tube(piston,coal,0,0,.21,3.85,.226,3.85).rotation.x=P/2
 for(const s of [-1,1]){
  for(const y of [-1,1]){
   bevel(station,dark,s*4.47,y*1.856,2.858,3.95,3.78,5.547)
   bevel(station,silver,s*4.62,y*1.856,5.624,3.46,3.48,.33)
   bevel(station,coal,s*4.62,y*1.856,5.791,3.32,3.21,.147)
   bevel(station,white,s*5.96,y*1.856,5.936,.38,3.16,.377)
   for(let k=0;k<8;k++)box(station,silver,s*4.74,y*(.68+k*.237),5.913,1.411,.1,.117)
   bevel(station,dark,0,y*3.782,5.54,13.78,1.087,.793)
   link(station,silver,[s*.23,y*3.677,6.115],[s*6.2,y*3.677,6.115],.112)
   for(let k=0;k<13;k++)box(station,k%4?copper:cold,s*(.49+k*.467),y*4.016,5.962,.268,.161,.052)
  }
  const gate=at(g,0,0,6.093)
  bevel(gate,coal,s*1.44,0,0,2.89,6.9,.362)
  for(let j=-1;j<=1;j++){
   bevel(gate,white,s*1.5,j*2.264,.12,2.626,2.203,.346,.093)
   bevel(gate,dark,s*1.53,j*2.264,.297,2.37,1.942,.091)
   for(let k=-4;k<=4;k++)box(gate,silver,s*1.47,j*2.264+k*.183,.388,1.938,.094,.111)
  }
  bevel(gate,copper,s*.133,0,.311,.245,6.841,.31)
  for(let i=-8;i<=8;i++)box(gate,i%3?rubber:amber,s*.139,i*.369,.478,.211,.21,.041).rotation.z=s*.36
  bevel(gate,coal,s*1.46,0,.52,2.188,1.12,.17)
  print(gate,s===1?'X - 07':'EJECT',s*1.46,0,.61,1.94,.581,'#ffc179','#101820')
  flatten(gate);doors.push({gate,s})
 }
 flatten(station);flatten(piston)
 return {g,draw(t){
  doors.forEach(({gate,s})=>{gate.position.z=6.093+.29*S(t,.41,.92)*(1-S(t,9.51,9.94));gate.position.x=s*3.099*S(t,.87,3.01)*(1-S(t,7.27,9.51))})
  piston.position.z=3.891*S(t,3.14,4.63)*(1-S(t,4.69,6.72))
 }}
}
