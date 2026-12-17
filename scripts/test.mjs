import assert from 'node:assert/strict'
import fs from 'node:fs'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'

const english = !process.argv.includes('--zh')
const watch = process.argv.includes('--watch')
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
    window.silent = 0
    OfflineAudioContext.prototype.decodeAudioData = async function (...args) {
      const sample = new Uint8Array(args[0]).slice(0, 192)
      window.voices.push(btoa(String.fromCharCode(...sample)))
      const b = await decode.apply(this, args)
      if (!b.getChannelData(0).some(v=>Math.abs(v)>.025)) window.silent++
      window.lengths.push(b.length)
      return b
    }
  })
  await page.goto(pathToFileURL('docs/index.html').href)
  await page.waitForFunction(() => window.booted, null, { timeout: 120000 })
  const expected = ['recordings', 'clips31'].flatMap(name =>
    Object.values(JSON.parse(fs.readFileSync('src/' + name + '.opus.json', 'utf8'))).map(a => a[4]))
  const shared = {...JSON.parse(fs.readFileSync('src/recordings.opus.json')), ...JSON.parse(fs.readFileSync('src/clips31.opus.json'))}
  const en = JSON.parse(fs.readFileSync('src/locale/voice.en.json'))
  assert.equal(Object.keys(en).length, 148)
  const starts = Object.entries(shared).map(([id,clip]) => (english && id !== 'credit31' ? en[id] : clip[3]).slice(0,256))
  assert.deepEqual((await page.evaluate(() => window.voices)).sort(), starts.sort())
  assert.equal(await page.evaluate(() => window.silent), 0)
  assert.equal(await page.locator('#action').innerText(), english ? 'Campaign' : '任务模式')
  assert.equal(expected.length, 149)
  assert.deepEqual((await page.evaluate(() => window.lengths)).sort(), expected.sort())
  assert.equal(await page.locator('#modes44 button:visible').count(), 2)
  await page.evaluate(watch => {
    window.manual = true
    for (const k of ['main', 'cabin']) localStorage.setItem('e9-director32-' + k, 'test')
    document.getElementById(watch ? 'watch41' : 'start').click()
    advanceTime(550)
  }, watch)
  assert.equal(await page.evaluate(() => JSON.parse(render_game_to_text()).mode), 'play')
  if (watch) {
    // Simulate at the game's fixed tick. Skip rendering between checkpoints.
    for (let i = 0; i < 510; i++) {
      await page.waitForFunction(() => !window.loading, null, { polling: 100, timeout: 120000 })
      const done = await page.evaluate(() => {
        advanceTime(4000, false)
        return playback41.done
      })
      if (done) break
    }
    const result = await page.evaluate(() => ({
      done: playback41.done, hits: playback41.hits, scenes: playback41.history,
      saved: ['main', 'cabin'].every(k => localStorage.getItem('e9-director32-' + k) === 'test'),
    }))
    assert(result.done && result.saved)
    const signature = await page.locator('.last37 span').textContent()
    assert(signature.includes(english ? 'FANG CHEN' : '老方'), signature)
    assert(result.hits.length === 3 && result.hits.every(n => n > 0))
    const water = english ? 'Water recycling' : '水循环大厅'
    for (const scene of ['log0','log1','log2','log3','log4','log5'])
      assert(result.scenes.includes(scene), 'Missing scene ' + scene)
    let cursor = -1
    for (const scene of [
      'home35','memo35','poem','log','cola','lift','locker','ice','seal','hoist',
      'gear','jog','repair','crack','beam','holo','plots33','micro','trace','tape',
      'combat','crate','label','delivery','gate34',water,'bulk35','radio34','call34',
      'bus34','turn34','fly34','clamp34','seal34','rescue 1','rescue 4','rescue 6',
      'rescue 7','rescue 9','credits',
    ]) {
      cursor = result.scenes.indexOf(scene, cursor + 1)
      assert(cursor >= 0, 'Missing or out of order: ' + scene)
    }
    console.log('Credits reached. Hits per weapon', result.hits)
  }
  assert.deepEqual(failures, [])
  console.log('PASS · offline launch and all voice clips')
} finally {
  await browser.close()
}
