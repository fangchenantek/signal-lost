import {eva} from './eva'
import * as T from 'three'
import {group,box,tube,texture,batch,glow,orb,label} from './art'
import {pipe,casting,strut} from './industry'
import {finish} from './materials'

// The nine pressurised berths are contained in a ribbed ceramic lifting body.
export function raft(scene,pod){
 const ivory=finish(0xe7e0cc,'paint'),orange=finish(0xf0661c,'paint'),carbon=finish(0x1b2532),nickel=finish(0x97a7b1),seal=finish(0x0c141d)
 const metal=new T.MeshStandardMaterial({color:0x728793,roughness:.3,metalness:.78})
 const signals=[],jets=[],clamps=[]
 pod.userData.signals=signals
 const axis=(g,m,x,y,z,r,h,top=r)=>{
  let o=box(g,m,x,y,z,1,1,1,new T.CylinderGeometry(top,r,h,64))
  o.rotation.x=Math.PI/2;return o
 }
 const port=(g,m,x,y,z,r,h,top=r)=>{
  let o=box(g,m,x,y,z,1,1,1,new T.CylinderGeometry(top,r,h,40))
  o.rotation.z=Math.PI/2;return o
 }
 const ceramic=(z,len,r,start,end,m)=>{
  let o=box(pod,m,0,0,z,1,1,1,new T.CylinderGeometry(r,r,len,14,1,true,start,end-start))
  o.rotation.x=Math.PI/2
 }
 axis(pod,seal,0,0,0,1.91,10.7)
 for(let j=0;j<14;j++){
  const a=j*Math.PI/7
  for(let i=-4;i<=4;i++)ceramic(i*1.139,1.11,1.952,a+.007,a+Math.PI/7-.007,Math.abs(i)===4?orange:(i+j)%7===0?nickel:ivory)
 }
 for(let s of [-1,1]){
  for(let [z,r,h,m] of [[5.15,2.01,.09,metal],[5.28,1.92,.15,carbon],[5.44,1.94,.15,nickel],[5.64,1.85,.24,orange],[5.83,1.79,.07,seal],[5.91,1.77,.06,metal]]){
   axis(pod,m,0,0,s*z,r,h)
  }
  const end=group(pod);end.rotation.y=s<0?Math.PI:0
  axis(end,ivory,0,0,6.22,1.76,.59,1.42)
  axis(end,carbon,0,0,6.65,1.42,.32,1.11)
  for(let i=0;i<7;i++)axis(end,[orange,metal,seal,nickel,carbon,metal,seal][i],0,0,6.77+i*.072,1.12-.09*i,.094)
  for(let j=0;j<20;j++){
   const a=j*Math.PI/10
   const pad=casting(end,j%5===0?orange:nickel,1.67*Math.sin(a),1.67*Math.cos(a),6.09,.24,.11,.41)
   pad.rotation.set(.38,0,-a,'ZXY')
  }
  batch(end)
  for(let y of [-1,1]){
   // Paired outboard propulsion cowls with recessed light wells
   const z=s*5.23,h=y*1.7
   casting(pod,carbon,0,h,z,2.48,1.04,1.52,.24)
   port(pod,ivory,-.26,h,z,.745,1.95,.693)
   for(let i=0;i<7;i++)port(pod,[orange,carbon,nickel,seal,metal,carbon,seal][i],-1.22-.107*i,h,z,.726-i*.041,.12)
   for(let i=0;i<16;i++){
    const a=i*Math.PI/8
    const x=-.71
    box(pod,i%4?metal:orange,x,h+.736*Math.sin(a),z+.736*Math.cos(a),.79,.067,.068).rotation.x=-a
   }
   for(let i=0;i<3;i++)box(pod,[metal,seal,'#45bcf0'][i],-1.968,h,z,1,1,1,new T.TorusGeometry(.373-i*.081,.018,7,40)).rotation.y=1.571
   let jet=group(pod);jet.position.set(-2,h,z);jets.push(jet);jet.userData.exhaust=true
   port(jet,'#dcffff',0,0,0,.343,.084)
   glow(jet,0x24baff,-.31,0,0,3.8,2.93,1.12)
   glow(jet,0x54ceff,-.33,0,0,5.8,.19,.86)
   const brace=group(scene);brace.position.set(109,3.7+y*3.81,11+s*6.58)
   clamps.push({brace,y})
   const joints=[[0,0,0],[3.2,-y*1.15,0],[6.8,-y*2.06,-1.26*s]]
   for(let j=0;j<2;j++){
    const a=joints[j],b=joints[j+1]
    strut(brace,carbon,a,b,.46,.63)
    for(let k of [-1,1]){
     strut(brace,metal,[a[0],a[1]+k*.25,a[2]],[b[0],b[1]+k*.25,b[2]],.107)
     strut(brace,orange,[a[0],a[1],a[2]+k*.31],[b[0],b[1],b[2]+k*.31],.08)
    }
   }
   for(let [x,h,z] of joints){
    axis(brace,carbon,x,h,z,.491,.77)
    for(let k of [-1,1])for(let i=0;i<4;i++)axis(brace,[nickel,seal,orange,'#ff7231'][i],x,h,z+k*(.39+i*.04),.43-i*.093,.059)
   }
   batch(brace)
  }
  // Raised maintenance galleries underneath the spine
  for(let k=0;k<4;k++)pipe(pod,[nickel,seal,metal,orange][k],[[-.26,1.93*s,-5.43],[-.81,1.92*s,-4],[-.81,1.92*s,4],[-.26,1.93*s,5.43]].map(([x,y,z])=>[x+k*.125,y,z]),.051)
  for(let i=-4;i<=4;i++){
   const z=i*1.139
   const plate=casting(pod,i===4*s?orange:ivory,-1.65,1.066*s,z,.35,.79,1.09,.063)
   plate.rotation.z=-.56*s
   casting(pod,carbon,-1.862,.89*s,z,.096,.33,.71,.029).rotation.z=-.56*s
   for(let j=-3;j<=3;j++)box(pod,nickel,-1.931,.914*s,z+j*.084,.049,.214,.032).rotation.z=-.56*s
   casting(pod,seal,-.71,s*1.89,z,.627,.167,.095)
   box(pod,i%3?nickel:orange,-1.255,s*1.541,z,.51,.11,.204).rotation.z=-.87*s
  }
 }
 const reflection=new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:texture(256,320,c=>{
  const grad=c.createLinearGradient(20,0,181,310)
  for(let [t,o] of [[0,.67],[.18,.04],[.39,.13],[.396,.26],[.53,.04],[.88,.09],[1,.31]])grad.addColorStop(t,'rgba(163,225,255,'+o+')')
  c.fillStyle=grad;c.fillRect(0,0,256,320)
  c.strokeStyle='#beefff45';c.lineWidth=2;c.beginPath();c.moveTo(0,251);c.lineTo(256,137);c.stroke()
 })})
 const glass=new T.MeshPhysicalMaterial({color:0x345678,transparent:true,opacity:.23,roughness:.26,metalness:.29,clearcoat:1,depthWrite:false,envMapIntensity:.91})
 const deck=group(pod);deck.position.x=-1.98;deck.rotation.y=-Math.PI/2
 casting(deck,carbon,0,0,0,10.49,1.46,.27,.085)
 for(let i=-4;i<=4;i++){
  const x=i*1.14
  casting(deck,nickel,x,0,.119,1.067,1.32,.175,.074)
  casting(deck,seal,x,0,.184,.994,1.223,.126,.046)
  casting(deck,carbon,x,0,.231,.862,1.107,.078)
  // recessed outlines, individual lights and silhouetted pressure helmets
  for(let s of [-1,1]){
   box(deck,i%3===0?'#ffc079':'#78deff',x+s*.373,.015,.28,.019,.771,.017)
   for(let y of [-1,1])tube(deck,seal,x+.47*s,y*.555,.22,.045,.04,.045).rotation.x=1.57
  }
  const person=eva(deck,'pod',i+5)
  person.position.set(x+.025*Math.sin(i*41),.125,.415)
  person.rotation.y=.16*Math.sin(i*1.74)
  label(deck,'0'+(i+5),x,.387,.298,.116,.056,'#b9d5de')
  for(let s of [-1,1]){
   casting(deck,metal,x+s*.469,0,.482,.124,1.22,.55,.037)
   casting(deck,seal,x+s*.408,0,.701,.052,1.036,.132,.016)
   casting(deck,metal,x,s*.539,.511,.948,.157,.532,.043)
   casting(deck,seal,x,s*.465,.714,.826,.042,.115,.015)
   for(let y of [-.425,.05,.418])port(pod,metal,-2.756,y,x+s*.467,.022,.024)
   casting(deck,s<0?orange:nickel,x+s*.464,.281,.762,.089,.154,.023,.008)
  }
  box(deck,glass,x,0,.727,.815,.944,1,new T.PlaneGeometry)
  box(deck,reflection,x,0,.731,.815,.944,1,new T.PlaneGeometry)
  box(deck,'#c8edff',x,.413,.479,.506,.013,.031)
  glow(deck,0x70dfff,x,.404,.521,.85,.498,.28)
  const mark=group(deck);mark.position.set(x,-.533,.787)
  box(mark,'#72f6a4',0,0,0,.242,.032,.014);signals.push(mark)
  glow(mark,0x47ffcb,0,0,.025,.81,.45,.82)
  for(let a of [-1,1])for(let j=0;j<4;j++)casting(deck,j===0?orange:nickel,x+.44*a,.355-j*.219,.405,.056,.128,.087,.011)
 }
 casting(deck,seal,0,1.076,-.114,5.36,.554,.283,.064)
 casting(deck,nickel,0,1.076,.032,5.13,.434,.024,.006)
 label(deck,'NEW EARTH    /    RESCUE   09',0,1.076,.054,4.64,.255,'#071622')
 for(let s of [-1,1]){
  casting(deck,orange,s*3.51,1.057,-.102,1.13,.493,.21,.04)
  label(deck,s===1?'E9':'09',s*3.51,1.05,.012,.551,.39,'#1b1b1e')
 }
 batch(deck)
 batch(pod)
 pod.traverse(o=>{if(o.isMesh&&o.material.name!=='Crew visor'&&!o.material.userData.deforms){o.material=o.material.clone();o.material.fog=false}})
 return (t,p)=>{
  pod.visible=p.x>62&&p.z<46
  for(let {brace,y} of clamps){
   brace.visible=pod.visible
   brace.rotation.z=y*T.MathUtils.smoothstep(t,0,1.2)*.93
  }
  for(let jet of jets){
   jet.visible=t>1.42
   jet.scale.setScalar(.962+.043*Math.sin(t*45))
  }
  signals.forEach((l,i)=>l.visible=t>.18*i)
  pod.rotation.y=-.43*T.MathUtils.smoothstep(t,1.6,5)
  pod.rotation.x=.21*T.MathUtils.smoothstep(t,1.44,5)
 }
}
