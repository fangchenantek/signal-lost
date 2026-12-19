import {drawings59} from './drawings59.mjs'
import fs from 'node:fs'
import { createHash } from 'node:crypto'
import { build, transform } from 'esbuild'
import { localizeBundle, localizeShell } from './locale.mjs'

const read = file => fs.readFileSync(file, 'utf8')
const { outputFiles } = await build({
  entryPoints: ['src/game.ts'],
  define: { __LITE__: 'true' },
  loader: { '.svg': 'text' },
  bundle: true,
  format: 'esm',
  minify: true,
  charset: 'utf8',
  write: false,
  legalComments: 'inline',
})

// Allow the boot screen to paint before compiling the game module.
const bootstrap = `<script>(()=>{let po;function start(){let src=document.getElementById("bundle32");if(!src)return;po?.disconnect();const s=document.createElement("script");s.type="module";s.textContent=src.textContent;src.replaceWith(s)}if(window.PerformanceObserver&&PerformanceObserver.supportedEntryTypes?.includes("paint")){po=new PerformanceObserver(list=>{if(list.getEntries().some(e=>e.name==="first-contentful-paint"))start()});po.observe({type:"paint",buffered:true});setTimeout(start,1200)}else requestAnimationFrame(()=>requestAnimationFrame(start))})()</script>`
const license = '/*!\n' + read('THREE-LICENSE.txt') + '*/\n'
const localized = localizeBundle(outputFiles[0].text)
await transform(localized, { format: 'esm' }) // Validate the generated branches.
const code = license + localized.replaceAll('</script', '<\\/script')
const html = localizeShell(read('src/index.template')
  .replace('<!-- DRAFT58 -->',drawings59)
  .replace('<!-- TITLE59 -->',()=>read('src/logotype59.svg'))
  .replace('/* LOCALE */',()=>read('src/locale/menu.css')+'\n'+read('src/cover59.css')+'\n'+read('src/homebound60.css')+'\n'+read('src/rendezvous61.css'))

  .replace('/* CABIN31 */', () => read('src/style31.css'))
  .replaceAll('<!--E9-->', () => read('src/E9.svg')))
  .replace('<!--APP-->', () => '<script id="bundle32" type="application/octet-stream">' + code + '</script>' + bootstrap)

fs.mkdirSync('docs', { recursive: true })
fs.writeFileSync('docs/index.html', html)
console.log('docs/index.html', Buffer.byteLength(html), 'bytes')
console.log('SHA-256', createHash('sha256').update(html).digest('hex'))
