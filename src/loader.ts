const layer=document.getElementById('loading32')
export async function phase(step:number,count:number,title:string){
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

