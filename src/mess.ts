import * as T from 'three'
import {box,tube,group,label,orb,batch,texture,glow} from './art'
import {casting,pipe} from './industry'
import {finish} from './materials'
const satin=finish(0xbac8d2),gunmetal=finish(0x536777),dark=finish(0x182431),orange=finish(0xe06729,'paint')
const china=new T.MeshPhysicalMaterial({color:0xe4e6db,roughness:.21,clearcoat:.81})
const glass=new T.MeshPhysicalMaterial({color:0xa3daff,transparent:true,opacity:.31,depthWrite:false,roughness:.092,clearcoat:.96,envMapIntensity:1.6,side:T.DoubleSide})
const wine=new T.MeshPhysicalMaterial({color:0x3e0a19,roughness:.126,clearcoat:.97})
const green=new T.MeshPhysicalMaterial({color:0x113725,roughness:.14,clearcoat:.92,metalness:.19})
const light='#82f5ff'
function turn(p,x,y,z,m,coords,n=32){
 return box(p,m,x,y,z,1,1,1,new T.LatheGeometry(coords.map(a=>new T.Vector2(...a)),n))
}
function ring(p,x,y,z,m,r,w){
 box(p,m,x,y,z,1,1,1,new T.TorusGeometry(r,w,7,40)).rotation.x=1.571
}
// Adapt the plates, stemware, cutlery and wraparound chair profile from cadread/gallery.js dining() to Y-up.
function trayBody(b){
 casting(b,gunmetal,0,0,0,.626,.023,.438,.006)
 casting(b,dark,0,.013,0,.598,.012,.414,.003)
 for(let k of [-1,1]){
  casting(b,satin,0,.023,.209*k,.587,.021,.013,.003)
  casting(b,satin,.301*k,.023,0,.016,.021,.401,.003)
 }
}
function porcelain(b,r,y,m){
  turn(b,0,y,0,m,[[0,0],[r*.63,0],[r*.76,.005],[r,.021],[r,.025],[r*.91,.024],[r*.73,.01],[0,.008]])
  ring(b,0,y+.025,0,satin,r*.968,.0018)
 }
function utensil(b,k,u){
  casting(b,satin,u,.032,.038,.019,.013,.194,.003)
  casting(b,dark,u,.034,.087,.021,.014,.122,.003)
  if(k===1)casting(b,satin,u+.004,.032,-.094,.03,.008,.122,.002)
  else{
   casting(b,satin,u,.032,-.068,.037,.009,.035,.002)
   for(let j=0;j<4;j++)casting(b,satin,u+(j-1.5)*.01,.039,-.111,.005,.005,.072,.001).rotation.x=.18
  }
 }
