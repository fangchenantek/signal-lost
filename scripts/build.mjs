import fs from 'node:fs'
import { createHash } from 'node:crypto'
import { build } from 'esbuild'

const read = file => fs.readFileSync(file, 'utf8')
const { outputFiles } = await build({
  entryPoints: ['src/game.ts'],
  define: { __LITE__: 'true' },
  loader: { '.svg': 'text' },
  bundle: true,
  format: 'esm',
  minify: true,
  write: false,
  legalComments: 'inline',
})

// Allow the boot screen to paint before compiling the game module.
const bootstrap = `<script>(()=>{let po;function start(){let src=document.getElementById("bundle32");if(!src)return;po?.disconnect();const s=document.createElement("script");s.type="module";s.textContent=src.textContent;src.replaceWith(s)}if(window.PerformanceObserver&&PerformanceObserver.supportedEntryTypes?.includes("paint")){po=new PerformanceObserver(list=>{if(list.getEntries().some(e=>e.name==="first-contentful-paint"))start()});po.observe({type:"paint",buffered:true});setTimeout(start,1200)}else requestAnimationFrame(()=>requestAnimationFrame(start))})()</script>`
const license = '/*!\n' + read('THREE-LICENSE.txt') + '*/\n'
const code = license + outputFiles[0].text.replaceAll('</script', '<\\/script')
const html = read('src/index.template')
  .replace('V48</title>', 'V48 精简版</title>')
  .replace('48　·　导演剪辑版', '48　·　精简版')
  .replace('/* CABIN31 */', () => read('src/style31.css'))
  .replaceAll('<!--E9-->', () => read('src/E9.svg'))
  .replace('<!--APP-->', () => '<script id="bundle32" type="application/octet-stream">' + code + '</script>' + bootstrap)

fs.mkdirSync('docs', { recursive: true })
fs.writeFileSync('docs/index.html', html)
console.log('docs/index.html', Buffer.byteLength(html), 'bytes')
console.log('SHA-256', createHash('sha256').update(html).digest('hex'))
