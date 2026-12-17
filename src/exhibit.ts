import collection from './collect.json'
const titles={tank:'南海珊瑚礁　 /　 微距秘境',amp:'雨人 300B　 /　 私人听音室',log:'IBM PC XT　 /　 5160',poem:'AURELIA IV　 /　 机械打字机'}
export function exhibit(canvas,onPower){
 let active='',frame:HTMLIFrameElement=null,serial=0
 const root=document.createElement('section')
 root.id='gallery31';root.hidden=true
 root.innerHTML='<header><span></span><button type="button">返回私人舱　 <kbd>ESC</kbd></button></header><div>正在打开收藏…</div>'
 document.body.append(root)
 function leave(){
  if(!active)return
  serial++;frame?.remove();frame=null;root.hidden=true;active=''
  window.focus()
  canvas.requestPointerLock?.()?.catch(()=>{})
 }
 root.querySelector('button').onclick=leave
 window.addEventListener('message',e=>{
  if(!frame||e.source!==frame.contentWindow)return
  if(e.data==='back31')leave()
  if(active==='amp'&&typeof e.data?.power31==='boolean')onPower(e.data.power31)
 })
 async function enter(id,power){
  if(active||!collection[id])return
  const stamp=++serial
  active=id;root.hidden=false
  root.querySelector('span').textContent=titles[id]
  root.querySelector('div').textContent='正在打开收藏…'
  document.exitPointerLock?.()
  try{
   const unpack=async text=>{
    const data=Uint8Array.from(atob(text),c=>c.charCodeAt(0))
    return new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).text()
   }
   let html=await unpack(collection[id])
   if(html.includes('/*E9_SHARED_ENGINE*/')){
    const engine=await unpack(collection.common)
    html=html.replace('/*E9_SHARED_ENGINE*/',()=>engine)
   }
   if(stamp!==serial)return
   const f=frame=document.createElement('iframe')
   f.setAttribute('sandbox','allow-scripts allow-downloads')
   f.allowFullscreen=true;f.title=titles[id]
   const bridge=`<script>
     addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();parent.postMessage('back31','*')}},true)
     if('${id}'==='amp'){
      let ready=false,last=null
      let watch=setInterval(()=>{
       let p=document.getElementById('power'),room=document.getElementById('roomBtn')
       if(!p?.onclick||!room?.onclick)return
       if(!ready){
        ready=true
        if(!room.classList.contains('on'))room.click()
        if(p.classList.contains('on')!==${!!power})p.click()
       }
       let on=p.classList.contains('on')
       if(last!==on){parent.postMessage({power31:on},'*');last=on}
      },250)
     }
    <\/script>`
   f.srcdoc=html.replace(/<html\b[^>]*>/i,tag=>tag+'<head>'+bridge)
   f.onload=()=>{if(frame===f)f.contentWindow.focus()}
   root.append(f)
  }catch{
   root.querySelector('div').textContent='当前浏览器无法载入原景，请使用新版 Chrome 或 Edge。'
  }
 }
 return {enter,leave,get active(){return active}}
}

