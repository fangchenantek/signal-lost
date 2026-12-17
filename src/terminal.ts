import * as T from 'three'
import {texture} from './art'
import {bootLines} from './post'
import {computer} from './xt'
const clamp=T.MathUtils.clamp
// Seconds relative to the red switch going up. The first ten seconds use the XT reference POST directly.
export const POWER=1.63,EDIT=16.9,WRITE=POWER+EDIT,EMPTY=WRITE+7.19
const cn='新地球号    /    私人日志\n\n救生舱已脱离。\n九个人，全部平安。\n\n从今天起，我决定给自己\n放一个很长很长的'
const prompt='C:\\>',cc=prompt+'CD CCDOS',start=prompt+'CCDOS',log=prompt+'EDIT FANG.LOG'
const command=(p,t)=>p.slice(0,4+Math.max(0,Math.floor(t*6.6)))
const ccBoot=[
 'CC-DOS   Chinese Character Disk Operating System','(C) Chinese Character Support System',
 '  Loading 16 x 16 dot-matrix font  HZK16 ... OK',
 '  Installing display driver ............... OK',
 '  Loading PY input method ................ OK',
 '  GB2312-80    40 x 25    Ready.','']
export function machine(p){
 const tex=texture(1440,700,()=>{})
 tex.generateMipmaps=false;tex.minFilter=T.LinearFilter
 const pc=computer(new T.MeshBasicMaterial({map:tex,toneMapped:false}));p.add(pc.scene)
 pc.scene.position.set(1.46,.8,-3.04);pc.scene.scale.setScalar(.013)
 const g=tex.image.getContext('2d')
 const spill=new T.PointLight(0x58ffa2,0,.71,1.5)
 spill.position.set(1.46,1.16,-2.913);p.add(spill)
 let prev='',key='',phase='OFF',line=''
 function update(t,seconds,done){
  let boot=seconds-POWER,on=done||boot>=0
  let lines=[],delta=done?10:seconds-WRITE,typing=delta>=0&&delta<7.14,edit=done||delta>=-.61
  let n=clamp(Math.floor(delta*cn.length/7.14),0,cn.length)
  let cursor=t*2%1<.62?'_':' ',busy=boot>=5.9&&boot<8.36||boot>=11&&boot<13.65||boot>15.58&&boot<16.6
  phase=!on?'OFF':edit?'EDIT':boot<5.6?'POST':boot<10?'PC DOS':boot<13.9?'CC-DOS':'COMMAND'
  if(on){
   lines=bootLines(boot*1000)
   if(boot>=10){
    if(boot<11.06)lines.push(command(start,boot-10)+cursor)
    else{
     lines.push(start,...ccBoot.slice(0,Math.floor((boot-11.06)*2.67)+1))
     if(boot>=13.9)lines.push(command(log,boot-13.9)+(boot<16.04?cursor:''))
    }
   }
   if(edit)lines=(cn.slice(0,n)+(done===2?'假。':'')).split('\n')
  }
  line=lines.at(-1)||''
  pc.power.rotation.x=on?.32:-.32
  pc.led.material.color.setHex(busy&&Math.sin(39*t)>-.48?0xff3612:0x491807)
  spill.intensity=on?.031+.004*Math.sin(t*13):0
  let tap=typing||boot>10&&boot<11||boot>13.9&&boot<16.01
  let next=tap?Object.keys(pc.keys)[Math.floor(t*9)%48]:''
  if(key!==next){if(pc.keys[key])pc.keys[key].position.y+=.39;if(pc.keys[next])pc.keys[next].position.y-=.39;key=next}
  let tag=phase+lines.join('|')+(edit?cursor:'')
  if(tag===prev)return
  prev=tag
  g.setTransform(2,0,0,2,0,0);g.shadowBlur=0
  g.fillStyle=on?'#07160e':'#0e1415';g.fillRect(0,0,720,350)
  function write(str,x,y,bright=false){
   g.fillStyle=bright?'#06210c':'#8aff9e';g.shadowBlur=bright?0:6;g.shadowColor='#32ff72'
   g.font='bold 15px Consolas,monospace'
   for(let c of str){let w=c.charCodeAt(0)>127?18:9;g.fillText(c,x,y,w);x+=w}
  }
  if(on&&!edit)lines.slice(-25).forEach((s,i)=>write(s,8,i*14+16))
  if(edit){
   g.fillStyle='#7bf999';g.fillRect(4,5,712,18);g.fillRect(4,326,712,18)
   write('  File    Edit    Search    Options                                     Help',10,19,true)
   write('FANG.LOG    C:\\                             CC-DOS    GB2312    [ 拼音 ]',12,340,true)
   g.strokeStyle='#78e097';g.lineWidth=.66;g.strokeRect(9,33,702,285)
   g.fillStyle='#07160e';g.fillRect(295,23,130,20);write('  FANG.LOG  ',305,37)
   g.font='bold 20px SimSun, "Microsoft YaHei",monospace'
   lines.forEach((s,i)=>g.fillText(s+(i===lines.length-1?cursor:''),35,68+30*i))
  }
  g.shadowBlur=0
  if(on){g.fillStyle='#00140730';for(let i=0;i<350;i+=2)g.fillRect(0,i,720,.75)}
  const v=g.createRadialGradient(366,165,120,360,175,425);v.addColorStop(0,'transparent');v.addColorStop(1,'#00110780')
  g.fillStyle=v;g.fillRect(0,0,720,350)
  const glint=g.createLinearGradient(49,0,157,271)
  glint.addColorStop(0,'#e9d4ac33');glint.addColorStop(.34,'#83a4c009');glint.addColorStop(.38,'#8ca1b312');glint.addColorStop(.39,'#00000000');glint.addColorStop(1,'transparent')
  g.fillStyle=glint;g.fillRect(0,0,720,350);tex.needsUpdate=true
 }
 return {update,status:()=>({phase,line})}
}
export function bootNoise(tone,u,dt){
 const now=u-POWER
 function on(k,f,l,end,v=.049,wave='square'){if(now-dt<k&&now>=k)tone(f,l,end,v,wave)}
 on(-.016,153,.14,39,.16,'triangle');on(.025,93,.076,48,.14)
 for(let j=0;j<15;j++)on(.012+j*.14,40+j*4,.3,48+j*4,.021,'triangle')
 on(5.4,880,.28,880,.051)
 for(let k of [5.9,7.23,8.05,11.07,12.04,13.08,15.91])for(let i=0;i<6;i++)on(k+i*.082,95+i*13,.09,86,.03)
 for(let a of [10.06,13.97])for(let j=0;j<(a===10.06?6:14);j++)on(a+j*.152,242+j%5*14,.039,62,.063,'triangle')
}

