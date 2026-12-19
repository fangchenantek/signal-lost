import * as T from 'three'
import {hullImage as img,port57,projection} from './plan47'
import {texture} from './art'
// The same dorsal projection and deck offsets as the ship atlas.
export function returnAir(){
 const chart=projection(0,54,886)
 const {ice,manifold,berth,equipment}=port57
 const nodes=[ice,[380,ice[1]],[350,ice[1]],[329,manifold[1]],manifold,
  [manifold[0],218],[300,239],berth,[300,equipment[1]],equipment].map(chart.point)
 const tex=texture(1200,600,()=>{})
 tex.generateMipmaps=false;tex.minFilter=T.LinearFilter
 const c=tex.image.getContext('2d')
 const plate=document.createElement('canvas');plate.width=1200;plate.height=600
 const g=plate.getContext('2d')
 const white='#e1faff',cyan='#73daff',red='#ff594f'
 function txt(ctx,s,x,y,n,col=white){
  ctx.font='600 '+n+'px Consolas,Microsoft YaHei';ctx.fillStyle=col;ctx.fillText(s,x,y,x>=920?221:n===32||n===24?169:1200-x)
 }
 function plateArt(){
  g.fillStyle='#03131f';g.fillRect(0,0,1200,600)
  g.strokeStyle='#123145';g.lineWidth=1
  for(let i=0;i<22;i++)for(let j=0;j<14;j++)g.strokeRect(11+i*40,58+j*40,40,40)
  if(img.naturalWidth){
   g.save();g.globalAlpha=.82;chart.paint(g)
   g.globalCompositeOperation='source-atop'
   g.fillStyle='#0c6d992b';g.fillRect(0,54,886,554);g.restore()
  }
  g.fillStyle='#102f42';g.fillRect(0,0,1200,61)
  txt(g,'新地球号 / 回气管网追踪',22,42,33)
  txt(g,'NE   +   AIR RETURN',661,40,25,cyan)
  txt(g,'03:21:48',1004,43,34)
  g.fillStyle='#051724';g.fillRect(886,61,314,550)
  g.strokeStyle='#297497';g.strokeRect(886,61,3,538)
  txt(g,'舰尾',31,574,20,cyan);txt(g,'舰艏 ›',713,574,20,cyan)
  for(const [x,y] of [nodes[0],nodes[4],nodes[9]]){
   g.strokeStyle='#d2f8ff';g.lineWidth=2
   g.beginPath();g.arc(x,y,22,0,Math.PI*2);g.stroke()
  }
 }
 let last=-1
 const draw=(v)=>{
  let key=Math.round(T.MathUtils.clamp(v,0,1)*80)
  if(last===key)return tex
  last=key
  const f=key/80
  c.drawImage(plate,0,0)
  const prog=f*(nodes.length-1),n=Math.floor(prog)
  c.save()
  c.lineJoin='round';c.lineCap='round';c.beginPath();c.moveTo(...nodes[0])
  for(let j=1;j<nodes.length&&j<=n;j++)c.lineTo(...nodes[j])
  const [a,b]=nodes[n],next=nodes[n+1]||nodes[n]
  const x=a+(next[0]-a)*(prog-n),y=b+(next[1]-b)*(prog-n)
  c.lineTo(x,y)
  c.strokeStyle='#240b19';c.lineWidth=14;c.stroke()
  c.shadowColor='#ff2415';c.shadowBlur=18;c.strokeStyle='#ff322e';c.lineWidth=9;c.stroke()
  c.fillStyle=white;c.beginPath();c.arc(x,y,8,0,Math.PI*2);c.fill();c.restore()
  const stops=[[0,...nodes[0],626,165,'冷库 07','科研甲板'],[4,...nodes[4],156,196,'共用回路','回流阀未闭合'],[9,...nodes[9],421,489,'LSV-09','末端采样异常']]
  for(let j=0;j<stops.length;j++){
   const [i,x,y,l,h,label,info]=stops[j] as any
   const k=132+148*j
   const live=prog>=i
   txt(c,('0'+(j+1))+'   /   '+(live?'检出':'待查'),920,k-25,23,live?red:cyan)
   txt(c,live?label:'···',920,k+20,39)
   txt(c,live?info:'',920,k+61,29,live&&j?red:cyan)
   if(!live)continue
   c.fillStyle=red;c.beginPath();c.arc(x,y,13,0,Math.PI*2);c.fill()
   c.fillStyle=white;c.beginPath();c.arc(x,y,5,0,Math.PI*2);c.fill()
   c.strokeStyle=red;c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(l+6,h);c.stroke()
   c.fillStyle='#320e1bee';c.fillRect(l,h-27,191,53);c.strokeRect(l,h-27,191,53)
   txt(c,j===2?'LSV-09 / B-03':label,l+13,h+11,j===2?24:32)
  }
  txt(c,key===80?'失联   /   NO LINK':'回溯中   '+Math.round(f*100)+'%',914,568,27,key===80?red:cyan)
  tex.needsUpdate=true
  return tex
 }
 plateArt()
 if(!img.naturalWidth)img.addEventListener('load',()=>{plateArt();last=-1},{once:true})
 return draw
}
