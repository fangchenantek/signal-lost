import assert from 'node:assert/strict'
import fs from 'node:fs'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'

const english = !process.argv.includes('--zh')
const watch = process.argv.includes('--watch')
const option = k => process.argv.find(a=>a.startsWith('--'+k+'='))?.slice(k.length+3)
const file = option('file') || 'docs/index.html', report = option('out')
const channel = process.env.CHROME_CHANNEL || 'chrome'
const browser = await chromium.launch({
  ...(channel === 'chromium' ? {} : { channel }),
  args: ['--enable-gpu', '--enable-unsafe-swiftshader'],
})
try {
  const page = await browser.newPage({ locale: english ? 'en-US' : 'zh-CN', offline: true, viewport: { width: 1280, height: 720 } })
  const failures = []
  page.on('pageerror', e => failures.push(e.message))
  page.on('request', r => {
    if (!/^(file|data|blob|about):/.test(r.url())) failures.push(r.url())
  })
  page.on('console', m => { if (m.type() === 'error') failures.push(m.text().slice(0, 240)) })
  await page.addInitScript(() => {
    const raf = requestAnimationFrame
    window.requestAnimationFrame = f => raf(t => { if (!window.manual) f(t) })
    const decode = OfflineAudioContext.prototype.decodeAudioData
    window.lengths = []
    window.voices = []
    window.played58 = []
    const ids = new WeakMap()
    const start = AudioBufferSourceNode.prototype.start
    AudioBufferSourceNode.prototype.start = function(...args) {
      const key = ids.get(this.buffer)
      if(key)window.played58.push(key)
      return start.apply(this,args)
    }
    window.silent = 0
    OfflineAudioContext.prototype.decodeAudioData = async function (...args) {
      const sample = new Uint8Array(args[0]).slice(0, 192)
      window.voices.push(btoa(String.fromCharCode(...sample)))
      const b = await decode.apply(this, args)
      if (!b.getChannelData(0).some(v=>Math.abs(v)>.025)) window.silent++
      ids.set(b,btoa(String.fromCharCode(...sample)))
      window.lengths.push(b.length)
      return b
    }
  })
  await page.goto(pathToFileURL(file).href)
  await page.waitForFunction(() => window.booted, null, { timeout: 120000 })
  const expected = ['recordings', 'clips31'].flatMap(name =>
    Object.values(JSON.parse(fs.readFileSync('src/' + name + '.opus.json', 'utf8'))).map(a => a[4]))
  const shared = {...JSON.parse(fs.readFileSync('src/recordings.opus.json')), ...JSON.parse(fs.readFileSync('src/clips31.opus.json'))}
  const en = JSON.parse(fs.readFileSync('src/locale/voice.en.json'))
  assert.equal(Object.keys(en).length, 179)
  const starts = Object.entries(shared).map(([id,clip]) => (english && id !== 'credit31' ? en[id] : clip[3]).slice(0,256))
  assert.deepEqual((await page.evaluate(() => window.voices)).sort(), starts.sort())
  assert.equal(await page.evaluate(() => window.silent), 0)
  assert.equal(await page.locator('#action').innerText(), english ? 'Campaign' : '任务模式')
  assert.equal(expected.length, 180)
  assert.deepEqual((await page.evaluate(() => window.lengths)).sort(), expected.sort())
  assert.equal(await page.locator('#modes44 button:visible').count(), 2)
  const level=option('level')
  if(level){
    const idx=['immune','easy','normal','hard'].indexOf(level)
    assert(idx>=0)
    const btn=page.locator('#difficulty button').nth(idx)
    await btn.click()
    assert.equal(await btn.getAttribute('aria-pressed'),'true')
  }
  await page.evaluate(watch => {
    window.manual = true
    for (const k of ['main', 'cabin']) localStorage.setItem('e9-director32-' + k, 'test')
    if (watch){
      localStorage.setItem('e9-homebound-autosave-v1', 'watch-protect')
      localStorage.setItem('e9-homebound-handoff-v1', 'take-protect')
    }
    document.getElementById(watch ? 'watch41' : 'start').click()
    advanceTime(550)
  }, watch)
  assert.equal(await page.evaluate(() => JSON.parse(render_game_to_text()).mode), 'play')
  if (watch) {
    // Test that movie pause doesn't advance story or audio clocks.
    await page.evaluate(()=>document.getElementById('hold41').click())
    const start=await page.evaluate(()=>playback41.elapsed)
    await page.evaluate(()=>advanceTime(1800,false))
    assert.equal(await page.evaluate(()=>playback41.elapsed), start)
    await page.evaluate(()=>document.getElementById('hold41').click())
    // Simulate at the game's fixed tick. Skip rendering between checkpoints.
    for (let i = 0; i < 760; i++) {
      await page.waitForFunction(() => !window.loading, null, { polling: 100, timeout: 120000 })
      const done = await page.evaluate(() => {
        // Sample the live hand pose, comms pass, two pursuit cuts and the credits.
        // These camera and material paths only run on a rendered frame.
        const draw = ['log', 'fly34', 'rescue 9', 'echo52/eject', 'credits'].includes(playback41.scene)
        advanceTime(4000, draw)
        return playback41.done
      })
      if (done) break
      if(i%75===74)console.log('Checkpoint',i,await page.evaluate(()=>[playback41.scene,playback41.hits]))
    }
    const result = await page.evaluate(() => ({
      done: playback41.done, hits: playback41.hits, scenes: playback41.history,
      elapsed: playback41.elapsed, shots:playback41.shots, harbor:JSON.parse(render_game_to_text()).cabin?.harbor,
      protected60: localStorage.getItem('e9-homebound-autosave-v1')==='watch-protect' && localStorage.getItem('e9-homebound-handoff-v1')==='take-protect',
      saved: ['main', 'cabin'].every(k => localStorage.getItem('e9-director32-' + k) === 'test'),
    }))
    assert(result.done && result.saved && result.protected60)
    assert(result.harbor?.lit && result.harbor?.done && result.harbor?.source==='auto')
    const signature = await page.locator('.last37 span').textContent()
    assert(signature.includes(english ? 'FANG CHEN' : '老方'), signature)
    assert(result.hits.length === 3 && result.hits.every(n => n > 0))
    const water = english ? 'Water recycling' : '水循环大厅'
    for (const scene of ['log0','log1','log2','log3','log4','log5'])
      assert(result.scenes.includes(scene), 'Missing scene ' + scene)
    let cursor = -1
    for (const scene of [
      'home35','cockpit35','memo35','tank','amp','poem','log','suit','cola','lift','locker','ice','seal','hoist',
      'gear','jog','repair','crack','beam','holo','plots33','scope33','micro','trace','tape',
      'combat','crate','label','delivery','gate34','sump52/raid0','sump52/pump','sump52/command','sump52/raid1','sump52/rise',water,'bulk35','radio34','call34',
      'bus34','turn34','fly34','clamp34','seal34','rescue 1','rescue 4','rescue 6',
      'rescue 7','rescue 9','echo52/echo','echo52/sever','echo52/seal','echo52/raid1','echo52/branch0','echo52/valve','echo52/branch1','echo52/valve','echo52/branch2','echo52/valve','echo52/purge','echo52/command','echo52/sterile','echo52/eject','echo52/verify','credits',
    ]) {
      cursor = result.scenes.indexOf(scene, cursor + 1)
      assert(cursor >= 0, 'Missing or out of order: ' + scene)
    }
    const started = new Set(await page.evaluate(()=>window.played58))
    const fresh = Object.keys(shared).filter(k=>k.startsWith('v58'))
    const missing = fresh.filter(id=>!started.has((english?en[id]:shared[id][3]).slice(0,256)))
    assert.deepEqual(missing,[], 'New recordings not started: '+missing.join(', '))
    console.log('New recordings played',fresh.length)
    console.log('Credits reached. Hits per weapon', result.hits,'elapsed',result.elapsed.toFixed(2),'seconds')
    if(report){fs.mkdirSync('proof',{recursive:true});fs.writeFileSync('proof/'+report+'.json',JSON.stringify({file,english,level,clips:expected.length,added:fresh.length,errors:failures,...result},null,1))}
  }
  assert.deepEqual(failures, [])
  console.log('PASS · offline launch and all voice clips')
} finally {
  await browser.close()
}
