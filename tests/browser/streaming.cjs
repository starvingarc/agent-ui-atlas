// Optional browser test. Build with --site and install Playwright with Chromium and WebKit.
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { createServer } = require('node:http')
const { join } = require('node:path')
const test = require('node:test')
const { createGzip, constants } = require('node:zlib')
const { chromium, webkit } = require('playwright')

const pageHTML = readFileSync(join(__dirname, '../../docs/index.html'), 'utf8')
const cut = pageHTML.indexOf('<script type="application/json" id="aliases">')
assert.ok(cut > 0)

for (const engine of [chromium, webkit]) {
  test(engine.name() + ' can use the deck before the end of the response', async (t) => {
    let finish
    const server = createServer((request, response) => {
      // The first controls and filter labels must work even if all other assets fail.
      if (!request.url.startsWith('/?')) return response.writeHead(503).end()
      response.writeHead(200, {
        'Content-Type': 'text/html;charset=utf-8',
        'Content-Encoding': 'gzip',
        'Cache-Control': 'no-store',
      })
      const gzip = createGzip()
      gzip.pipe(response)
      gzip.write(pageHTML.slice(0, cut))
      gzip.flush(constants.Z_SYNC_FLUSH)
      finish = () => gzip.end(pageHTML.slice(cut))
    })
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
    t.after(() => {
      server.close()
      server.closeAllConnections()
    })
    const browser = await engine.launch(engine === chromium ? { channel: process.env.CHROME_CHANNEL } : {})
    t.after(() => browser.close())
    for (const [lang, width] of [['zh', 390], ['en', 1440]]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })
      const errors = []
      page.on('pageerror', (error) => errors.push(error.message))
      page.setDefaultTimeout(5000)
      await page.addInitScript(() => {
        Object.defineProperty(navigator, 'clipboard', {
          value: { writeText: async (value) => (window.copied = value) },
        })
      })
      await page.goto(`http://127.0.0.1:${server.address().port}/?lang=${lang}`, { waitUntil: 'commit' })
      await page.locator('#next').waitFor()
      assert.equal(await page.evaluate(() => document.readyState), 'loading')
      assert.equal(await page.locator('#aliases').count(), 0)
      const title = page.locator('.title h1')
      const first = await title.innerText()
      await page.locator('#next').click()
      assert.notEqual(await title.innerText(), first)
      await page.locator('#actions [data-action="copy"]').click()
      assert.ok((await page.evaluate(() => window.copied)).includes(await title.innerText()))
      await page.locator('#actions [data-action="open"]').click()
      await page.locator('dialog[open] h2').waitFor()
      await page.locator('#details [data-action="close"]').click()
      await page.locator('#libraryTab').click()
      await page.locator('#component summary').click()
      const input = page.locator('#component .find-tag')
      await input.fill('Workflow node')
      await page.locator('#component label:visible input[value="node"]').waitFor({ state: 'attached' })
      await input.fill('HITL')
      const approval = page.locator('#component label:visible input[value="approval"]')
      assert.equal(await approval.count(), 0)
      finish()
      await approval.waitFor({ state: 'attached' })
      assert.equal(await input.inputValue(), 'HITL')
      assert.ok(await input.evaluate((element) => element === document.activeElement))
      assert.deepEqual(errors, [])
      await page.close()
    }
  })
}
