import * as T from 'three'
import {at,face,bevel,steel,brass,cream,ice,black,print} from './atelier'
import {V,box,texture} from './art'
const S=T.MathUtils.smoothstep,P=Math.PI
export function pledge(s){
 const root=at(s,19.793,9.544,-1.174,-P/2)
 const page=texture(1100,1440,(c,w,h)=>{
  const bg=c.createLinearGradient(0,0,w,h);bg.addColorStop(0,'#e9deba');bg.addColorStop(.55,'#f8edd1');bg.addColorStop(1,'#dccaad')
  c.fillStyle=bg;c.fillRect(0,0,w,h)
  for(let i=0;i<55000;i++){c.fillStyle=i%2?'#5c39140c':'#fffcee50';c.fillRect(Math.random()*w,Math.random()*h,Math.random()*6,2)}
  c.fillStyle='#96383870';c.fillRect(95,0,2,h)
  c.fillStyle='#447c8e66';for(let i=0;i<13;i++)c.fillRect(32,242+i*89,1036,2)
  c.fillStyle='#756853';c.font='bold 26px monospace';c.fillText('E9    /    FIELD NOTES       ·       CRYO  LAB    04',126,88)
  c.fillStyle='#1d2c42';c.font='bold 72px KaiTi,STKaiti,serif';c.fillText('第 17 次戒烟誓言',242,212)
  c.strokeStyle='#b63025';c.lineWidth=6;c.beginPath();c.ellipse(421,184,69,53,-.16,0,2*P);c.stroke()
  const lines=['我，夏天明，对天发誓：','这次真得戒了。不戒不行了。','老方三天两头来找我蹭烟抽，','一来就说“最后一根”。','昨天他来了五次。','这搁谁扛得住啊？','','从今天起，谁再看见我买烟，','请立刻通知老方。','让他自己掏钱。']
  lines.forEach((s,i)=>{
   c.save();c.translate(144+7*Math.sin(i),313+i*89);c.rotate(.009*Math.sin(9*i))
   c.font='bold 53px KaiTi,STKaiti,serif';c.fillText(s,0,0,883);c.restore()
  })
  c.strokeStyle='#ad422c';c.lineWidth=4;c.beginPath();c.moveTo(204,688);c.quadraticCurveTo(398,698,630,685);c.stroke()
  c.save();c.translate(708,1263);c.rotate(-.095);c.font='bold 76px KaiTi,serif';c.fillText('夏天明',0,0);c.restore()
  c.fillStyle='#9a402b';c.font='40px KaiTi,serif';c.fillText('附：前十六次作废。',142,1275)
  for(let i=0;i<3;i++){c.strokeStyle='#75421c19';c.lineWidth=i*5+3;c.beginPath();c.arc(1054,890,132+i*3,.91,4.84);c.stroke()}
  c.fillStyle='#89645228';c.fillRect(0,714,w,4);c.fillStyle='#ffffff86';c.fillRect(0,719,w,4)
 })
 const g=new T.PlaneGeometry(.261,.341,38,44),v=g.attributes.position
 for(let j=0;j<v.count;j++){
  const x=v.getX(j),y=v.getY(j)
  v.setZ(j,.003*Math.sin(x*28+y*7)+.003*Math.exp(-Math.abs(y)*127)+.014*Math.max(0,(x-y-.184)*8)**3)
 }
 g.computeVertexNormals()
 root.add(new T.Mesh(g,new T.MeshBasicMaterial({map:page,side:T.DoubleSide})))
 for(let k of [-1,1])box(root,steel,-.096,.165,k*.003,.006,.032,.002)
 bevel(root,brass,-.096,.181,0,.01,.004,.008,.001)
 return root
}
// The paper stays in the hands until the recorded joke lands.
export const oathCues=[['locker',4.96,'tianA'],['locker',11.21,'tianB'],['locker',19.55,'tianC'],['locker',26.38,'oath31'],['locker',29.63,'see31']]
const reading=[
 [4.96,7.66,'我，夏天明，对天发誓！'],
 [7.66,11.07,'这次真得戒了。不戒不行了。'],
 [11.21,13.61,'老方三天两头来找我蹭烟抽，'],
 [13.61,15.97,'一来就说“最后一根”。'],
 [15.97,17.73,'昨天他来了五次！'],
 [17.73,19.38,'这搁谁扛得住啊？'],
 [19.55,21.93,'从今天起，谁再看见我买烟，'],
 [21.93,24.11,'请立刻通知老方。'],
 [24.11,26.04,'让他自己掏钱。']
] as const
export function inspect(b,state,u,d,on,hands,cut){
 b.actor.root.visible=on&&(u<2.23||u>=37.25)
 b.shadow.visible=b.actor.root.visible
 const t=on?u-Math.min(16.4,Math.max(0,u-8.01)):0
 const read=S(u,5.24,8.9)*(1-S(u,26.1,28.8))
 const open=S(t,.73,1.901)*(1-S(t,21.2,22.48))
 b.pivot.rotation.y=-P/2-open*1.702
 const look=S(t,3.37,4.74)*(1-S(t,19.23,20.68))
 const lift=S(t,3.79,5.284)*(1-S(t,19.37,20.51))
 const uncover=S(t,13.16,14.71)*(1-S(t,18.74,19.665))
 const extract=S(t,14.71,15.77)*(1-S(t,18.05,18.74))
 const wobble=.0035*Math.sin(2.76*u)+.0025*read*Math.sin(1.3*u)
 let x=19.842-.541*lift,y=9.54+lift*(.016+wobble),z=-1.174-.076*lift
 b.note.position.set(x-.018*uncover-.024*read,y-.059*uncover,z-.329*uncover)
 b.note.rotation.set(.016*lift,-P/2+.063+.248*uncover,.013-.186*uncover+.012*Math.cos(1.56*u)+.028*read*Math.sin(.83*u),'YXZ')
 b.photo.position.set(x+.018-.146*extract,y+.017-.014*extract,z+.016-.007*extract)
 b.photo.rotation.set(0,-P/2+.051-.123*extract,-.033+.012*Math.sin(3*t),'YXZ')
 const insert=on&&!b.actor.root.visible
 b.paperGrip(insert,S(t,2.89,3.72)*(1-S(t,20.51,20.864)),S(t,3.61,3.79)*(1-S(t,20.43,20.54)))
 b.photoGrip(insert,S(t,13.69,14.62)*(1-S(t,18.83,19.51)),S(t,14.53,14.71)*(1-S(t,18.74,18.91)))
 if(!on)return ''
 if(b.actor.root.visible){
  // Body yields to the swept volume. Guide the outside corner with the left
  // hand. Wrist target is a palm length proximal to the contact, not on it.
  const actor=b.actor, closing=u>37
  const engage=closing?S(u,37.25,37.59)*(1-S(u,38.91,39.88)):S(u,.04,.72)*(1-S(u,1.94,2.52))
  const step=S(open,0,.612)
  actor.root.position.set(18.966-.35*step,8.002,-.677-.322*S(open,.475,1))
  b.shadow.position.copy(actor.root.position)
  actor.root.rotation.y=P/2
  const yaw=1.118*open+.061
  const grip=b.pivot.localToWorld(new V(.824+.114*open,1.454,.159-.209*open))
  grip.x-=.135*Math.cos(yaw)
  grip.z+=.135*Math.sin(yaw)
  grip.y-=.026
  actor.pose(u,'idle',0,{lean:.64*engage,turn:.15*open*engage,yaw,
    left:[grip,engage],right:[grip,0]})
  cut([16.685-.287*step,9.63+.205*step,-1.755+.441*step],
      [19.167,9.314,-1.159],44-4*step,true)
  return ''
 }
 const approach=S(t,2.23,3.31)
 cut([18.61+.399*approach-.298*look,9.495+.076*look,-1.25+.133*(1-approach)],[19.723,9.556+read*(.02-.047*S(u,6.2,24.24)),-1.25],61-15*approach-3*look-3*read-6*extract,true)
 const cue=reading.find(([a,b])=>u>=a&&u<b)
 if(cue)return '夏天明　　'+cue[2]
 if(u>=26.38&&u<29.04)return '老方　　等会儿，怎么还赖上我了？'
 if(t>13.23&&t<15.87)return '老方　　嗯？纸背后还夹了张照片。'
 if(t>15.9&&t<18.15)return '「 它在冰里活了两亿年。 」'
 return ''
}
