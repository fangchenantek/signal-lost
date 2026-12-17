import plan from './plan47'
import {rooms,bridges,ramps} from './layout'
const $=id=>document.getElementById(id)
const names=['休眠','转运厅','货运舱','医疗舱','聚变核心','救援坞','','','','','','','','','生活区','','导航舱']
const hull=document.createElement('div')
hull.id='ship31'
hull.innerHTML=`<header><strong>新地球号</strong><small> NEW EARTH　 /　 VESSEL PLAN</small><b id="deck31"></b></header>
<div class="outline"><img src="`
 +plan+`"><svg viewBox="0 0 620 388">
 <g class="leaders">
 <path d="M19 194H601M56 127L38 107H13M56 260L38 280H13M554 174L574 152H604M555 212L574 234H604M328 132V79H403M458 183L492 97H536M404 146L440 44H530M332 265V314H407M485 214L506 279H563"/>
 </g>
 <g class="labels"><text x="12" y="102">主推进器</text><text x="12" y="292">舰尾　AFT</text><text x="568" y="146">舰艏　FWD</text><text x="574" y="245">探测阵列</text>
 <text x="334" y="74">主甲板　01 / 02</text><text x="334" y="326">右舷　STARBOARD</text>
 <text x="443" y="39">左舷　PORT</text><text x="492" y="91">科研甲板　04</text><text x="510" y="290">居住甲板　03</text></g>
 <g transform="translate(105,132) scale(2.04,1.52)" id="under31">`+rooms.map(([x,z,b,d],i)=>`<rect x="`+x+`" y="`+z+`" width="`+(b-x)+`" height="`+(d-z)+`" fill="#0d3044" stroke="#74d8ee" stroke-width=".5"/>`).join('')+
 [...bridges,...ramps].map(([x,z,b,d],i)=>`<rect x="`+x+`" y="`+z+`" width="`+(b-x)+`" height="`+(d-z)+`" fill="`+(i<bridges.length?'#375f72':'#80613e')+`"/>`).join('')+
 rooms.map(([x,z,b,d],i)=>names[i]?`<text x="`+((x+b)/2)+`" y="`+((z+d)/2+1)+`" text-anchor="middle" font-size="3.6" fill="white">`+names[i]+`</text>`:'').join('')+
 `<g id="baseTrace"></g></g>
 <path d="M326 148L363 148L383 171L383 190" stroke="#ffbc71" stroke-width="1.25" stroke-dasharray="3 2" fill="none"/>
 <g id="upper31" transform="translate(367 202) scale(2.21)">
 <path d="M-4.6 -3.8H11.5V-2.6H14.5V-3.8H20.6V1.3H14.5V.1H11.5V1.3H4.6V3.8H-4.6ZM4.6 -3.8V-2.23M4.6 -.28V1.3M11.5 -2.6V.1M14.5 -2.6V.1" stroke="#8aeaff" stroke-width=".27" fill="#103d53"/>
 <path d="M12 -3.8V-13.56H23.13V-3.8Z" stroke="#87dcff" stroke-width=".2" fill="#10283b"/><circle cx="17.55" cy="-8.15" r="2.74" fill="#285579" stroke="#98e5ff" stroke-width=".16"/><path d="M12.58 -8.85H15.82V-7.3H12.58Z" fill="#bc814f"/><text x="17.55" y="-11.4" font-size="1.51" text-anchor="middle" fill="#ddf6ff">扫描厅</text><path d="M11.5 -2.6h3V.1h-3Z" fill="#d68f45"/>
 <rect x="-5" y="3.8" width="10" height="8" fill="#234454" stroke="#72eafa" stroke-width=".18"/><text x="-2.5" y="9" fill="#f6cd89" font-size="1.8">S-02</text><g fill="white" font-size="1.66" text-anchor="middle"><text y=".4">私人舱</text><text x="8" y="-.8">观景廊</text><text x="17.52" y="-.8">科研区</text></g>
 <path d="M14.5 1.3H12V9.6H23.1V1.3H20.6" fill="#10475a" stroke="#83e8f5" stroke-width=".23"/><text x="17.55" y="6.44" text-anchor="middle" font-size="1.66" fill="white">分析中心</text>
 <path d="M23 -12.25H42V-5.18H23Z" fill="#1c4957" stroke="#93ebff" stroke-width=".18"/><text x="32" y="-8" text-anchor="middle" font-size="1.6" fill="white">冷链转运</text>
 <path d="M42 -10H46V-31H71V-11H82V-10H86V-15H99V-2H86V-7H82V-6H66V-16H51V-6H42ZM54 -26H64V-21H54Z" fill="#144654" stroke="#83e8f5" stroke-width=".23"/><text x="89" y="-8" font-size="1.58" fill="white">主舰桥</text><g id="topTrace"></g></g>
 <path d="M396 202L396 243H471" fill="none" stroke="#ffb576" stroke-width=".8"/><text x="442" y="239" font-size="6" fill="#ffcd99">升降井</text>
 <circle id="beacon" fill="none" r="6.5" stroke="#fff" stroke-width=".85"/>
 </svg></div>
 <footer><span id="shipgoal"></span><small>橙色　目标 / 升降机　　　TAB　收起</small></footer>`
