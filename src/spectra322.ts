import * as T from 'three'
import {at,bevel,face,black,ice} from './atelier'
import {texture,box} from './art'
import {ceramic,enamel,alloy} from './optics322'

// In-universe instrument. All traces and the depth map share one synthetic
// spectral model. Depth 4.8 mm contains an extra narrow peak at 612 nm.
function plots(c){
 const tau=Math.PI*2,white='#e0f7ff',cyan='#5bdcff',gold='#ffb154',mint='#69f3c6',dim='#78a9c4',red='#ff6952'
 const rect=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x,y,w,h)}
 const line=(v,col,n=2)=>{c.beginPath();for(const [x,y] of v)c.lineTo(x,y);c.strokeStyle=col;c.lineWidth=n;c.stroke()}
 const txt=(s,x,y,n,col=white,align='left')=>{c.font='600 '+n+'px Consolas,Microsoft YaHei';c.textAlign=align;c.fillStyle=col;c.fillText(s,x,y)}
 const arc=(x,y,r,col,n=2,a=0,b=tau)=>{c.strokeStyle=col;c.lineWidth=n;c.beginPath();c.arc(x,y,r,a,b);c.stroke()}
 const gauss=(x,w)=>Math.exp(-.5*(x/w)**2)
 const sample=(nm,z)=>.052+.008*Math.sin(nm*.85+z*4)+.24*gauss(nm-451,7)+.11*gauss(nm-480,13)+.37*gauss(nm-528,4)+.23*gauss(nm-583,16)+.09*gauss(nm-704,7)+.825*gauss(nm-612.4,3.46)*gauss(z-4.8,.246)+.172*gauss(nm-659,5)*gauss(z-4.8,.436)
 const grid=(x,y,w,h,n,m)=>{
  rect(x,y,w,h,'#051e2e')
  for(let i=0;i<=m;i++)rect(x,y+i*h/m,w,1.6,'#1b4258')
  for(let i=0;i<=n;i++)rect(x+w*i/n,y,1.6,h,'#1b4258')
 }
 function panel(x,y,w,h,msg,tag){
  rect(x,y,w,h,'#081c2a');rect(x,y,w,62,'#123347');rect(x,y,7,62,cyan)
  txt(msg,x+27,y+42,31);txt(tag,x+w-20,y+41,24,cyan,'right')
 }
 rect(0,0,3072,1024,'#020e19')
 txt('E9    /    04     +     陨冰分层光谱',44,66,44)
 txt('CORE   07-A      /      03:17:06     +     128  SLICES      ·      ΔZ   50 μm',1027,61,29,dim)
 txt('●   双脉冲    /    LOCAL',3012,64,35,gold,'right')
 panel(32,106,1064,457,'01    发射谱对照','λ  /  nm     +     0.5 nm / bin')
 grid(121,244,912,238,16,5)
 txt('─   Z  1.2 mm',124,219,26,cyan);txt('─   Z  4.8 mm',416,219,26,gold);txt('峰位  612.4 nm',796,219,26,gold)
 for(let i=0;i<6;i++)txt((1-i*.2).toFixed(1),108,253+i*47.6,23,dim,'right')
 for(let i=0;i<9;i++)txt(420+40*i,121+i*114,514,24,dim,'center')
 for(let i=0;i<2;i++){
  const v=[]
  for(let j=0;j<=640;j++){
   const y=sample(420+j*.5,i?4.8:1.2)
   v.push([121+j*912/640,482-y*238])
   if(i)rect(121+j*912/640,482-y*238,1.46,y*238,'#ffac3916')
  }
  line(v,i?gold:cyan,3.5)
 }
 rect(669,244,2,236,'#ffab5966')
 arc(669,264,12,gold,3);line([[680,265],[731,279],[866,279]],gold,2)
 txt('SNR   24.7 dB',740,311,23,white)
 panel(32,585,1064,411,'02    深度 × 波长','RELATIVE  INTENSITY   /   a.u.')
 for(let i=0;i<320;i++)for(let j=0;j<128;j++){
  const nm=420+i,z=j*.05,v=sample(nm,z)*(.74+.24*Math.sin(z*2+i*.028))+.061*Math.sin(81.2*i+j*81.75)**2
  const t=Math.min(1,v*1.92)
  rect(121+i*2.85,697+j*1.818,3,2.05,'rgb('+[Math.floor(9+241*t**2),Math.floor(28+193*t),Math.floor(59+143*Math.sin(t*3.41))].join(',')+')')
 }
 for(let i=0;i<5;i++)txt((1.6*i).toFixed(1),105,705+58.2*i,23,dim,'right')
 for(let i=0;i<9;i++)txt(420+40*i,121+i*114,967,24,dim,'center')
 txt('mm',67,676,20,dim);txt('nm',1054,967,21,dim)
 c.setLineDash([8,7]);line([[121,871],[1033,871]],white);line([[669,697],[669,930]],gold);c.setLineDash([])
 arc(669,871,28,gold,3)
 panel(1118,106,839,890,'03    光学切片   /   096','ROI   6.3 mm')
 const cx=1538,cy=527
 for(let j=0;j<256;j++){
  const t=tau*j/256,r=j%16?334:351
  line([321,r].map(a=>[cx+a*Math.cos(t),cy+a*Math.sin(t)]),j%16?'#356178':white,j%16?2:4)
 }
 for(let r of [93,171,247,311])arc(cx,cy,r,'#336075',2)
 for(let j=0;j<10;j++)arc(cx,cy,299,j===7?gold:cyan,5,j*.628,j*.628+.497)
 for(let i=0;i<9674;i++){
  const a=i*2.39996,r=278*Math.sqrt(i/9674)*(.96+.032*Math.sin(6*a))
  const x=r*Math.cos(a),y=r*Math.sin(a)
  const v=.5+.16*Math.cos(y*.056+x*.027)+.13*Math.sin(x*.096+y*.084)+.23*Math.cos(y*.16+Math.sin(x*.05)*4)
  rect(cx+x,cy+y,3+v*4,3+v*3,Math.abs(x-61*Math.sin(y*.022))<20&&Math.abs(y)<207?'#ffc45c':'rgba(58,215,246,'+v*.678+')')
 }
 line([[cx-303,cy],[cx+303,cy]],'#ffffff60')
 line([[cx,cy-303],[cx,cy+303]],'#ffffff60')
 arc(cx+57,cy+78,32,gold,3);line([[cx+89,cy+78],[cx+158,cy+122],[cx+271,cy+122]],gold)
 txt('X–07',cx+167,cy+111,29,gold)
 rect(1173,911,166,6,white);txt('1.0 mm',1174,954,24);txt('Z    4.800 mm',1900,947,30,cyan,'right')
 panel(1979,106,1059,457,'04    探针响应   /   时间域','2 CHANNELS   ·   500 Hz')
 txt('A     参考时钟',2061,219,26,mint);txt('B     包体回波',2390,219,26,gold);txt('Δt   +184 ms',2981,219,27,red,'right')
 grid(2062,244,909,239,16,6)
 for(let i=0;i<2;i++){
  const pts=[]
  for(let k=0;k<910;k++){
   const d=4*k/909-.347-i*.184,phase=d-.82*Math.round(d/.82)
   const y=gauss(phase,.022)-.35*gauss(phase+.04,.018)+.234*gauss(phase-.16,.05)-.213*gauss(phase-.066,.019)
   pts.push([2062+k,327+i*115-74*y+2.67*Math.sin(k*2.16+i)])
  }
  line(pts,i?gold:mint,3)
 }
 for(let i=0;i<=8;i++)txt((i*.5).toFixed(1),2062+909*i/8,516,23,dim,'center')
 txt('s',3008,516,24,dim)
 panel(1979,585,1059,411,'05    光谱残差    /    拟合结果','R²   0.974')
 ;['组分','λ / nm','相对强度','Δ BASE','判读'].forEach((m,j)=>txt(m,[2021,2187,2426,2642,2871][j],696,25,dim))
 ;[['ICE','451.0','0.296','+0.003','正常'],['Si–O','528.0','0.417','−0.007','正常'],['REF','583.0','0.284','+0.004','正常'],['X–07','612.4','0.917','+0.825','异常']].forEach((row,i)=>{
  const y=752+64*i
  rect(2003,y-36,1011,54,i===3?'#47291f':i%2?'#0d2637':'#102c40')
  row.forEach((val,j)=>txt(val,[2021,2187,2426,2642,2871][j],y,29,i===3?gold:j===4?mint:white))
  for(let j=0;j<10;j++)rect(2548+j*7,y-19,5,19,Number(row[2])*10>j?i===3?gold:cyan:'#254457')
 })
}
export function spectra(p){
 const g=at(p,17.55,1.551,9.243,Math.PI)
 bevel(g,enamel,0,0,0,6.565,2.463,.208,.069)
 bevel(g,black,0,0,.108,6.249,2.171,.043)
 const plot=texture(3072,1024,plots),idle=texture(1536,512,c=>{
  c.fillStyle='#071826';c.fillRect(0,0,1536,512)
  c.fillStyle='#89d9ef';c.font='bold 32px Consolas';c.fillText('NE   /   OPTICAL TOMOGRAPHY                                    LINK   07-A',73,84)
  c.fillRect(74,116,1388,2)
  c.font='bold 64px Microsoft YaHei';c.fillStyle='#ffe0a4';c.fillText('等待环扫数据',72,265)
  c.fillStyle='#abd5e7';c.font='36px Microsoft YaHei';c.fillText('05   检修桥      /      回转机构离线',74,355)
  for(let i=0;i<64;i++){c.fillStyle=i%8?'#215068':'#8bd8eb';c.fillRect(74+i*22,425,5,i%8?14:25)}
  for(let i=0;i<5;i++){c.beginPath();c.arc(1274,263,61+i*15,i*1.6,i*1.6+4.98);c.lineWidth=5;c.strokeStyle=i===4?'#ffb35c':'#38719a';c.stroke()}
 })
 const display=new T.MeshBasicMaterial({map:idle})
 face(g,display,0,0,.131,6.159,2.053)
 for(const s of [-1,1]){
  bevel(g,ceramic,3.211*s,0,.12,.117,2.218,.078)
  for(let j=0;j<5;j++)box(g,enamel,s*3.211,.529-j*.186,.161,.069,.106,.011)
  for(let j of [-1,1]){
   box(g,ice,s*1.831,j*1.133,.113,2.135,.016,.011)
   for(let k=0;k<12;k++)box(g,alloy,s*(.086+.047*k),j*1.113,.113,.027,.079,.016)
  }
 }
 return ready=>{display.map=ready?plot:idle}
}
