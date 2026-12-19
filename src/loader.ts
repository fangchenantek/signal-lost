const layer=document.getElementById('loading32')
export async function phase(step:number,count:number,title:string,firstSheet=0){
 if(count===9)count=12
 if(step===1)layer.style.setProperty('--start59',(-3*firstSheet)+'s')
 layer.hidden=false
 if(count===5){
  layer.classList.remove('reception')
  layer.querySelector('em').textContent='新地球号    /    舰内运输系统'
  layer.querySelector('footer').textContent='NEW EARTH    /    INTERNAL TRANSIT'
 }
 layer.querySelector('span').textContent=title
 layer.querySelector('b').textContent=String(step).padStart(2,'0')+' / '+String(count).padStart(2,'0')
 layer.querySelector('i').style.transform='scaleX('+step/count+')'
 // A new task leaves the browser free to paint and dispatch input.
 await new Promise(r=>setTimeout(r,step===1?38:20))
}
export function finishLoad(){layer.hidden=true;layer.classList.remove('reception')}
export function loadFailed(e){
 layer.hidden=false
 layer.querySelector('span').textContent='无法完成加载，请刷新重试　'+String(e.message||e).slice(0,70)
 console.error(e)
}


// Keep the loading illustration visible when the browser cannot run the
// renderer. Reload on request only. A saved checkpoint remains untouched.
export function unsupported60(graphics:boolean){
 layer.hidden=false;layer.dataset.offline60='true'
 layer.querySelector('em').textContent=graphics?'三维画面未能启动':'音频设备未能启动'
 layer.querySelector('b').textContent=graphics?'WEBGL 2':'WEB AUDIO'
 layer.querySelector('span').textContent=graphics?
  '请用电脑上的 Chrome 或 Edge 打开，启用图形加速，重启浏览器后再试。':
  '请用支持网页音频的桌面浏览器打开。'
 const retry=document.createElement('button')
 retry.textContent='重新连接'
 retry.onclick=()=>location.reload()
 layer.querySelector('aside').append(retry)
}
