import * as T from 'three'
import {face} from './atelier'
// The service display shares the V5 drive's meshes and the simulated shaft angle.
export function crossSection(table,drive){
 const scene=new T.Scene(),S=T.MathUtils.smoothstep
 const cam=new T.OrthographicCamera(-1,1,1,-1,.01,10)
 const model=drive.clone(true)
 model.rotation.set(0,0,0);model.position.set(0,0,0);model.scale.setScalar(1)
 scene.add(model)
 const [assembly,motor,gear]=model.children
 const [housing,rotor,pin,bearing]=assembly.children
 const cut=[new T.Plane(new T.Vector3(0,0,-1),.004)]
 const rt=new T.WebGLRenderTarget(672,640,{samples:2})
 const lcd=face(table,new T.MeshBasicMaterial({map:rt.texture,toneMapped:false}),-.361,0,.157,.389,.389)
 lcd.userData.keep=true;lcd.visible=false
 scene.background=new T.Color(0x081625)
 const fill=new T.DirectionalLight(0xc4efff,3.3),back=new T.DirectionalLight(0xf9b573,2.84)
 fill.position.set(-1,1.7,1);back.position.set(2,1,-1)
 scene.add(fill,back,new T.HemisphereLight(0xe1f9ff,0x90aecc,2.87))
 const shell=new Set()
 for(let o of [housing,motor,gear,...rotor.children.filter(c=>c.name!=='内齿圈 93')])o.traverse(m=>{
  if(!m.isMesh)return
  m.material=m.material.clone();m.material.transparent=true;m.material.depthWrite=false
  shell.add(m.material)
 })
 const jam=new T.Group();scene.add(jam)
 const mat=new T.MeshBasicMaterial({color:0xffce79})
 for(let i=0;i<15;i++){
  let p=[]
  for(let j=0;j<25;j++){
   let a=.29*j+i*1.9
   p.push(new T.Vector3(.37+.014*Math.cos(a)+.032*Math.sin(j*.18+i*.5),.202+.047*Math.sin(a),.008*(j-12)+.009*Math.sin(a)))
  }
  jam.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p),36,.0024,5),i%3?mat:new T.MeshBasicMaterial({color:0xfff9dd})))
 }
 const target=new T.Vector3
 const marker=new T.Mesh(new T.TorusGeometry(.078,.0028,5,48),new T.MeshBasicMaterial({color:0xff633a,depthTest:false,transparent:true}))
 marker.position.set(.371,.241,0);marker.renderOrder=9;scene.add(marker)

 return (renderer,a,mode,t,u,load,c,draw)=>{
  lcd.visible=mode==='repair'||mode==='jog'||mode==='run'||mode==='crack'
  if(!lcd.visible)return false
  const repair=mode==='repair',run=mode==='run',crack=mode==='crack'
  const zoom=repair?S(u,.44,2.37):crack?1-S(u,.7,1.6):0
  const section=mode==='jog'&&u>1.15||repair&&u<1.06
  const r=.86-.643*zoom
  cam.top=r;cam.bottom=-r;cam.right=r;cam.left=-r;cam.updateProjectionMatrix()
  target.set(.118+.192*zoom,.672-.452*zoom,0)
  cam.position.set(section?0:1.54*(1-zoom),section?.035:.94+2.081*zoom,3-2.52*zoom).add(target)
  cam.lookAt(target)
  rotor.rotation.y=a;pin.rotation.y=a*93/15
  jam.children.forEach((f:any,i)=>{
   f.material.transparent=true;f.material.depthTest=false;f.renderOrder=8
   f.material.opacity=.85
   f.position.y=.036+.006*Math.sin(t*9+i)
  })
  const pct=crack?S(u,.14,.55):run?1:0
  jam.visible=!run&&pct<1
  jam.scale.z=1-pct;jam.position.x=pct*.036;jam.rotation.x=.13*load.rev
  mat.color.setHex(load.rev>0?0xff5f19:0xffa735)
  marker.visible=!run&&pct<1&&mode!=='jog'
  marker.quaternion.copy(cam.quaternion);marker.scale.setScalar(1+.096*Math.sin(t*11))
  for(const m of shell as Set<any>){m.opacity=section?.85:zoom>.5?.012:.44;m.depthWrite=section}
  const old=renderer.getRenderTarget(),planes=renderer.clippingPlanes
  renderer.setRenderTarget(rt);renderer.clippingPlanes=section?cut:[]
  renderer.render(scene,cam)
  renderer.setRenderTarget(old);renderer.clippingPlanes=planes
  const mint='#73ffd4',white='#d7f4ff',gray='#79a6bc',amber='#ffad5c'
  const ok=run||crack&&pct===1
  const col=ok?mint:amber
  draw('C07   /   中心驱动总成',39,52,34,white)
  draw(ok?'RUN   /   扫描架在线':section?'A—A   /   轴向剖切':zoom>.5?'B   /   啮合区放大':'3D   /   透明箱体',572,52,32,col)
  c.fillStyle='#265065';c.fillRect(34,72,956,2)
  const y=158,x=521
  if(mode==='jog'){
   const angle=Math.atan2(Math.sin(a),Math.cos(a)),ready=Math.abs(angle)<.142
   draw('相位偏差   /   JOG',x,y,37,gray)
   draw((angle>0?'+':'')+(angle*180/Math.PI).toFixed(1)+'°',x,y+99,82,ready?mint:amber)
   for(let j=-18;j<=18;j++){
    c.fillStyle=j?'#6ca1b5':mint;c.fillRect(743+j*12,314,3,j%3?22:36)
   }
   c.fillStyle='#45ffba63';c.fillRect(733,285,22,85)
   c.fillStyle=ready?mint:amber;c.fillRect(741+angle*216/Math.PI,280,8,89)
   draw(ready?'锁定轴封异响':'零点附近松开摇杆',x,438,39,ready?mint:white)
  }else{
   draw(ok?'负载恢复正常':'轴封异物   /   F-07',x,141,39,col)
   const n=load.gear,power=ok?63:n?128:71,torque=ok?38:Math.round(87+17*n+load.rev*32)
   for(const [j,name,val] of [[0,'电机输出',power],[1,'二级减速',n===2||ok?'接合':'旁路'],[2,'输出转矩',torque]] as const){
    const y=213+91*j
    draw(name,x,y,32,gray);draw(typeof val==='number'?val+' %':val,x+268,y,35,ok||j<n?mint:amber)
    c.fillStyle='#1c4153';c.fillRect(x,y+18,417,8)
    c.fillStyle=ok||j<n?mint:amber;c.fillRect(x,y+18,417*(typeof val==='number'?val/160:n===2||ok?1:.18),8)
   }
   if(repair&&n===2){c.fillStyle=col;c.fillRect(x,448,417*load.rev,14)}
  }
  c.fillStyle='#265065';c.fillRect(34,486,956,2)
  draw('Z 15  /  93    ·    i 6.20',37,542,29,gray)
  draw(ok?'回转自检通过':crack?'反向脱困':repair?['01   电机增功','02   切入低速挡','03   反向点动'][load.gear]:'检修模式',x,544,33,col)
  return true
 }
}
