// Independent source time and playback time. A cut can jump minutes in the source.
const incident=[
 [2.29,3*3600+17*60+6.29,'CAM 07','低温扫描厅'],
 [5.4,3*3600+17*60+10.4,'MAC 02','探针微距'],
 [14.27,3*3600+26*60,'DCT 07','回风管内窥'],
 [17.89,3*3600+41*60+19,'CAM 07','低温扫描厅']
]
const cargo=[
 [0,4*3600+32*60+18,'C08  A','冷链转运闸'],
 [4.783,4*3600+32*60+22.783,'AGV 02','随车摄像'],
 [9.719,4*3600+32*60+27.719,'P01  C','救生舱装载']
]
const medical=[[0,3*3600+41*60+24,'MED 01','医疗舱遥测']]
const pad=(n:number)=>String(Math.floor(n)).padStart(2,'0')
const elapsed=t=>pad(t/60)+':'+pad(t%60)
export function playback34(parent){
 const view=document.createElement('canvas')
 view.className='replay34';view.hidden=true;parent.append(view)
 const c=view.getContext('2d')
 let key='',pattern
 return function frame(id,u,hide=false){
  const tape=id==='tape',load=id==='delivery',echo=id==='echo'
  if(hide||!load&&!echo&&(!tape||u<2.29||u>=19.52)){view.hidden=true;key='';return}
  const w=Math.round(1080*innerWidth/innerHeight),h=1080
  const next=id+'/'+Math.floor(u*30)+'/'+w
  if(next===key)return
  key=next
  if(view.width!==w||view.height!==h){
   view.width=w;view.height=h
   const lines=document.createElement('canvas');lines.width=24;lines.height=12
   const p=lines.getContext('2d')
   for(let j=0;j<3;j++){
    p.fillStyle='#01121e36';p.fillRect(0,j*4,24,1.2)
    p.fillStyle='#b0eaff0b';p.fillRect(0,j*4+1,24,.76)
   }
   pattern=c.createPattern(lines,'repeat')
  }
  view.hidden=false
  const cuts=tape?incident:load?cargo:medical
  let idx=0
  while(idx+1<cuts.length&&u>=cuts[idx+1][0])idx++
  const [start,seconds,channel,label]=cuts[idx] as [number,number,string,string]
  const tc=seconds+(u-start),duration=tape?17.23:load?14.32:12.8,head=tape?u-2.29:u
  const white='#d7eff3',dim='#91adbc',mint='#87f3ee',red='#ff4946',black='#020a11'
  const x=Math.round(.033*w),end=w-x
  function rect(a,b,d,h,col){c.fillStyle=col;c.fillRect(a,b,d,h)}
  function text(a,b,str,size=25,col=white,align='left'){
   c.textAlign=align;c.font='bold '+size+'px Consolas,Microsoft YaHei';c.fillStyle=col;c.fillText(str,a,b)
  }
  c.clearRect(0,0,w,h)
  const shade=c.createRadialGradient(w/2,540,203,w/2,540,w*.6)
  shade.addColorStop(0,'#00aeff04');shade.addColorStop(.68,'#00132118');shade.addColorStop(1,'#000509d1')
  rect(0,0,w,h,shade);rect(0,0,w,h,pattern)
  const row=85+((u*152)%872)
  rect(0,row,w,12,'#65edff0b');rect(0,row+12,w,2,'#94e8ff28')
  if(u-start<.137){
   for(let i=0;i<17;i++)rect(0,85+((i*137+u*550)%866),w,1+(i%3)*3,'#abf3ff3d')
  }
  rect(0,0,w,85,black);rect(0,977,w,103,black)
  rect(0,85,x-21,892,black);rect(end+21,85,x-21,892,black)
  c.strokeStyle='#83aabd93';c.lineWidth=2;c.strokeRect(x-20,85,w-2*x+40,892)
  for(let j of [-1,1])for(let k of [-1,1]){
   let a=j>0?end:x,b=k>0?953:109
   rect(a,b,-j*61,-k*4,white);rect(a,b,-j*4,-k*52,white)
  }
  for(let i=-10;i<=10;i++){
   const k=i%5?6:17
   rect(x,531+21*i,k,2,'#cfebf5a8');rect(end-k,531+21*i,k,2,'#cfebf5a8')
  }
  const alpha=.54+.46*Math.cos(6.284*u)
  c.shadowBlur=9+19*alpha;c.shadowColor=red
  c.beginPath();c.arc(x+13,44,10+1.5*alpha,0,6.284);c.fillStyle=alpha>.32?red:'#b02b34';c.fill()
  c.shadowBlur=0
  text(x+40,56,'REC',34,red)
  rect(x+131,26,2,34,'#455965')
  text(x+160,55,channel,31)
  if(w>1270)text(x+315,54,label,25,dim)
  const tag=tape?'事故录像':load?'装载录像':'遥测录像'
  if(w>1120)text(w/2,54,'◀◀   '+tag+'   /   回放',25,mint,'center')
  text(end,56,pad(tc/3600)+':'+elapsed(tc%3600)+'  '+pad((tc%1)*30)+' F',32,white,'right')
  if(w>1680)text(end-324,54,'TC   /   30 FPS',22,dim,'right')
  const span=end-x
  rect(x,1001,span,6,'#28404f')
  const a=span*head/duration
  rect(x,1001,a,6,mint);rect(x+a-4,992,8,24,white)
  for(let row of cuts.slice(1))rect(x+span*(Number(row[0])-Number(cuts[0][0]))/duration,997,3,14,'#ffbf78')
  text(x,1054,'▶  PLAY   1.0×',24,mint)
  text(x+288,1054,elapsed(head)+'  /  '+elapsed(Math.round(duration)),25)
  if(w>1320)text(w/2,1054,'片段    '+pad(idx+1)+'   /   '+pad(cuts.length),23,dim,'center')
  text(end,1054,(tape?'R-07':load?'C-08':'M-01')+'     +     本地缓存',24,dim,'right')
  const meter=Math.round(9+7*Math.sin(12*u)*Math.cos(u*8))
  if(w>1550)for(let i=0;i<18;i++)rect(end-609+i*11,1036,7,16,i<meter?i>13?'#f9be67':mint:'#294452')
 }
}
