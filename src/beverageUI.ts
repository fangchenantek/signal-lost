import * as T from 'three'
import {bevel,face,black,steel,lamp} from './atelier'
import {texture,V,tube} from './art'
const W=1200,H=720,cyan='#77f5de',aqua='#9abeda',orange='#ffb759',S=T.MathUtils.smoothstep
const events=[]
const press=(t,x,y,ch='')=>events.push({t,x,y,ch})
const pad=['123','456','789','←0↲']
const rows=['1234567890','QWERTYUIOP','ASDFGHJKL','ZXCVBNM']
const key=(i,j)=>[600+(i-(rows[j].length-1)*.5)*110,291+87*j]
const pin=(i,j)=>[719+i*167,211+129*j]
;[9,0,3,1,0,7].forEach((k,i)=>{const j=pad.findIndex(a=>a.includes(k+''));press(8.78+i*.358,...pin(pad[j].indexOf(k+''),j),'•')})
press(11.025,...pin(2,3))
press(12.187,325,335)
press(12.956,861,533)
const cmd='COLA 2X9'
;[...cmd].forEach((ch,i)=>{
 const j=rows.findIndex(a=>a.includes(ch))
 const [x,y]=j<0?[487,642]:key(rows[j].indexOf(ch),j)
 press(13.663+i*.339,x,y,ch)
})
press(16.555,970,642)
press(17.972,884,585)
export const overtime=9.1
export function serviceClock(t){return t<8.37?t:t<18.15?8.37+(t-8.37)*.68/9.78:t-overtime}
export function kiosk(p,tone){
 bevel(p,steel,.582,1.117,.532,.423,.277,.035,.012)
 bevel(p,black,.582,1.117,.553,.397,.256,.015,.009)
 for(let x of [.383,.781])for(let y of [1.004,1.23])tube(p,black,x,y,.557,.009,.017,.009).rotation.x=1.57
 const lcd=texture(W,H,()=>{}),c=lcd.image.getContext('2d')
 const panel=face(p,new T.MeshBasicMaterial({map:lcd,toneMapped:false}),.582,1.117,.562,.373,.224)
 const light=lamp(p,0x72eafe,.576,1.131,.675,0,.412)
 let marker=''
 function text(s,x,y,size,col=cyan,mid=false){
  c.textAlign=mid?'center':'left';c.textBaseline='middle'
  c.fillStyle=col;c.font='600 '+size+'px Consolas, "Microsoft YaHei",monospace';c.fillText(s,x,y)
 }
 function rect(x,y,w,h,bg){c.fillStyle=bg;c.fillRect(x,y,w,h)}
 function btn(x,y,w,h,label,on=false){
  rect(x-w/2,y-h/2,w,h,on?cyan:'#1c3c4c')
  text(label,x,y,Math.min(39,h*.52),on?'#003138':'#d7f4ff',true)
 }
 function paint(t){
  const last=events.filter(e=>e.t<=t).at(-1)
  const pulse=last?Math.max(0,1-(t-last.t)*4.6):0
  const stage=t<8?0:t<11.025?1:t<11.787?2:t<12.956?3:t<16.555?4:t<17.972?5:6
  const tick=stage===2||pulse>0||stage===6&&t<19?Math.floor(t*30):Math.floor(t*2)
  const tag=stage+'-'+tick
  if(marker===tag||stage===6&&t>20&&marker==='idle')return
  marker=stage===6&&t>20?'idle':tag
  rect(0,0,W,H,'#03101c')
  if(!stage){lcd.needsUpdate=true;return}
  for(let i=0;i<W;i+=42)rect(i,0,1,H,'#0f2533')
  rect(0,0,W,96,'#103346');rect(0,0,16,96,cyan)
  text('E9   //   GALLEY   03',47,49,37)
  text('LOCAL   ·   '+(stage<3?'LOCKED':'CTO / FANG'),786,49,31,stage<3?orange:cyan)
  if(stage===1||stage===2){
   text('维护登录',55,191,59,'#ffffff')
   text('USER     admin',55,289,38,aqua)
   text('PIN',55,394,34,aqua)
   const dots=events.filter(e=>e.t<=t&&e.ch==='•').length
   text('● '.repeat(dots),172,396,35)
   rect(54,449,487,4,'#356079')
   text(stage===1?'请验证管理员身份':'正在核对工牌…',54,533,38,orange)
   if(stage===2)rect(54,619,485*S(t,11.03,11.64),9,cyan)
   pad.forEach((r,j)=>[...r].forEach((k,i)=>{const [x,y]=pin(i,j);btn(x,y,147,106,k,j===3&&i===2)}))
  }else if(stage===3){
   text('欢迎回来，方工。',58,175,50,'white')
   text('AUTHORIZED   /   09',761,177,33)
   btn(325,335,521,124,'出货控制',t>=12.187)
   btn(861,335,502,124,'温控记录')
   btn(325,533,521,124,'库存盘点')
   btn(861,533,502,124,t<12.187?'系统信息':'指令模式   →',t>=12.187)
  }else if(stage===4){
   rect(41,119,1118,109,'#102534')
   let letters=events.filter(a=>a.t>13&&a.t<=t).map(a=>a.ch).join('')
   text('FANG > '+letters+(tick%2?'_':''),71,172,51)
   rows.forEach((r,j)=>[...r].forEach((k,i)=>{const [x,y]=key(i,j);btn(x,y,99,75,k)}))
   btn(487,642,632,71,'SPACE');btn(970,642,286,71,'执行  ↵',true)
  }else if(stage===5){
   text('COLA 2X9',65,180,48)
   text('解析结果   /   9 人  ×  每人 2 罐',65,295,48,'#ecffff')
   text('共 18 罐。确认全部发放？',65,404,57,orange)
   btn(321,585,489,110,'取消');btn(884,585,489,110,'确认发放',true)
  }else{
   text('BATCH   /   18',58,194,71)
   text('出货授权成功',58,309,55,'#ecffff')
   for(let j=0;j<18;j++)rect(61+j*60,404,49,57,j<18*S(t,17.98,18.95)?cyan:'#1d4252')
   text('费用归属    /    技术部 · 团队建设',58,584,43,orange)
  }
  if(pulse>0){
   c.globalAlpha=pulse;c.strokeStyle='#efffff';c.lineWidth=6;c.beginPath();c.arc(last.x,last.y,61-34*pulse,0,Math.PI*2);c.stroke();c.globalAlpha=1
  }
  for(let i=0;i<H;i+=5)rect(0,i,W,1,'#00000019')
  lcd.needsUpdate=true
 }
 function sound(t,dt){
  for(const e of events)if(t>=e.t&&t-dt<e.t)tone(e.ch?1080+(e.x%190):1580,.066,918,.042,'triangle')
  if(t>=11.72&&t-dt<11.72)tone(620,.216,1280,.065)
 }
 function draw(t,hand){
  if(t<7.37){panel.visible=false;light.intensity=0;return}
  panel.visible=true;paint(t)
  light.intensity=t<18.74?.041:.008
  if(t<8.12||t>18.484)return
  const ix=events.findIndex(a=>a.t>t),n=ix<0?events.length:ix
  const a=events[n-1]??{t:8.07,x:1160,y:957},b=events[n]??{t:18.49,x:1170,y:1022}
  let q=S(t,a.t,b.t),x=T.MathUtils.lerp(a.x,b.x,q),y=T.MathUtils.lerp(a.y,b.y,q)
  const dz=.007+Math.sin(q*Math.PI)*Math.min(.093,.104*(b.t-a.t))
  const r=hand.root;r.visible=true
  r.rotation.set(.61+.108*y/H,Math.PI+.613-.249*x/W,.29,'YXZ')
  hand.joints.forEach((list,j)=>list.forEach((o,k)=>o.rotation.x=j===3?-.051:j===4?-.63:-.791))
  const hit=panel.localToWorld(new V(x/W-.5,.5-y/H,dz))
  const end=hand.joints[3][2].localToWorld(new V(0,0,-.032))
  r.position.add(hit.sub(end))
 }
 return {sound,draw}
}
