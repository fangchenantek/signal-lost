// The final light belongs to the same row of cabin windows as detail53.
// One camera and one lettering pass serve the live tableau and the local print.
import * as T from 'three'
import {glow} from './art'
import {verse} from './verse'
import {film41} from './screen41'
const S=T.MathUtils.smoothstep
const en=document.documentElement.lang==='en'
const line=verse[3][1], stop=line.search(/[.。]/)+1
const top=line.slice(0,stop), bottom=line.slice(stop).trim()
const still=matchMedia('(prefers-reduced-motion: reduce)')
const gold='#ffd59a', ice='#bdd6e4', paper='#fff6e7'
const serif='Georgia,"Times New Roman","SimSun","Songti SC",serif'
const sans='"Segoe UI","Microsoft YaHei",sans-serif'
const waiting=2.96, rescue=6.64

function letterpress(ctx:CanvasRenderingContext2D,w:number,h:number,u:number,lit:number,author:string){
 ctx.save()
 const unit=Math.min(w/1920,h/1080)
 ctx.scale(unit,unit);w/=unit;h/=unit
 const base=h*.49, x=w*.075
 const elapsed=u-lit, bloom=S(elapsed,.09,2.4)
 const wash=ctx.createLinearGradient(0,0,w,0)
 wash.addColorStop(0,'#01050be6');wash.addColorStop(.26,'#010610ba');wash.addColorStop(.53,'#02071105');wash.addColorStop(1,'#02071100')
 ctx.fillStyle=wash;ctx.fillRect(0,0,w,h)
 const shade=ctx.createLinearGradient(0,0,0,h)
 shade.addColorStop(0,'#00040c7d');shade.addColorStop(.25,'#02060a00');shade.addColorStop(.61,'#01030a00');shade.addColorStop(1,'#01040cf2')
 ctx.fillStyle=shade;ctx.fillRect(0,0,w,h)
 function text(s:string,px:number,py:number,size:number,color:string,spacing=0,f=sans,alpha=1,max=Infinity){
  ctx.save()
  ctx.font=size+'px '+f;ctx.fillStyle=color;ctx.globalAlpha=alpha
  const full=ctx.measureText(s).width+Math.max(0,s.length-1)*spacing
  ctx.translate(px,py);ctx.scale(Math.min(1,max/full),1)
  if(spacing){
   for(const a of s){ctx.fillText(a,0,0);ctx.translate(ctx.measureText(a).width+spacing,0)}
  }else ctx.fillText(s,0,0)
  ctx.restore()
 }
 // A breadcrumb of nine cabin lights. The tenth resolves into a four point star.
 const strip=base-155
 const fade=S(u,.28,1.2)
 ctx.strokeStyle='#90ceec60';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x,strip);ctx.lineTo(x+337,strip);ctx.stroke()
 for(let i=0;i<10;i++){
  const gain=S(i===9?elapsed:u-.36-.248*i,0,.32)
  const px=x+36*i,py=strip
  ctx.fillStyle='#0c1923';ctx.strokeStyle='#78a4b2'
  ctx.beginPath();ctx.arc(px,py,4.3,0,Math.PI*2);ctx.fill();ctx.stroke()
  ctx.save()
  ctx.globalAlpha=gain;ctx.shadowColor=i===9?'#ff9027':'#8ad3ff';ctx.shadowBlur=(i===9?26:12)*unit
  ctx.fillStyle=i===9?gold:'#d4f2ff';ctx.fill()
  if(i===9){
   ctx.translate(px,py);ctx.beginPath()
   for(let a=0;a<4;a++){ctx.moveTo(0,-22);ctx.quadraticCurveTo(1,-1,22,0);ctx.lineTo(0,0);ctx.fill();ctx.rotate(Math.PI/2)}
  }
  ctx.restore()
 }
 text('NE–01    /    '+(lit<=u?'10':'0'+Math.min(9,Math.max(0,1+Math.floor((u-.36)/.248))))+'  ·  10',x+371,strip+6,19,lit<=u?gold:ice,2,'Consolas,monospace',fade)
 const rise=still.matches?0:13*(1-bloom)
 text(top,x-3,base-22+rise,en?64:69,paper,en?.9:9,serif,S(u,1.63,2.92),w*.32)
 text(bottom,x-2,base+72+rise,en?42:54,paper,en?.2:5,serif,bloom,w*.39)
 text(verse[3][0],x+1,base+136,en?24:26,ice,1.25,serif,bloom*.9)
 const footer=S(elapsed,1.2,2.76),y=h-150
 text('深空失联　 /　 第十个心跳',x,y,24,gold,en?2:4,sans,footer,w*.35)
 text(author,x,y+48,19,ice,en?1.8:3.2,sans,footer*.95,w*.35)
 const right=w-x-238
 text('THE END',right,y+17,35,paper,11,serif,footer)
 ctx.globalAlpha=footer;ctx.fillStyle='#ecbe82a8';ctx.fillRect(right+1,y+42,227,1.2)
 ctx.restore()
}

