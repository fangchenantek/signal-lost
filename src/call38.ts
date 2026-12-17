import clips from './clips31.opus.json'
import script from './dialogue44.json'
export const postAt=73
// One timing source for the voice track, camera, attachments and incoming video.
const gaps=[.36,.46,.27,.24,.38,.51,.33,.31,.29,.33,.26,.96,.37,.46,.065,.77,.23,.31,1.57]
const start:number[]=[]
let t=.62
export const cues=script.map((_,i)=>{
 const id='post44_'+String(i).padStart(2,'0'),clip=clips[id]
 start.push(t)
 const frameCount=clip[4]
 t+=frameCount/clip[2]+gaps[i]
 return [postAt+start[i],id] as const
})
export const times={
 what36:start[1],safe38:start[2],chance38:start[5],label38:start[6],owner38:start[8],drill38:start[10],rule38:start[11],
 fix38:start[12],bed38:start[12],wake37:start[13],leave38:start[14],call:start[16],connect:start[16]+.61,
 share:start[18]-.29,look:t-1.57
}
export const endAt=postAt+t+1.41
export const attachment=`<section class="invite37"><small></small><span></span></section>`
export function displayCall(post){
 const bars=[...post.querySelectorAll('i')]
 const title=post.querySelector('.invite37 small'),line=post.querySelector('.invite37 span')
 const data=[['会议提醒','周一 08:00　事故复盘'],['07 号箱　/　分拣记录','科研区　→　药品　→　救生舱'],['会前准备','老方　 /　 迭代方案'],['会前准备','老方　 /　 迭代方案<br>天明　 /　 复盘总结']]
 let last=-1
 return time=>{
  const u=time-postAt
  post.hidden=u<times.safe38-.12||u>times.fix38-.48
  if(post.hidden)return
  const id=u<start[5]?0:u<start[10]?1:u<start[11]?2:3
  if(id!==last){last=id;title.textContent=data[id][0];line.innerHTML=data[id][1]}
  bars.forEach((b,i)=>b.style.backgroundColor=i/bars.length<(u-times.safe38)/(times.fix38-times.safe38-.89)?'#f8bd86':'#b0e6fd63')
 }
}