function goblet(b,u,i){
 turn(b,u,.02,-.166,glass,[[0,0],[.039,0],[.039,.004],[.006,.009],[.004,.092],[.025,.105],[.044,.127],[.045,.152],[.037,.201],[.034,.201],[.041,.151],[.039,.127],[.023,.106],[0,.103]])
 ring(b,u,.222,-.166,satin,.036,.0016)
 if(i%2)turn(b,u,.02,-.166,wine,[[0,.109],[.019,.11],[.038,.129],[.04,.151],[0,.151]])
}
function setting(p,x,z,s,i){
 const b=group(p);b.position.set(x,.939,z);b.rotation.y=(s<0?Math.PI:0)+.048*Math.sin(i*25)
 trayBody(b)
 porcelain(b,.162,.022,china);porcelain(b,.115,.041,gunmetal)
 for(let k of [-1,1])utensil(b,k,k*.214)
 if(i%3===1)casting(b,orange,0,.085,0,.121,.026,.16,.006).rotation.y=.24
 goblet(b,.279,i)
 batch(b)
}
function bottle(g,x,z,k){
 const p=group(g);p.position.set(x,.929,z);p.rotation.y=.5*k
 turn(p,0,0,0,k%2?wine:green,[[0,.016],[.043,0],[.051,.007],[.052,.211],[.049,.226],[.024,.251],[.019,.263],[.018,.346],[.021,.348],[.021,.359],[0,.359]],44)
 tube(p,china,0,.119,0,.107,.134,.107)
 tube(p,k%2?orange:gunmetal,0,.327,0,.044,.074,.044)
 label(p,'E9',0,.126,.054,.055,.036,'#18293a')
 for(let y of [.062,.178,.29,.342])ring(p,0,y,0,satin,y<.25?.054:.022,.002)
 batch(p)
}
export function chair(g,x,z,s,i){
 const p=group(g);p.position.set(x,0,z);p.rotation.y=(s<0?Math.PI:0)+.17*Math.cos(i*6.79)
 turn(p,0,0,0,gunmetal,[[0,.008],[.337,.009],[.321,.038],[.204,.072],[.108,.132],[.105,.36],[.196,.401],[0,.422]])
 for(let [r,y,m] of [[.317,.04,satin],[.245,.063,light],[.111,.157,dark],[.111,.298,orange],[.169,.39,satin]])ring(p,0,y,0,m,r,.009)
 casting(p,satin,0,.433,0,.603,.109,.574,.039)
 casting(p,dark,0,.524,0,.561,.124,.538,.046)
 for(let j=-3;j<=3;j++)casting(p,gunmetal,j*.071,.573,-.009,.065,.034,.388,.011)
 for(let a of [-1,1]){
  pipe(p,satin,[[a*.214,.395,-.21],[a*.31,.43,-.03],[a*.319,.576,.17],[a*.25,.931,.268],[a*.2,1.151,.247]],.029)
  casting(p,gunmetal,a*.316,.704,.023,.076,.123,.413,.024)
  casting(p,dark,a*.319,.777,.023,.092,.061,.426,.022)
  casting(p,orange,a*.316,.723,-.182,.078,.092,.053,.018)
  for(let j=0;j<3;j++)tube(p,j===1?dark:satin,a*(.298+j*.016),.467,.104,.104-j*.016,.017,.104-j*.016).rotation.z=1.571
 }
 // Swept metal ribs on a curved seat shell with an open lumbar slot.
 for(let [y,h] of [[.721,.162],[.975,.252],[1.163,.076]]){
  const shell=new T.CylinderGeometry(.344,.326,h,44,5,true,-1.036,2.072)
  const m=gunmetal.clone();m.side=T.DoubleSide
  box(p,m,0,y,-.034,1,1,1,shell).rotation.x=.112
  for(let k of [-1,1]){
   const points=[]
   for(let j=0;j<=15;j++){
    let a=-1.031+j*.137
    points.push([.339*Math.sin(a),y+k*h*.48,.339*Math.cos(a)-.032])
   }
   pipe(p,y>.95&&k===-1?light:satin,points,.009)
  }
 }
 for(let i=-4;i<=4;i++){
  let a=i*.207
  casting(p,dark,.322*Math.sin(a),.976,.322*Math.cos(a)-.032,.063,.216,.028,.009).rotation.y=a
 }
 label(p,'E9',0,.97,.319,.108,.066)
 batch(p)
}
export function mess(deck,lamp,breakRoom=false){
 const g=group(deck);g.position.set(88,0,71.5)
 for(let k of [-1,1]){
  turn(g,k*1.15,0,0,gunmetal,[[0,0],[.46,0],[.43,.076],[.217,.123],[.153,.601],[.31,.773],[0,.801]])
  for(let j=0;j<12;j++){
   const a=j*Math.PI/6
   casting(g,satin,k*1.15+.18*Math.sin(a),.419,.18*Math.cos(a),.049,.55,.098,.014).rotation.y=a
  }
  ring(g,k*1.15,.072,0,light,.431,.011)
  casting(g,gunmetal,0,.761,.71*k,3.55,.135,.118)
  casting(g,light,0,.792,.884*k,3.62,.018,.022,.005)
 }
 casting(g,gunmetal,0,.807,0,3.82,.146,1.822,.062)
 casting(g,dark,0,.879,0,3.757,.029,1.807,.009)
 casting(g,satin,0,.909,0,3.834,.039,1.837,.013)
 for(let i=0;i<4;i++){
  let x=(i-1.5)*.936
  for(let s of [-1,1]){
   if(breakRoom)continue
   setting(g,x,.545*s,s,i+(s>0?1:0))
   chair(g,x,s*(1.186+.126*Math.cos(i)),s,i)
  }
  if(!breakRoom)bottle(g,x*.894,.081*Math.sin(i*4),i)
 }
 for(let x of [-.67,.72]){
  casting(g,dark,x,2.74,0,1.169,.083,.293)
  box(g,'#fff6da',x,2.692,0,1.034,.016,.198)
  for(let s of [-1,1])tube(g,gunmetal,x+s*.41,4.412,0,.022,3.29,.022)
  lamp(88+x,2.48,71.5,0xffe8c3,10)
 }
 batch(g)
 return g
}

export function lockerWine(p){
 for(let i=0;i<3;i++){
  const g=group(p)
  g.position.set(-.369+i*.121,.41,.026+.046*Math.cos(i*4))
  bottle(g,0,0,i-1)
 }
 for(let k of [-1,1]){
  const x=.307+k*.061
  turn(p,x,1.341,.159,glass,[[0,0],[.039,0],[.039,.004],[.006,.009],[.004,.092],[.025,.105],[.044,.127],[.045,.152],[.037,.201],[.034,.201],[.041,.151],[.039,.127],[.023,.106],[0,.103]])
  ring(p,x,1.543,.159,satin,.036,.0016)
  ring(p,x,1.343,.159,satin,.038,.0011)
 }
 const tray=group(p)
 tray.position.set(.16,.781,.153)
 turn(tray,0,0,0,glass,[[0,.001],[.091,.001],[.107,.013],[.11,.052],[.098,.052],[.09,.046],[.083,.016],[0,.016]],48)
 ring(tray,0,.048,0,satin,.102,.003)
 turn(tray,0,.016,0,dark,[[0,0],[.08,0],[.08,.001],[0,.001]])
 for(let i=0;i<24;i++){
  const b=group(tray);b.rotation.y=i*Math.PI/12
  casting(b,satin,0,.029,.099,i%6?.006:.031,.027,.012,.002)
  orb(b,gunmetal,0,.019,(1+Math.sin(i*19))*.033,.005,.002,.008)
 }
}


// The same lathed crockery and cutlery, detached from the mess tables.
export function looseSetting(p,part){
 if(part==='tray')trayBody(p)
 if(part==='fork'||part==='knife')utensil(p,part==='fork'?-1:1,0)
 if(part==='glass')goblet(p,0,0)
 if(part==='wine')bottle(p,0,0,2)
 if(part==='plate'){
  porcelain(p,.162,0,china)
  ring(p,0,.0256,0,gunmetal,.148,.002)
  ring(p,0,.0256,0,orange,.152,.0016)
  ring(p,0,0,0,china,.092,.004)
 }
}