export function homecoming(card:HTMLElement,tone:Function,replay:()=>void){
 const sheet=document.createElement('canvas')
 const dock=document.createElement('nav')
 dock.className='dock60';sheet.className='print60'
 const signature=card.querySelector('.last37 span').textContent
 sheet.setAttribute('aria-label',line+'   '+signature)
 dock.innerHTML='<button data-light><kbd>E</kbd> 点亮第十盏灯</button><button data-p><kbd>P</kbd> 保存归航明信片</button><button data-r><kbd>R</kbd> 重播尾声</button><button data-home><kbd>Esc</kbd> 返回封面</button><output></output>'
 card.append(sheet,dock)
 const [ignite,save,again,home]=dock.querySelectorAll('button')
 const status=dock.querySelector('output')
 const cam=new T.PerspectiveCamera(46,1,.03,246)
 const ctx=sheet.getContext('2d'), lamps:T.Sprite[]=[]
 let u=-1,lit=Infinity,done=false,seen='',target,rig,source='pending',writing=false
 function reset(){
  u=-1;done=false;lit=Infinity;seen='';source='pending'
  status.textContent='';dock.hidden=sheet.hidden=true;card.classList.remove('harbor60')
  for(const b of lamps)b.visible=false
 }
 reset()
 function turn(on:boolean){
  if(u<waiting||Number.isFinite(lit))return
  lit=u;source=on?'pilot':'auto'
  tone(64,.36,43,.116,'sine')
  tone(391.995,1.82,391.995,.034)
  tone(783.99,1.16,783.99,.016)
 }
 function step(t:number,dt:number){
  u=t
  if(u<0)return
  if(u>=rescue)turn(false)
  if(u-dt<lit+.206&&u>=lit+.206)tone(46,.38,37,.096,'sine')
  if(u-dt<lit+.48&&u>=lit+.48)tone(493.883,2.31,493.883,.037)
  if(u-dt<lit+.96&&u>=lit+.96)tone(587.33,2.6,587.33,.028)
  if(u-dt<lit+1.42&&u>=lit+1.42)tone(739.99,2.7,739.99,.019)
  if(u>=lit+3.13&&!done){
   done=true
   if(document.pointerLockElement)document.exitPointerLock()
  }
 }
 function compose(renderer,kit,aspect:number,postcard=false){
  const sc=kit.titleScene, ship=kit.ship
  kit.cover(null)
  if(!lamps.length)for(let i=0;i<10;i++){
   const x=-65.89+4.23*i
   const lamp=glow(ship,i===9?0xffad47:0xffdfad,x*.053,-.27*.053,15.15*.053,.35,.35,0)
   lamps.push(lamp)
  }
  const sky=sc.children.find(o=>o.material?.uniforms?.earth)
  const t=postcard?Math.max(11,u):u
  const f=still.matches?1:S(t,-2.65,11.3)
  const slow=still.matches?0:Math.sin(t*.072)
  const power=S(t-lit,0,1.74)
  cam.aspect=aspect;cam.updateProjectionMatrix()
  sky.rotation.set(-.34+.086*f+.006*slow,.343-.034*f,-.14-.031*f)
  sky.material.uniforms.orbitTime.value=15+t*.37
  const depth=9.21+3.67*f+.244*slow
  const size=Math.min(1,aspect*.5625)
  ship.scale.setScalar(size)
  ship.position.set(aspect*depth*(.225-.044*f)+.21,.13+f*.36+.05*slow,-depth)
  ship.rotation.set(.215-.043*f,.095+.318*f+.047*slow,.091+.115*f,'ZYX')
  ship.userData.distress(24+t*.32,true)
  for(let i=0;i<10;i++){
   const b=lamps[i], age=i===9?t-lit:t-.36-.248*i
   const gain=S(age,0,.24),hot=Math.exp(-Math.max(0,age)*1.1)
   b.visible=gain>0
   b.material.opacity=gain*((i===9?.99:.55)+hot*1.75)
   b.scale.setScalar((i===9?.775:.254)+.41*hot)
  }
  const [sun,rim]=sc.children.filter(o=>o.isDirectionalLight)
  const c=sun.color.clone(),p=sun.position.clone(),a=sun.intensity,b=rim.intensity,ex=sc.environmentIntensity
  try{
   sun.color.set(0xffdda3);sun.position.set(-7,3,-1.6)
   sun.intensity=1.43+2.88*power;rim.intensity=2.1;sc.environmentIntensity=.225+.088*power
   renderer.render(sc,cam)
  }finally{
   sun.color.copy(c);sun.position.copy(p);sun.intensity=a;rim.intensity=b;sc.environmentIntensity=ex
  }
 }
 function render(renderer,kit){
  rig=kit;target=renderer
  const d=Math.min(2,devicePixelRatio||1)
  const w=Math.round(innerWidth*d),h=Math.round(innerHeight*d)
  if(sheet.width!==w||sheet.height!==h){sheet.width=w;sheet.height=h;seen=''}
  const tag=done?'done':String(Math.floor(36*u))
  if(tag!==seen){
   seen=tag
   sheet.hidden=false;card.classList.add('harbor60')
   ignite.hidden=Number.isFinite(lit)||!!film41.mode
   save.hidden=home.hidden=!done;again.hidden=!done||!!film41.mode
   dock.hidden=!done&&(ignite.hidden||u<waiting)
   ctx.clearRect(0,0,w,h)
   letterpress(ctx,w,h,u,lit,signature)
  }
  compose(renderer,kit,w/h)
 }
 // A print is a new 16:9 render. It works after the projectionist has stopped
 // the RAF loop, without changing canvas resolution or preserving every frame.
 function download(){
  if(writing||!done||!target)return
  writing=true
  status.textContent=''
  const r=target,width=1920,height=1080,old=r.getRenderTarget()
  const rt=new T.WebGLRenderTarget(width,height,{colorSpace:T.SRGBColorSpace,samples:Math.min(4,r.capabilities.maxSamples)})
  const fault=()=>{status.textContent='未能导出，请重试';writing=false}
  try{
   r.setRenderTarget(rt)
   compose(r,rig,width/height,true)
   const rgba=new Uint8Array(width*height*4)
   r.readRenderTargetPixels(rt,0,0,width,height,rgba)
   const print=document.createElement('canvas')
   print.width=width;print.height=height
   const c=print.getContext('2d'),pic=c.createImageData(width,height)
   for(let y=0;y<height;y++)pic.data.set(rgba.subarray(y*width*4,(y+1)*width*4),(height-1-y)*width*4)
   c.putImageData(pic,0,0)
   letterpress(c,width,height,Math.max(11,u),lit,signature)
   print.toBlob(blob=>{
    if(!blob)return fault()
    const file=document.createElement('a'),url=URL.createObjectURL(blob)
    file.href=url;file.download=en?'Signal-Lost-Homebound.png':'深空失联-归航.png'
    file.click();setTimeout(()=>URL.revokeObjectURL(url),60000)
    writing=false
   },'image/png')
  }catch{fault()}finally{r.setRenderTarget(old);rt.dispose()}
 }
 ignite.onclick=()=>turn(true)
 save.onclick=download;again.onclick=()=>replay();home.onclick=()=>location.reload()
 return {render,step,reset,download,get done(){return done},turn:()=>turn(true),
  text:()=>u<0?null:{elapsed:u,source,lit:Number.isFinite(lit),done}}
}
