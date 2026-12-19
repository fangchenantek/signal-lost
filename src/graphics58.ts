// Presets only author the initial settings. Each pass reads its own control.
const modes=['流畅','均衡','精细']
const profiles=modes.map((_,level)=>({
 scale:[75,100,100][level],detail:level,reflection:level,
 shadow:level>0,torch:level===2,particles:level>0,msaa:level>0,
 ambient:level===2,volume:level,bloom:level>0,focus:level>0,
 grain:level===2,vignette:level>0
}))
const store='signal-graphics58'
export const graphics={...profiles[2],fps:false,shake:true}
try{
 const saved=localStorage.getItem('signal-quality')
 if(saved==='0'||saved==='1')Object.assign(graphics,profiles[+saved])
 const raw=JSON.parse(localStorage.getItem(store)||'{}')
 for(const k of Object.keys(graphics)){
  const v=raw[k]
  if(typeof graphics[k]==='boolean'?typeof v==='boolean':
   k==='scale'?Number.isInteger(v)&&v>=50&&v<=125&&v%5===0:[0,1,2].includes(v))graphics[k]=v
 }
}catch{}
export function density58(){
 // Preserve the native rows of a 1440p ultrawide. A single scale keeps the
 // two axes identical, including when the user selects a lower GPU budget.
 const limit=Math.min(3840,Math.max(2560,1440*innerWidth/innerHeight))
 return Math.min(devicePixelRatio,1.4,limit/innerWidth)*graphics.scale/100
}
export function settings58(canvas,apply){
 const open=document.getElementById('quality'),panel=document.createElement('dialog')
 const hud=document.createElement('div')
 hud.id='fps58';hud.innerHTML='<i></i><b>–</b> FPS'
 const counter=hud.querySelector('b')
 let start=0,frames=0,last='–',warm=3
 document.addEventListener('visibilitychange',()=>{warm=1;start=frames=0})
 const sample=(now,drawn)=>{
  if(!graphics.fps||!drawn||document.hidden){start=frames=0;return}
  // Exclude initial WebGL presentation and the first frame after a tab switch.
  if(warm>0){warm--;return}
  if(!start){start=now;return}
  frames++
  if(now-start<500)return
  last=String(Math.round(frames*1000/(now-start)))
  start=now;frames=0;counter.textContent=last
  if(panel.open)readout()
 }
 panel.id='graphics58'
 panel.setAttribute('aria-labelledby','g58title')
 panel.innerHTML='<div class="g58head"><div><small>NE–01　 /　 GRAPHICS</small><h2 id="g58title">高级画质设置</h2></div><button type="button" class="g58close" aria-label="关闭设置">×</button></div><nav></nav><section></section><div class="g58foot"><output></output><button type="button">完成</button></div>'
 document.body.append(hud,panel)
 const out=panel.querySelector('output'),fields=panel.querySelector('section')
 const readout=()=>out.textContent=canvas.width+' × '+canvas.height+(graphics.fps?'　 /　'+last+' FPS':'')
 const buttons=modes.map((title,j)=>{
  const b=document.createElement('button')
  b.textContent=title;b.onclick=()=>use(j)
  panel.querySelector('nav').append(b)
  return b
 })
 const refresh=[]
 function group(title){const titleEl=document.createElement('h3');titleEl.textContent=title;fields.append(titleEl)}
 function row(id,text,labels=null){
  const el=document.createElement('label')
  const input=document.createElement(labels?'select':'input')
  input.id='g58-'+id
  el.append(text,input);fields.append(el)
  if(labels){
   labels.forEach((name,i)=>input.add(new Option(name,String(i))))
   input.onchange=()=>{graphics[id]=+input.value;sync()}
   refresh.push(()=>input.value=String(graphics[id]))
  }else if(id==='scale'){
   const num=document.createElement('b')
   input.type='range';input.min='50';input.step='5';input.max='125'
   el.className='g58wide';el.append(num)
   input.oninput=()=>num.textContent=input.value+'%'
   input.onchange=()=>{graphics.scale=+input.value;sync()}
   refresh.push(()=>{input.value=String(graphics.scale);num.textContent=input.value+'%'})
  }else{
   input.type='checkbox'
   input.onchange=()=>{graphics[id]=input.checked;sync()}
   refresh.push(()=>input.checked=graphics[id])
  }
 }
 group('渲染')
 row('scale','渲染比例')
 row('detail','细节距离',['近距','标准','远距'])
 row('msaa','主甲板抗锯齿')
 row('reflection','甲板反射',['关闭','512','1024'])
 row('particles','额外烟尘')
 group('光影')
 row('volume','体积光',['关闭','标准','增强'])
 row('ambient','环境光遮蔽')
 row('shadow','甲板灯光阴影')
 row('torch','手电筒阴影')
 group('镜头效果')
 row('bloom','高光泛光')
 row('focus','过场景深')
 row('grain','胶片颗粒')
 row('vignette','镜头暗角')
 group('显示与舒适度')
 row('shake','舰体震动')
 row('fps','实时帧数')
 function sync(save=true){
  const idx=profiles.findIndex(p=>Object.keys(p).every(k=>p[k]===graphics[k]))
  const name=modes[idx]||'自定义'
  open.textContent='画质　'+name
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===idx)))
  refresh.forEach(f=>f())
  hud.hidden=!graphics.fps
  if(save)try{
   localStorage.setItem(store,JSON.stringify(graphics))
   if(idx>=0)localStorage.setItem('signal-quality',String(idx))
  }catch{}
  apply();readout();return name
 }
 function use(j){Object.assign(graphics,profiles[j]);return sync()}
 panel.querySelectorAll('.g58close,.g58foot button').forEach(b=>b.onclick=()=>panel.close())
 panel.onclick=e=>{
  if(e.target!==panel)return
  const r=panel.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()
 }
 open.onclick=()=>{readout();panel.showModal()}
 addEventListener('resize',readout)
 sync(false)
 return {sample,active:()=>panel.open,next:()=>use((graphics.detail+1)%3)}
}
