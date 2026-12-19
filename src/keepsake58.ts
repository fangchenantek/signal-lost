import * as T from 'three'
import {texture,group,box} from './art'
const english=document.documentElement.lang==='en'
export function birthday(rack){
 const paper=texture(1200,856,c=>{
  const ink='#164274',red='#ce423b',honey='#f5ad21'
  c.fillStyle='#fff4d6';c.fillRect(0,0,1200,856)
  let n=3681
  const rand=()=>((n=n*16807%2147483647)/2147483647)
  for(let i=0;i<56000;i++){c.fillStyle=rand()<.5?'#ab6c2811':'#ffffff44';c.fillRect(rand()*1200,rand()*856,rand()*6,2)}
  function pen(color,width=8){c.lineJoin=c.lineCap='round';c.lineWidth=width;c.strokeStyle=c.fillStyle=color}
  function path(d,col,w=8,fill=''){pen(col,w);const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}c.stroke(p)}
  function star(x,y,s,col){
   c.save();c.translate(x,y);c.scale(s,s);path('M-33 -10L37 -8L-21 30L1 -37L23 32Z',col,5);c.restore()
  }
  for(let y=225;y<588;y+=89)path('M52 '+y+'h1096','#c1cdbd',2)
  path('M34 130L26 823L1170 831L1164 38L855 32 M43 150L42 35L311 32',ink,4)
  function scrawl(str,x,y,size,col,spacing){
   let a=x
   for(const ch of str){
    c.save();c.translate(a,y+rand()*7-4);c.rotate((rand()-.5)*.114);pen(col)
    c.font='bold '+size+'px "KaiTi","STKaiti","Comic Sans MS","Microsoft YaHei",sans-serif'
    c.fillText(ch,0,0);a+=c.measureText(ch).width+spacing;c.restore()
   }
  }
  star(100,113,1.25,honey);star(1080,165,1.1,ink);star(1027,89,.58,red)
  if(english){
   scrawl('Happy birthday, Dad!',177,159,72,red,2)
   scrawl('Hurry home! I saved you a seat.',87,305,48,ink,1)
   scrawl('And the new LEGO NINJAGO set?',87,394,47,ink,1)
   scrawl('I saved the last little bag for you.',87,483,46,ink,1)
   scrawl('We build the ship together!',87,572,48,ink,1)
   scrawl('Shuoran',832,759,56,ink,1)
  }else{
   scrawl('爸爸，生日快乐！',173,168,98,red,9)
   scrawl('快点回来呀，给我买最新那款',82,302,65,ink,6)
   scrawl('乐高幻影忍者！我拆小袋子，',82,391,65,ink,6)
   scrawl('你找零件。最后一块等你来拼。',82,480,65,ink,6)
   scrawl('这次不许拼着拼着睡着了！',82,569,65,ink,6)
   scrawl('方烁然',839,752,80,ink,9)
  }
  path('M181 194 Q497 202 898 187M195 213Q530 202 639 211',red,6)
  // A crayon drawing of two figures under a homebound ship.
  path('M132 703Q56 660 150 637Q233 634 207 696Q187 728 132 703M160 719l-7 53m-27 30 27-30 32 30m-75-103 43 41 80-7 M245 752Q203 695 277 693Q337 710 303 749Z M275 754v25l-20 20m20-20 24 21M226 733l49 36 63-59',ink,8)
  path('M119 672q42-19 85 0l-5 16-77 1Z M244 717l60 4',red,9)
  path('M419 723Q549 606 741 635L840 671Q732 724 499 723L424 751L470 710Z',ink,8,'#94cbd5')
  path('M469 690L388 633L520 657M586 719L505 791L685 717 M469 695l-88 21 46-36-73-6 94-7',red,9,'#ffbc35')
  path('M552 683L688 669M723 668l29-3',ink,16)
  star(335,639,.78,honey);star(761,770,.78,honey);star(1095,634,1,red)
 })
 const g=group(rack);g.position.set(0,1.655,.271);g.rotation.set(.059,0,-.081)
 const mat=new T.MeshStandardMaterial({map:paper,roughness:.92,emissiveMap:paper,emissive:0x635445})
 const geo=new T.PlaneGeometry(.247,.176,18,12),p=geo.attributes.position
 for(let i=0;i<p.count;i++)p.setZ(i,.012*Math.max(0,-p.getY(i)*11)**2-.37*p.getX(i)**2)
 geo.computeVertexNormals()
 g.add(new T.Mesh(geo,mat))
 box(g,0xffdda4,0,.085,-.003,.085,.029,.013).rotation.z=.044
}
export function signature(grip){
 const g=group(grip);g.rotation.y=-.73
 const gold=texture(720,238,c=>{
  const grad=c.createLinearGradient(0,0,0,238)
  ;['#c49960','#ffe4b3','#c7995a','#f4d296'].forEach((s,i)=>grad.addColorStop(i/3,s))
  c.fillStyle=grad;c.fillRect(0,0,720,238)
  c.strokeStyle='#784720';c.lineWidth=6;c.strokeRect(11,11,698,216)
  c.font='900 175px KaiTi,Microsoft YaHei';c.textAlign='center'
  const name=String.fromCodePoint(0x65b9,0x70c1,0x7136)
  c.fillStyle='#ffedc6';c.fillText(name,362,188);c.fillStyle='#291e14';c.fillText(name,360,181)
  for(const x of [46,674]){c.beginPath();c.arc(x,119,12,0,Math.PI*2);c.fill()}
 })
 box(g,0x15222c,0,.04,.076,.086,.033,.012)
 const plate=new T.Mesh(new T.PlaneGeometry(.081,.027),new T.MeshStandardMaterial({map:gold,emissiveMap:gold,emissive:0x998673,roughness:.46,metalness:.36}))
 plate.position.set(0,.04,.0825);g.add(plate)
}
