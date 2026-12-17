import assert from 'node:assert/strict'
import fs from 'node:fs'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'

const watch = process.argv.includes('--watch')
const channel = process.env.CHROME_CHANNEL || 'chrome'
const browser = await chromium.launch({
  ...(channel === 'chromium' ? {} : { channel }),
  args: ['--enable-gpu', '--enable-unsafe-swiftshader'],
})
try {
  const page = await browser.newPage({ offline: true, viewport: { width: 1280, height: 720 } })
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
    OfflineAudioContext.prototype.decodeAudioData = async function (...args) {
      const b = await decode.apply(this, args)
      window.lengths.push(b.length)
      return b
    }
  })
  await page.goto(pathToFileURL('docs/index.html').href)
  await page.waitForFunction(() => window.booted, null, { timeout: 120000 })
  const expected = ['recordings', 'clips31'].flatMap(name =>
    Object.values(JSON.parse(fs.readFileSync('src/' + name + '.opus.json', 'utf8'))).map(a => a[4]))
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
    assert(result.hits.length === 3 && result.hits.every(n => n > 0))
    for (const scene of ['log0','log1','log2','log3','log4','log5','micro','seal34','credits'])
      assert(result.scenes.includes(scene), 'Missing scene ' + scene)
    console.log('Credits reached. Hits per weapon', result.hits)
  }
  assert.deepEqual(failures, [])
  console.log('PASS · offline launch and all voice clips')
} finally {
  await browser.close()
}
