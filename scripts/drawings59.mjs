import fs from 'node:fs'
const read=f=>fs.readFileSync('src/'+f,'utf8')
const image=(name,x,y,w,h)=>`<image width="${w}" height="${h}" x="${x}" y="${y}" href="data:image/png;base64,${fs.readFileSync('src/plates59/'+name+'.png').toString('base64')}"/>`
const text=(x,y,s,color='#98cede',size=15,anchor='start')=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${anchor}">${s}</text>`
const lines=(d,dashed=false)=>`<path d="${d}" stroke="#6cb5d5" opacity="${dashed?.52:.73}" ${dashed?'stroke-dasharray="14 4 2 4"':''}/>`
const leader=(x,y,dx,dy,word,w)=>`<g stroke="#ffb474"><circle cx="${x}" cy="${y}" r="4"/><path d="M${x} ${y}l${dx} ${dy}h${w}"/></g>`+text(x+dx+(w>0?4:w+4),y+dy-9,word,'#ffc991',13)
const ring=(x,y,r)=>`<g transform="translate(${x},${y})" stroke="#72c7df" opacity=".73"><circle r="${r}"/><circle r="${r+6}" stroke-dasharray="1 6" stroke-width="4"/><path d="M-${r+15} 0h${2*r+30}M0-${r+15}v${2*r+30}"/></g>`
const pad=n=>('0'+n).slice(-2)
function plate(i,code,name,title,body){
 const page=pad(i+1)
 return `<g class="plate59" style="--lag:${-3*((5-i)%5)}s" font-family="Consolas,monospace" letter-spacing="1.4">
 `+text(1500,69,code+'　 +　 '+name+'　 /　 REV. 60','#96cbdf',16,'end')+
 text(1500,821,'E9　 /　 '+code+'　　 +　　 SHEET　 '+page+' / 05','#a0ccdf',16,'end')+
 text(100,659,title,'#a4eafa',18)+
 Array.from({length:5},(_,k)=>`<rect x="${101+k*38}" y="682" width="30" height="3" fill="${k===i?'#ffab65':'#28506a'}"/>`).join('')+
 body+'</g>'
}
export function drawings59(){
 const src=read('draft58.svg')
 const start=src.indexOf('<text x="1500" y="69"'),at=src.indexOf('<text x="666" y="187">'),end=src.indexOf('<g clip-path="url(#rail58)">')
 const hull='<g fill="#94c9da" font-size="15" letter-spacing="2">'+src.slice(at,end).replace('<!-- HULL58 -->',()=>read('hull55.svg')
    .replace(/<svg [^>]+>/, '<g stroke="#89e1ff" stroke-width=".9" fill="#0a2033">').replace('</svg>', '</g>')
    .replaceAll('xlink:href','href').replaceAll('id="','id="draft58-').replaceAll('url(#','url(#draft58-').replaceAll('href="#','href="#draft58-'))
 const raft=lines('M640 449H1480M1208 461V740M692 403v26m739-26v26M692 420H1431M686 426l12-12m727 12 12-12')+
  lines('M641 301h840M701 206v200M1416 206v200M645 603h542M1356 485v235',true)+
  text(658,180,'01   /   PORT')+image('berth',665,191,792,214)+
  leader(871,285,51,-95,'CABIN',70)+leader(1314,222,-40,-33,'B-03',-59)+
  text(1046,412,'26.90 M','#fdb579',13,'middle')+text(658,486,'02   /   OBLIQUE')+
  image('port',640,511,557,166)+leader(752,646,-31,52,'PRESSURE LOCK',138)+
  text(1232,486,'03   /   AFT')+ring(1355,608,105)+image('aft',1250,503,210,210)
 const suit=lines('M934 164v560M1182 164v560M648 711h824M660 217V695M654 223l12-12M654 701l12-12')+
  lines('M652 217H1478M651 461H1478M651 584H1478M651 695H1478M796 190v525M1058 191v524M1328 190v524',true)+
  text(689,182,'01   /   ANTERIOR')+text(968,182,'02   /   PROFILE')+text(1222,182,'03   /   POSTERIOR')+
  image('front',670,202,252,501)+image('side',946,202,224,501)+image('back',1202,202,252,501)+
  leader(967,322,24,-41,'EVA',46)+leader(1375,312,25,-55,'PLSS',58)+leader(794,422,43,40,'WINCH',61)+text(678,736,'DATUM   +   0.000','#9fd4df',13)
 const tools=lines('M641 444H1474M1261 161V736M690 412h525M690 707h525M685 417l10-10m516 10 10-10M685 712l10-10m516 10 10-10')+
  lines('M648 301h607M648 588h607M693 224v187M1210 221v190M693 498v208M1210 498v208',true)+
  text(658,180,'01   /   ARC     +     E9')+text(658,478,'02   /   T-03     +     E9')+
  image('arc',650,193,595,209)+image('kinetic',650,482,595,216)+
  leader(990,240,38,-52,'OPTICS',80)+leader(1037,587,68,-85,'T-03',66)+
  ring(1375,304,87)+ring(1375,590,87)+image('optic',1289,218,172,172)+image('muzzle',1289,504,172,172)+
  text(1375,188,'AXIAL','#a9d6e8',14,'middle')+text(1375,479,'AXIAL','#a9d6e8',14,'middle')
 const scan=lines('M1120 153v583M1133 446h348M677 208v482M671 214l12-12M671 696l12-12M657 691h437')+
  lines('M881 175v545M670 303h433M670 494h433M1141 317h335M1141 594h335M1309 185v545',true)+
  text(657,181,'01   /   ROTARY SCANNER')+text(1148,181,'02   /   DRIVE')+text(1148,479,'03   /   SENSOR HEAD')+
  image('scan',669,190,437,503)+image('motor',1138,194,340,234)+ring(1307,594,99)+image('head',1148,489,314,216)+
  leader(886,294,63,-82,'DRIVE',71)+leader(997,519,-73,76,'SCAN',-78)+text(682,729,'X–07　 /　 LAB','#ffbb79',13)
 return src.slice(0,start)+'</g>'+
  plate(0,'NE-01','GENERAL ARRANGEMENT','新地球号　 /　 舰体总图',hull)+
  plate(1,'LSV-09','RESCUE VESSEL','归途号　 /　 救生艇',raft)+
  plate(2,'EVA-07','POWERED EXOSKELETON','老方　 /　 舱外机甲',suit)+
  plate(3,'E9-WS','WEAPON SYSTEMS','破晓与惊雷　 /　 武器系统',tools)+
  plate(4,'X-07','SPECTRAL IMAGING','科研区　 /　 环轨扫描架',scan)+src.slice(end)
}