document.body.append(hull)
export function map31(open,high,x=0,z=0,yaw=0,deck='',goal='',tx=0,tz=0){
 hull.hidden=!open
 if(!open)return
 local.hidden=!high
 if(high)inset(deck.slice(0,2),x,z,yaw,tx,tz)
 $('deck31').textContent=deck
 $('shipgoal').textContent=goal
 let ox=high?367:105,oy=high?202:132,sx=high?2.21:2.04,sy=high?2.21:1.52
 $('beacon').setAttribute('cx',String(ox+sx*x));$('beacon').setAttribute('cy',String(oy+sy*z))
 $('under31').style.opacity=high?'.56':'1';$('upper31').style.opacity=high?'1':'.63'
 $('baseTrace').innerHTML=high?'':$('deckRoute').innerHTML
 $('topTrace').innerHTML=high?`<circle cx="`+tx+`" cy="`+tz+`" r="1.1" fill="#ffb362"/><path d="M0 -1.55L-1 1L0 .6L1 1Z" transform="translate(`+x+' '+z+') rotate('+(-yaw*57.2958)+`)" fill="white" stroke="#031823" stroke-width=".2"/>`:''
}
const smallHull=document.createElement('img')
smallHull.src=plan;smallHull.className='smallHull'
$('chart').append(smallHull)
map31(false,false)


