// Key travel, type slug, escapement, then a full carriage return for every line.
export const verse=[
 ['Zgasiłem ostatnią lampę.', '我熄了最后一盏灯。'],
 ['Na dnie puszki po coli', '在空可乐罐的底部，'],
 ['została jedna gwiazda.', '还剩下一颗星星。'],
 ['Niech świeci. Może ktoś wraca.', '让它亮着吧。也许有人正往回走。']
]
export const strokes=[]
let t=0
verse.forEach(([line],row)=>{
 for(const ch of line+'\n'){
  const dt=ch==='\n'?.784:ch===' '?.083:.108+.013*Math.sin(strokes.length*2.63)
  strokes.push({ch,t,end:t+dt,row})
  t+=dt
 }
 t+=.144
})
export const poemTime=t+4.4
export function verseAudio(u,dt,tone){
 const a=u-1.12
 for(const k of strokes){
  const hit=at=>a-dt<at&&a>=at
  if(k.ch==='\n'){
   if(hit(k.t))tone(1592,.42,1587,.043)
   for(let i=0;i<13;i++)if(hit(k.t+.139+.039*i))tone(178+i*7,.032,86,.047,'triangle')
   if(hit(k.end-.07))tone(147,.11,52,.095,'triangle')
  }else if(hit(k.t+.041)){
   tone(k.ch===' '?172:633+(k.ch.charCodeAt(0)%7)*24,.052,72,.058,'triangle')
   tone(162,.062,53,.071)
  }
 }
}
export function readVerse(u,cut){
 const stroke=strokes.find(a=>a.end>u-1.12)
 const f=Math.min(1,Math.max(0,(u-2.3)/4)),g=Math.min(1,Math.max(0,(u-t+.02)/1.72))
 const row=stroke?.row??3
 const y=1.047+row*.007
 cut([-.055-.163*f+.281*g,1.441-.221*f+.091*g,-2.261-.263*f],[-.125+.145*g,y+.101*g,-3.126],36-10*f+4*g)
 return '「 '+verse[row][1]+' 」'
}


// Keep the poem in the world. The printed Polish page stays on the right,
// and the reader can take as long as they like with the translation.
export function verseReader(ui:HTMLElement){
 const page=document.createElement('article')
 page.id='verse60';page.hidden=true
 page.innerHTML='<div><small>03　 /　 AURELIA IV</small><h2>最后一盏灯</h2>'+verse.map(pair=>'<p>'+pair[1]+'</p>').join('')+'<em>老方　 /　 新地球号</em><aside><kbd>E</kbd>　返回私人舱</aside></div>'
 ui.append(page)
 return (visible:boolean,u:number)=>{
  page.hidden=!visible
  if(visible)page.style.opacity=String(Math.max(0,Math.min(1,(u-.31)/.66)))
 }
}
// The camera settles at the very same sheet and focal point on the return pass.
export const lastLine60=[.063,1.311,-2.524,.02,1.169,-3.126,30]

