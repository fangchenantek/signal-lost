import * as T from 'three'
import {box,tube,orb,texture,group,batch,glow,label,V} from './art'
import {complete} from './props25'
import {form} from './morphology'
import {casting,pipe} from './industry'
import {finish} from './materials'

// Original E9 prop. Geometry reused in the display bays and wreckage.
const black=finish(0x141920),metal=finish(0x758996),ivory=finish(0x546677,'paint'),red=finish(0xb24a1b,'paint')
const shell=form([[-.5,.068,.084,0],[-.43,.099,.109,0],[-.24,.123,.12,0],[.06,.123,.12,.012],[.24,.112,.102,0],[.36,.093,.086,-.004],[.38,.011,.009,0]],0,0,56,29,.34)
const bevel=finish(0xa8bdc7),anodized=finish(0x263548),brass=finish(0xdd9543)
anodized.metalness=.81;anodized.roughness=.32
bevel.metalness=.72;bevel.roughness=.33
export const streak=texture(512,512,c=>{
 c.translate(256,256)
 const grad=c.createRadialGradient(0,0,3,0,0,254)
 ;['#ffffef','#ffebad','#ff9a33eb','#ff51098c','#e2260000'].forEach((v,i)=>grad.addColorStop([0,.2,.37,.63,1][i],v))
 c.fillStyle=grad
 for(let j=0;j<94;j++){
  c.rotate(2.4)
  c.globalAlpha=j%4?.31:.97
  const r=58+193*Math.random()**1.7,w=4+38*Math.random()
  c.beginPath();c.moveTo(-14,-w);c.quadraticCurveTo(r*.39,-w*.8,r,w*.13);c.quadraticCurveTo(r*.66,w*.17,0,w);c.fill()
 }
})
let prefab
export function tempest(p){
 if(!prefab){
  const g=new T.Group()
  box(g,black,0,0,0,1,1,1,shell)
  box(g,ivory,0,0,.07,1.04,1.042,.72,shell)
  casting(g,black,0,-.092,.292,.183,.175,.414)
  casting(g,metal,0,-.077,.405,.199,.115,.223)
  casting(g,black,0,-.193,-.071,.147,.291,.184).rotation.x=.21
  casting(g,red,0,-.273,-.089,.154,.071,.195).rotation.x=.21
  for(let j=0;j<9;j++)casting(g,j===5?red:metal,0,.122,.17-j*.048,.18,.028,.035,.004)
  for(let s of [-1,1]){
   casting(g,red,s*.115,.013,.096,.048,.174,.277,.015)
   casting(g,metal,s*.108,.041,.237,.056,.075,.124,.013).rotation.x=.52
   for(let i=0;i<6;i++){
    casting(g,metal,s*.103,.012,-.146-i*.052,.042,.171,.024,.005)
   }
   pipe(g,black,[[s*.088,.05,.238],[s*.101,-.068,.353],[s*.05,-.091,.491]],.014)
   for(let j=0;j<3;j++)casting(g,j===0?'#ffae42':red,s*.071,.001,.329-j*.02,.042,.039,.012,.003)
   for(let j=0;j<7;j++)tube(g,metal,s*.134,.077,.202-.049*j,.014,.022,.014).rotation.z=1.57
  }
  for(let j=0;j<3;j++)box(g,j===1?red:black,0,.202,.02+j*.046,1.12,1,1,new T.TorusGeometry(.073,.014,10,48))
  box(g,new T.MeshBasicMaterial({color:0xe69a3a,transparent:true,opacity:.14}),0,.202,.03,1,1,1,new T.CircleGeometry(.073,40))
  for(let s of [-1,1])box(g,'#ffb021',s*.007,.196,.12,.003,.02,.003).rotation.z=s*.7
  casting(g,metal,0,.017,.384,.158,.123,.024,.005)
  casting(g,black,0,.017,.398,.142,.109,.012,.004)
  label(g,'E9   /   T-03',0,.044,.407,.106,.025,'#fff3da')
  for(let s of [-1,1])tube(g,ivory,s*.063,.07,.403,.009,.009,.009).rotation.x=1.57
  casting(g,black,0,-.008,.406,.101,.045,.031,.008)
  for(let j=0;j<5;j++)box(g,'#ffb435',-.034+j*.017,-.008,.424,.009,.017,.005)
  for(let s of [-1,1]){
   casting(g,black,s*.097,-.008,.314,.068,.205,.225,.015)
   casting(g,anodized,s*.106,.007,.324,.061,.17,.207,.009)
   casting(g,bevel,s*.119,.069,.314,.051,.018,.221,.004).rotation.z=-s*.47
   casting(g,red,s*.104,-.052,.42,.051,.023,.017,.003)
   casting(g,brass,s*.093,.025,.433,.012,.072,.009,.002)
   for(let j=0;j<9;j++){
    const z=.336-j*.047
    casting(g,black,s*.127,.014,z,.038,.074,.029,.005).rotation.x=-.48
    casting(g,j===2?brass:metal,s*.145,.014,z,.006,.063,.012,.002).rotation.x=-.48
    casting(g,metal,s*.059,.123,z,.041,.012,.028,.003)
    tube(g,black,s*.059,.131,z,.014,.004,.014)
   }
   for(let j=0;j<3;j++){
    const y=.06-j*.048
    tube(g,bevel,s*.115,y,.432,.021,.013,.021).rotation.x=1.571
    tube(g,black,s*.115,y,.44,.013,.007,.013,new T.CylinderGeometry(.5,.5,1,6)).rotation.x=1.571
   }
   for(let j=0;j<4;j++)casting(g,j%2?black:metal,s*.091,.197,.084-j*.025,.027,.074,.017,.005)
  }
  casting(g,black,0,.095,.277,.116,.046,.24,.009)
  for(let j=0;j<8;j++)casting(g,j===0?brass:anodized,0,.123,.364-j*.026,.088,.013,.017,.003)
  casting(g,anodized,0,-.072,.482,.185,.109,.098,.019)
  casting(g,black,0,-.073,.534,.152,.076,.013,.005)
  for(let j=0;j<12;j++)box(g,j<3?'#f2ac54':metal,-.061+j*.011,-.073,.542,.005,.038,.004)
  for(let s of [-1,1])label(g,'E9   /   T-03',s*.141,-.059,.079,.163,.022,'#dbddca',s*1.571)
  complete(g,false,black,ivory,bevel,metal,red)
  batch(g);prefab=g
 }
 const prop=prefab.clone();p.add(prop);return prop
}
export function thirdView(cam){
 const view=group(cam);tempest(view)
 const arm=group(view)
 orb(arm,black,-.093,-.122,-.192,.203,.182,.225)
 for(let j=0;j<4;j++)casting(arm,j===1?red:ivory,-.106,-.084,-.28+j*.049,.074,.083,.043,.01)
 for(let j=0;j<9;j++)tube(arm,j===4?red:j%2?metal:black,-.138-.019*j,-.165-.038*j,-.15+.043*j,.186+j*.008,.087,.189+j*.007).rotation.x=-.88
 batch(arm)
 const fireball=new T.Sprite(new T.SpriteMaterial({map:streak,blending:T.AdditiveBlending,transparent:true,depthWrite:false}))
 view.add(fireball);fireball.position.set(0,.049,-.582)
 const spark=glow(view,0xff7a18,0,.025,-.54,1.42,.95)
 const flare=glow(view,0xffea97,0,.025,-.53,1.66,.08)
 view.visible=false
 return {view,pose(hand,recoil,zoom){
  view.position.copy(hand.position);view.rotation.copy(hand.rotation)
  view.rotation.x+=.056*recoil
  view.position.z-=.057*(1-zoom)
  const power=Math.max(0,(recoil-.13)/.87)
  fireball.visible=power>0
  fireball.material.rotation=recoil*1.92;fireball.scale.setScalar((.67+.38*power)*(1-.51*zoom))
  fireball.material.opacity=power**.72
  spark.material.opacity=flare.material.opacity=3.1*recoil**2
 }}
}
