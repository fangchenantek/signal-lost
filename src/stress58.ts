import {graphics} from './graphics58'
// Structural impulse and a weaker reflected knock. Keep movement, aim and
// mouse input independent of the deck motion.
export function hullStress(tone){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let until=7,age=9,impulse=0,polarity=1,count=0
 function reset(){until=7;age=9;count=0;impulse=0}
 function step(dt,load=1){
  if(!load){age=9;return}
  until-=dt
  const prev=age
  age+=dt
  if(until<=0){
   until=[22.36,14.85,29.37,18.21,32.29][count%5]/Math.max(.79,load)
   impulse=[.67,1,.52,.89,.61][count%5]*load;polarity=count++%2?-1:1
   age=0
   tone(95,1.39,34,.151*impulse)
   tone(169,.42,59,.051*impulse,'triangle')
  }
  if(prev<.284&&age>=.284){
   tone(64,.93,37,.083*impulse)
   tone(412,.27,168,.021*impulse,'triangle')
  }
 }
 function apply(cam,weight=1){
  if(age>1.94||!graphics.shake||reduced.matches||!weight)return
  const u=age
  const j=impulse*weight*Math.min(1,u*31)*Math.exp(-2.47*u)
  const ring=Math.sin(19*u)+.38*Math.sin(45*u)
  cam.position.y+=j*(.023*ring-.024*Math.sin(9*u))
  cam.rotation.z+=polarity*j*.012*Math.sin(12*u)
  cam.rotation.x+=j*.0052*ring
 }
 return {step,apply,reset}
}
