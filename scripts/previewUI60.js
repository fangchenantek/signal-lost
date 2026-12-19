(()=>{
 const get=id=>document.getElementById(id)
 const {frames,voice,game}=window.material60
 const thumb=get('film'),dialog=get('gallery'),help=get('help')
 const call=get('call'),caption=get('caption')
 const params=new URL(location.href).searchParams
 let en=params.has('lang')?params.get('lang')==='en':false,index=0,now=null,cue=0
 const strings=[...document.querySelectorAll('[data-en]')]
 for(const el of strings)el.dataset.zh=el.textContent
 const buttons=frames.map((row,i)=>{
  const button=document.createElement('button')
  button.className='thumb'
  const frame=document.createElement('img')
  frame.src=row[0];frame.alt=''
  const num=document.createElement('small'),label=document.createElement('span')
  num.textContent=String(i+1).padStart(2,'0')
  button.append(frame,num,label);thumb.append(button)
  button.onclick=()=>view(i)
  return label
 })
 for(const [i,y] of [21,57,34,87,100,46,71,29,44,20].entries()){
  const b=document.createElement('b')
  b.style.setProperty('--h',y+'%');b.style.setProperty('--j',(-.19*i)+'s')
  get('wave').append(b)
 }
 function view(n){
  index=(n+frames.length)%frames.length
  const [src,zh,eng]=frames[index],[title,detail]=en?eng:zh
  get('still').src=src;get('still').alt=title
  get('count').textContent='0'+(index+1)+'　/　0'+frames.length
  get('subject').textContent=title;get('detail').textContent=detail
  if(!dialog.open){stop();dialog.showModal()}
 }
 function callTitle(){
  call.querySelector('span').textContent=now?(en?'End call':'结束通讯'):(en?'Answer Jiajia':'接听佳佳的呼叫')
  call.setAttribute('aria-pressed',String(!!now))
 }
 function stop(){
  if(now){now.onended=now.ontimeupdate=now.onerror=null;now.pause();now=null}
  call.style.setProperty('--played','0%');caption.replaceChildren();callTitle()
 }
 function say(i){
  if(i>=voice.length){stop();return}
  cue=i
  const [who,line,data]=voice[i][+en]
  const player=now=new Audio('data:audio/ogg;base64,'+data)
  const name=document.createElement('strong')
  name.textContent=who
  caption.replaceChildren(name,document.createTextNode(line))
  callTitle()
  player.ontimeupdate=()=>{
   const progress=player.currentTime/player.duration||0
   call.style.setProperty('--played',((cue+progress)/voice.length*100)+'%')
  }
  player.onended=()=>{if(now===player)say(i+1)}
  player.play().catch(()=>{
   if(now!==player)return
   stop()
   caption.textContent=en?'Your browser could not play this Ogg recording.':'当前浏览器无法播放这段 Ogg 录音。'
  })
 }
 function localize(){
  document.documentElement.lang=en?'en':'zh-CN'
  document.title=en?'Signal Lost · The Tenth Heartbeat · V61 Rendezvous':'深空失联 · 第十个心跳　/　V61 交会版实机预览'
  for(const el of strings)el.textContent=el.dataset[en?'en':'zh']
  get('lang').lang=en?'zh-CN':'en'
  get('lang').textContent=en?'中文':'English'
  get('play').setAttribute('href',game+'?lang='+(en?'en':'zh'))
  for(const [i,btn] of buttons.entries())btn.textContent=frames[i][en?2:1][0]
  for(const btn of document.querySelectorAll('.close'))btn.setAttribute('aria-label',en?'Close':'关闭')
  get('prev').setAttribute('aria-label',en?'Previous':'上一张')
  get('next').setAttribute('aria-label',en?'Next':'下一张')
  callTitle()
 }
 call.onclick=()=>now?stop():say(0)
 get('lang').onclick=()=>{stop();en=!en;localize()}
 get('how').onclick=()=>{stop();help.showModal()}
 get('prev').onclick=()=>view(index-1);get('next').onclick=()=>view(index+1)
 dialog.onkeydown=e=>{
  if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();view(index+(e.key==='ArrowRight'?1:-1))}
 }
 let startX=0
 get('still').addEventListener('touchstart',e=>startX=e.changedTouches[0].clientX,{passive:true})
 get('still').addEventListener('touchend',e=>{
  const dx=e.changedTouches[0].clientX-startX
  if(Math.abs(dx)>52)view(index+(dx<0?1:-1))
 },{passive:true})
 for(const dlg of [help,dialog]){
  dlg.querySelector('.close').onclick=()=>dlg.close()
  dlg.onclick=e=>{
   if(e.target!==dlg)return
   const r=dlg.getBoundingClientRect()
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()
  }
 }
 addEventListener('pagehide',stop)
 localize()
})()
