import * as T from 'three'
import emblem from './E9.svg'
import {attachment,displayCall,postAt,endAt} from './call38'
export {postAt,endAt}
export const rollAt=25.6
const S=T.MathUtils.smoothstep
const author=document.documentElement.lang==='en'?'FANG CHEN':'老方'
const company='易玖智能科技',creator='ChatGPT 6.3 Astra'
const groups=[
 ['主演','CAST',[[author,'易玖 CTO　/　自己饰演自己'],['佳佳','乘员撤离负责人']]],
 ['友情客串','SPECIAL APPEARANCES',[['夏天明','科研员　/　戒烟进行中'],['老夏','易玖创始人　/　特别声演']]],
 ['主创团队','FILMMAKERS',[['出品人 · 制片人',author],['原创故事',author],['联合编剧',author+'　×　'+creator],['导演',author+'　×　'+creator],['分镜 · 剪辑',creator],['程序 · 交互设计','Codex　/　'+creator]]],
 ['美术与视效','ART & VISUAL EFFECTS',[['美术指导',author],['角色概念图','GPT Image'],['标志原图','Qwen Image 2.1　/　E9'],['角色 · 舰体 · 场景建模','Three.js　/　程序化几何'],['骨骼与动作','Three.js　/　关节动画'],['灯光 · 冰晶 · 粒子特效','GLSL　/　WebGL 2']]],
 ['声音制作','SOUND',[['语音合成','阿里云百炼'],['对白模型','Qwen Audio 3.1 TTS'],['音色引擎','Plus　/　Flash'],['音乐 · 拟音','Web Audio API']]],
 ['技术制作','TECHNOLOGY',[['游戏逻辑','TypeScript　/　JavaScript'],['3D 实时渲染','Three.js　/　WebGL 2'],['仪表与贴图','Canvas 2D　/　SVG'],['音频后期','FFmpeg'],['构建 · 测试','esbuild　/　Playwright']]],
]
const roll=groups.map(([zh,en,rows])=>`<section><h3>${zh}<small>${en}</small></h3>${rows.map(([r,n])=>`<div><span>${r}</span><span>${n}</span></div>`).join('')}</section>`).join('')
export function reel(card){
 card.innerHTML=`<div class="film37"><div class="title37"><small>AN　 E9　 PRODUCTION</small><h2>深空失联</h2><div>S I G N A L　　 L O S T</div><p>新地球号　 /　 第十个心跳</p></div>
 <div class="mask37"><div class="crawl37">${roll}<section class="sign37">${emblem}<small>作者</small>${company}　${author}</section></div></div>
 <div class="skip37">空格　跳至彩蛋</div></div>
 <div class="after37"><small>NEW EARTH　 /　 INCOMING AUDIO</small>老夏　　<span>语音消息</span><div>${Array.from({length:48},(_,i)=>`<i style="height:${15+74*Math.abs(Math.sin(i*9.7)*Math.sin(i*.39))}%"></i>`).join('')}</div>
 ${attachment}</div>
 <div class="black37"></div><div class="last37"><small>深空失联　 /　 第十个心跳</small><div>THE END</div><span>作者　 ${company}　 ${author}</span></div><footer></footer><aside>R　重播尾声　　 ·　　 刷新页面返回封面</aside>`
 const q=name=>card.querySelector(name),film=q('.film37'),title=q('.title37'),strip=q('.crawl37'),mask=q('.mask37'),blind=q('.black37'),last=q('.last37'),footer=q('footer'),post=q('.after37'),exit=q('aside'),skip=q('.skip37')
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
  blind.style.opacity=String(Math.max(S(t,24.37,rollAt)*(1-S(u,0,1.02)),S(t,postAt-1.18,postAt)*(1-S(t,postAt,postAt+.96)),S(t,endAt-1.4,endAt)))
  last.style.opacity=String(S(t,endAt+.06,endAt+1.67))
  exit.hidden=t<endAt+3.73
 }
 function render(renderer,kit,t){
  if(t<rollAt||t>=postAt)return false
  const u=t-rollAt,ratio=innerWidth/innerHeight
  camera.aspect=ratio;camera.updateProjectionMatrix()
  kit.cover(null)
  const ship=kit.ship,sky=kit.titleScene.children.find(o=>o.material?.uniforms?.earth)
  sky.rotation.set(-.112+.008*u,-.28,.268-.009*u);sky.material.uniforms.orbitTime.value=u
  ship.position.set(.225*ratio*(10+u*.09),-.14+.013*u,-10-u*.09)
  ship.rotation.set(.256+.14*Math.sin(u*.057),.37+.036*u,.169+.092*Math.cos(u*.13))
  ship.scale.setScalar(Math.min(1,ratio*.51))
  ship.userData.distress(12+u*.28)
  renderer.render(kit.titleScene,camera)
  return true
 }
 return {draw,render}
}
