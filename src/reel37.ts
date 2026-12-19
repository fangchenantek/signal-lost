import * as T from 'three'
import emblem from './E9.svg'
import {lastLine60} from './verse'
import {attachment,displayCall,postAt,endAt} from './call38'
export {postAt,endAt}
export const rollAt=25.6
const S=T.MathUtils.smoothstep
const author=document.documentElement.lang==='en'?'FANG CHEN':'老方'
const company='易玖智能科技',creator='ChatGPT 6.3 Astra'
const groups=[
 ['主演','CAST',[[author,'易玖 CTO　/　自己饰演自己'],['佳佳','乘员撤离负责人']]],
 ['友情客串','SPECIAL APPEARANCES',[['夏天明','科研员　/　戒烟进行中'],['老夏','易玖创始人　/　特别声演']]],
 ['首席体验官','CHIEF EXPERIENCE OFFICERS',[['方烁然','谢广平']]],
 ['主创团队','FILMMAKERS',[['出品人 · 制片人',author],['原创故事',author],['联合编剧',author+'　×　'+creator],['导演',author+'　×　'+creator],['分镜 · 剪辑',creator],['程序 · 交互设计','Codex　/　'+creator]]],
 ['美术与视效','ART & VISUAL EFFECTS',[['美术指导',author],['角色概念图','GPT Image'],['标志原图','Qwen Image 2.1　/　E9'],['角色 · 舰体 · 场景建模','Three.js　/　程序化几何'],['骨骼与动作','Three.js　/　关节动画'],['灯光 · 冰晶 · 粒子特效','GLSL　/　WebGL 2']]],
 ['声音制作','SOUND',[['语音合成','阿里云百炼'],['对白模型','Qwen Audio 3.1 TTS'],['音色引擎','Plus　/　Flash'],['音乐 · 拟音','Web Audio API']]],
 ['技术制作','TECHNOLOGY',[['游戏逻辑','TypeScript　/　JavaScript'],['3D 实时渲染','Three.js　/　WebGL 2'],['仪表与贴图','Canvas 2D　/　SVG'],['音频后期','FFmpeg'],['构建 · 测试','esbuild　/　Playwright']]],
]
const roll=groups.map(([zh,en,rows])=>`<section><h3>${zh}<small>${en}</small></h3>${rows.map(([r,n])=>`<div${en==='CHIEF EXPERIENCE OFFICERS'?' class="names58"':''}><span>${r}</span><span>${n}</span></div>`).join('')}</section>`).join('')
export function reel(card){
 card.innerHTML=`<div class="film37"><div class="title37"><small>AN　 E9　 PRODUCTION</small><h2>深空失联</h2><div>S I G N A L　　 L O S T</div><p>新地球号　 /　 第十个心跳</p></div>
 <div class="mask37"><div class="crawl37">${roll}<section class="sign37">${emblem}<small>作者</small>${company}　${author}</section></div></div>
 <div class="skip37">空格　跳至彩蛋</div></div>
 <div class="after37"><small>NEW EARTH　 /　 INCOMING AUDIO</small>老夏　　<span>语音消息</span><div>${Array.from({length:48},(_,i)=>`<i style="height:${15+74*Math.abs(Math.sin(i*9.7)*Math.sin(i*.39))}%"></i>`).join('')}</div>
 ${attachment}</div>
 <div class="black37"></div><div class="last37"><small>深空失联　 /　 第十个心跳</small><div>THE END</div><span>作者　 ${company}　 ${author}</span></div><footer></footer>`
 const q=name=>card.querySelector(name),film=q('.film37'),title=q('.title37'),strip=q('.crawl37'),mask=q('.mask37'),blind=q('.black37'),last=q('.last37'),footer=q('footer'),post=q('.after37'),skip=q('.skip37')
 const message=displayCall(post)
 const camera=new T.PerspectiveCamera(53,1,.03,260)
 let height=0,width=0,length=0
 function draw(t,clip){
  const u=t-rollAt
  const cinema=u>=0&&t<postAt
  film.hidden=!cinema
  if(cinema){
   if(width!==innerWidth||height!==innerHeight||!length){
    width=innerWidth;height=innerHeight;length=strip.offsetHeight
   }
   title.style.opacity=String(S(u,.18,1.43)*(1-S(u,3.66,5.11)))
   mask.style.opacity=String(S(u,4.42,5.39)*(1-S(t,postAt-2,postAt-.44)))
   const v=T.MathUtils.clamp((u-4.42)/(postAt-rollAt-6.69),0,1)
   strip.style.transform=`translate3d(0,${.68*height-(length+.25*height)*v}px,0)`
   skip.style.opacity=String((1-S(u,7,10))*.74)
  }
  message(t)
  footer.textContent=clip?['舰载系统','老方','佳佳','夏天明','老夏'][clip[0]]+'　　 '+clip[1]:''
  blind.style.opacity=String(Math.max(S(t,24.37,rollAt)*(1-S(u,0,1.02)),S(t,postAt-1.18,postAt)*(1-S(t,postAt,postAt+.96)),S(t,endAt-1.4,endAt)*(1-S(t,endAt,endAt+1.16))))
  last.hidden=true
 }
 // Keep the credit column still. Only the picture beneath it dips to black.
 const cabin=new T.PerspectiveCamera(36,1,.012,260)
 const beats=[10,17,24,31,39]
 function render(renderer,kit,t,interior,props){
  if(t<rollAt||t>=postAt)return false
  const u=t-rollAt,ratio=innerWidth/innerHeight
  const shade=Math.min(...beats.map(x=>Math.abs(x-u)))
  film.style.backgroundColor='rgba(1,5,9,'+(.972*(1-S(shade,0,.61)))+')'
  if(u>=10&&u<39){
   const w=innerWidth,h=innerHeight
   const shot=(x,y,z,a,b,c,f)=>{
    cabin.position.set(x,y,z);cabin.lookAt(a,b,c)
    cabin.fov=f;cabin.setViewOffset(w,h,-.226*w,0,w,h)
   }
   if(u<17){
    const f=(u-10)/7
    shot(-3.01-.26*f,1.24+.072*f,-.59-.55*f,-4.068,1.122,-.832,33-4*f)
   }else if(u<24){
    const f=(u-17)/7
    props.tank(t)
    shot(-2.54-.43*f,1.34+.095*f,2.22-.78*f,-3.93,1.423,1.81,40-4*f)
   }else if(u<31){
    const f=S(u,24,31)
    props.type(t,0,2,66,1)
    const [x,y,z,a,b,c,lens]=lastLine60
    shot(-.254+(x+.254)*f,1.42+(y-1.42)*f,-2.278+(z+2.278)*f,-.051+(a+.051)*f,1.017+(b-1.017)*f,c,40+(lens-40)*f)
   }else{
    const f=S(u,31,38.7)
    shot(2.09+1.212*f,1.501+.18*f,.219+.296*f,4.018,1.42+.249*f,.507,45-14*f)
   }
   renderer.render(interior,cabin)
   return true
  }
  camera.aspect=ratio;camera.updateProjectionMatrix()
  kit.cover(null)
  const ship=kit.ship,sky=kit.titleScene.children.find(o=>o.material?.uniforms?.earth)
  const first=u<10,f=first?S(u,0,10):S(u,39,47.4)
  const depth=first?7.78-5.39*f:6.48+8.67*f
  sky.rotation.set(-.11+.16*f,first?-.28:.51,first?.309-.15*f:-.124+.18*f)
  sky.material.uniforms.orbitTime.value=u
  ship.position.set(.219*ratio*depth+(first?f*(-3.39+5.32*f):.18*(1-f)),first?.28*f:.088+.474*f,-depth)
  ship.rotation.set(first?.145+.094*f:.112-.194*f,first?.51-.57*f:-.689-.203*f,first?.225-.173*f:-.217+.18*f)
  ship.scale.setScalar(Math.min(1,ratio*.559))
  ship.userData.distress(12+u*.28,true)
  renderer.render(kit.titleScene,camera)
  return true
 }
 return {draw,render}
}
