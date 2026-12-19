// Package observed renders from the local game with two existing voice lines.
// Input game and preview sit side by side. The game never loads this file.
import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
const input=process.argv[2]||'docs/index.html'
const out=path.join(path.dirname(input),path.basename(input)==='index.html'?'preview.html':'E9-V61-实机预览.html')
const audio=JSON.parse(fs.readFileSync('src/recordings.opus.json'))
const words=JSON.parse(fs.readFileSync('src/locale/dialogue.en.json'))
const voices=JSON.parse(fs.readFileSync('src/locale/voice.en.json'))
const voice=['hail','reply'].map((k,i)=>[
 [i?'老方':'佳佳',audio[k][1],audio[k][3]],
 [i?'Fang':'Jiajia',words[k],voices[k]]
])
const raw=(file,mime)=>'data:'+mime+';base64,'+fs.readFileSync(file).toString('base64')
const img=k=>raw('media/homebound/'+k+'.jpg','image/jpeg')
const frames=[
 ['bow',['新地球号','航线偏离，返航程序已启动。'],['New Earth','Off course. The automatic return to Earth has begun.']],
 ['call',['佳佳','她和另外八名船员已经登上救生舱。对接锁打不开了。'],['Jiajia','She and eight others made it to the escape pod. The docking lock is jammed.']],
 ['wake',['休眠舱','醒来时，你手里有一把电浆枪。先走近舱锁，按 E。'],['Cryo bay','You wake up holding a plasma rifle. Walk to the airlock and press E.']],
 ['first',['近身战','它们扑得很快。试试迎着它们跳起来，向下挥一剑。'],['Close quarters','They lunge fast. Jump over a low swipe and bring your blade down.']],
 ['tank',['私人舱','老方的鱼缸、胆机、打字机，还有一张靠窗的桌子。'],['Private quarters','An aquarium, a valve amplifier, a typewriter and a desk with a view.']],
 ['ice',['低温实验室','观察窗另一侧，冰里封着什么？'],['Cryogenics','On the other side of the window, something is trapped in the ice.']]
].map(([image,...captions])=>[img(image),...captions])
const script='window.material60='+JSON.stringify({game:path.basename(input),frames,voice})+';\n'+fs.readFileSync('scripts/previewUI60.js','utf8')
const size=(fs.statSync(input).size/1e6).toFixed(2)
const page=fs.readFileSync('scripts/preview60.template','utf8')
 .replace('@@COVER@@',img('hero'))
 .replace('@@E9@@',raw('src/E9.svg','image/svg+xml'))
 .replace('@@WORD@@',raw('src/logotype59.svg','image/svg+xml'))
 .replaceAll('@@SIZE@@',size)
 .replaceAll('href="E9-v61.html"','href="'+path.basename(input)+'"')
 .replace('@@SCRIPT@@',()=>script.replaceAll('</script','<\\/script'))
if(/@@[A-Z]+@@/.test(page))throw Error('Unbound gallery item')
fs.writeFileSync(out,page)
console.log(out,Buffer.byteLength(page),'bytes',createHash('sha256').update(page).digest('hex'))