const local=document.createElement('aside')
local.id='local31'
hull.append(local)
let last=''
function inset(upper,x,z,yaw,gx,gz){
 let top=upper==='04'||upper==='05',small=top?(x>82?'78 -16.35 24.65 16.85':x>37?'35 -35 54 36':'10.2 -14.4 33.45 25.1'):z>1.3?'-7 -4.71 22.5 16.94':'-5.24 -5.4 20.59 10.8'
 const id=small
 if(last!==id){
  last=id
  local.innerHTML='<strong>'+ (top?x>37?'04　 /　舰桥与转运':'04–05　 /　科研与扫描':'03　 /　居住甲板')+'</strong><svg viewBox="'+small+'">'+
 (top?`<path d="M12 -3.8V-13.56H23.13V-3.8Z" stroke="#87dcff" stroke-width=".09" fill="#10283b"/>
 <path d="M42 -10H46V-31H71V-11H82V-10H86V-15H99V-2H86V-7H82V-6H66V-16H51V-6H42ZM54 -26H64V-21H54Z" fill="#134554" stroke="#83e8f5" stroke-width=".18"/><g fill="#ffbf82" font-size="1.48"><text x="55" y="-23">水循环厅</text><text x="72" y="-12">回风站</text><text x="80" y="-4">B-09</text></g><g font-size="1" fill="white"><text x="87" y="-11.12">遥测</text><text x="87" y="-5.56">调电</text><text x="93" y="-8.45">主控席</text></g><path d="M23.1 -12.28H42.2V-5.12H23.1Z" fill="#173646" stroke="#8bedff" stroke-width=".17"/>
 <path d="M23 -9.62V-7.78" stroke="#ffaa4a" stroke-width=".39"/>
 <g font-size=".92" fill="#c6ecf6"><text x="25.3" y="-8.25">冷链转运</text><text x="37" y="-10.15">❄ 07</text><text x="37" y="-6.62">❄ 06</text><text x="17.9" y="-12.53">R-07</text></g>
 <circle cx="17.55" cy="-8.15" r="2.73" fill="#234764" stroke="#98e5ff" stroke-width=".11"/>
 <path d="M12.62 -8.94H15.82V-7.35H12.62Z" fill="#9d6837" stroke="#ffd699" stroke-width=".094"/>
 <g fill="#ffeda9" font-size=".56"><text x="12.37" y="-9.48">检修台</text><text x="16.94" y="-8.15">陨冰</text><text x="18.86" y="-4.14">气闸</text></g>
 <path d="M14.5 -.28V1.3H12V9.6H23.1V1.3H20.6V-3.8H14.5V-2.23" fill="#123043" stroke="#83e8f5" stroke-width=".12"/>
 <path d="M14.85 3.92H20.31M19.96 .24V-2.87M12.94 2.3V8.64M22.24 2.84V8.47" stroke="#496274" stroke-width=".91" fill="none"/>
 <circle cx="17.55" cy="6.95" r="1.16" stroke="#66f6ff" stroke-width=".1" fill="#19596b"/>
 <g font-size=".65" text-anchor="middle" fill="#b1efff"><text x="17.55" y="7.18">全息</text><text x="13.67" y="1.97">样本库</text><text x="21.62" y="2.27">制样</text><text x="19.05" y="3.94">显微镜</text><text x="17.55" y="9.09">分析中心</text></g>
 <path d="M15 -3.8H20.1" stroke="#ffd7aa" stroke-width=".14"/>
 <g font-size=".646" fill="#ccecf5"><text x="17.5" y="-4.04">观察窗</text><text x="17.56" y="-2.1">夏天明</text><text x="16.44" y="4.13">实验台</text></g>`:
 `<path d="M11.5 -.28V1.3H4.6V3.8H-4.6V-3.8H11.5V-2.23M4.6 -3.8V-2.23M4.6 -.28V1.3" fill="#0f2f40" stroke="#83e8f5" stroke-width=".14"/>
 <path d="M-.85 3.8H.85V4.2H6.4V11.99H-6.4V4.2H-.85Z" fill="#123541" stroke="#7be1ea" stroke-width=".13"/>
 <text x="-2.2" y="10.78" font-size=".84" fill="#b7f9ff">S-02 流浪号</text><path d="M-3.58 7.25h1.45M.72 8.14h1.16" stroke="#ffb372" stroke-width=".44"/>
 <path d="M-3.5 -3.8H3.47M5.6 -3.8H10.5" stroke="#ffe1a9" stroke-width=".18"/>
 <path d="M-1.34 -3.09H3.1M-4 -.2V-2.25M7.1 .79H8.9M5.9 -2.63H10.21" stroke="#476375" stroke-width=".72" fill="none"/>
 <path d="M2.14 1.1h2v2h-2Z" fill="#476375"/>
 <g font-size=".79" fill="#ccecf5"><text x="-2" y="-4.31">书桌　 IBM</text><text x="-3.9" y="1.1">听音角</text><text x="6.18" y="2.64">售货机</text><text x="6" y="-4.23">观景廊</text></g>`)+
 `<path d="M11.56 -2.62h2.92V.12h-2.92Z" stroke="#ffba79" stroke-width=".12" fill="#6d4728"/>
 <text x="13" y="-.95" font-size=".73" fill="#fff0da" text-anchor="middle">升降机</text>
 <g id="pin31"></g></svg>`
 }
 $('pin31').innerHTML='<circle cx="'+gx+'" cy="'+gz+'" r=".34" stroke="#ffbf76" stroke-width=".11" fill="#e8a461"/><path d="M0 -.66L-.45 .47L0 .31L.45 .47Z" fill="white" stroke="#001322" stroke-width=".061" transform="translate('+x+' '+z+') rotate('+(-yaw*57.2958)+')"/>'
}

