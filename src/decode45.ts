// Audio is authored at 24 kHz. Web Audio decodes Ogg Opus asynchronously;
// keep the original frame count as the authoritative timeline for each line.
export async function decodeVoices(clips){
 const decoder=new OfflineAudioContext(1,1,24000)
 const sounds=new Map()
 const todo=Object.entries(clips)
 async function next(){
  while(todo.length){
   const [id,[role,words,rate,encoded,frames]]=todo.pop()
   const raw=atob(encoded),data=new Uint8Array(raw.length)
   for(let i=0;i<data.length;i++)data[i]=raw.charCodeAt(i)
   let buf
   try{buf=await decoder.decodeAudioData(data.buffer)}
   catch{throw new Error('无法解码 Opus 语音，请用新版 Chrome 或 Edge 打开。')}
   if(buf.numberOfChannels!==1||buf.sampleRate!==rate||Math.abs(buf.length-frames)>rate*.04)throw new Error('语音长度异常 '+id)
   if(buf.length!==frames){
    const fit=decoder.createBuffer(1,frames,rate)
    fit.copyToChannel(buf.getChannelData(0).subarray(0,frames),0)
    buf=fit
   }
   sounds.set(id,{role,words,buf,speed:1})
  }
 }
 await Promise.all(Array.from({length:4},next))
 return sounds
}
