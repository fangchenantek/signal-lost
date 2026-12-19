import library from './messages52.json'
import checkpoints from './cuts55.json'
const $=id=>document.getElementById(id), L=k=>library['sc_'+k]?.[document.documentElement.lang==='en'?1:0]||k
const rows=Object.keys(library).filter(k=>k.startsWith('sc_')).slice(6).map(k=>k.slice(3))
export const cuts55=checkpoints
export function scenePicker(start,watching){
 const dialog=document.createElement('dialog');dialog.id='scenes55'
 dialog.innerHTML='<header><div><small>NEW EARTH　 /　 61</small><h2>'+L('select55')+'</h2></div><button id="dismiss55">'+L('cancel55')+'　×</button></header><div class="catalog55"><nav></nav><div id="grid55"></div></div><footer><div><strong></strong><p>'+L('jump55')+'</p></div><button id="play55">▶　'+L('task55')+'</button><button id="watch55">▸　'+L('auto55')+'</button></footer>'
 document.body.append(dialog)
 const groups=[],nav=dialog.querySelector('nav'),grid=$('grid55')
 let current='intro',active='',paused=false
 for(const id of rows){
  if(id.startsWith('sec'))groups.push([])
  else groups.at(-1).push(id)
 }
 function add(host,id,fn,label){
  const b=document.createElement('button');b.id=id;b.textContent=label;b.onclick=fn;host.append(b);return b
 }
 function select(id){
  current=id
  dialog.querySelector('strong').textContent=L(id)
  grid.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.id===id)))
 }
 function show(i){
  Array.from(nav.children).forEach((x,j)=>x.classList.toggle('sel',j===i))
  grid.replaceChildren();grid.scrollTop=0
  for(const id of groups[i]){
   const btn=add(grid,'s55_'+id,()=>select(id),L(id))
   btn.dataset.id=id
   const n=document.createElement('small')
   n.textContent=('0'+(1+groups.flat().indexOf(id))).slice(-2)+'   /   '+(id.startsWith('d')&&id!=='depart'?'D01':id.startsWith('r')?'LSV':'E9')
   btn.prepend(n)
  }
  select(groups[i].includes(current)?current:groups[i][0])
 }
 groups.forEach((ids,i)=>add(nav,'sec55_'+i,()=>show(i),'0'+(1+i)+'　'+L('sec'+i)))
 function open(){
  if(window.loading)return
  paused=watching()==='run'
  if(paused)$('hold41').click()
  current=active||current;show(groups.findIndex(a=>a.includes(current)))
  dialog.showModal()
  dialog.scrollTop=0
  grid.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest'})
 }
 const selectBtn=add($('modes44').parentElement,'pick55',open,L('select55'))
 $('modes44').after(selectBtn)
 const bar=add($('player41'),'bar55',open,L('select55'));$('exit41').before(bar)
 $('dismiss55').onclick=()=>dialog.close()
 dialog.onclose=()=>{if(paused&&watching()==='pause')$('hold41').click()}
 window.addEventListener('keydown',e=>{
  if(!dialog.open)return
  e.stopImmediatePropagation()
  if(e.key==='Escape'){e.preventDefault();dialog.close()}
 },true)
 function go(id,watch){
  paused=false;dialog.close();active=current=id
  start(id,watch)
 }
 $('play55').onclick=()=>go(current,false);$('watch55').onclick=()=>go(current,true)
 return {go,has:id=>groups.flat().includes(id)}
}
