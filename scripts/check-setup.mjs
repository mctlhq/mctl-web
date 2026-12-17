// Run after generation against a static server with Chrome installed.
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'

const url = new URL(process.argv[2] || 'http://127.0.0.1:45193/')
const browser = await chromium.launch({ channel: 'chrome', args: ['--disable-webgl'] })
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 844 }, reducedMotion: 'reduce' })
    page.setDefaultTimeout(8000)
    await page.route('**/*', route => {
      const request = route.request()
      return request.method() === 'GET' && new URL(request.url()).origin === url.origin
        ? route.continue() : route.abort()
    })
    await page.goto(url.href)
    await page.locator('.room.failed').waitFor()
    const entries = await page.evaluate(async () => (await fetch('/agents.json')).json())
    const modal = page.locator('dialog[open]')
    for (const service of ['telegram', 'job-feed', 'alice', 'academy']) {
      await page.locator('.hours [data-service="' + service + '"]').click()
      await page.locator('.try-link').click()
      const choices = entries.connections.filter(entry => entry.service === service)
      for (const index of service === 'academy' ? [0, 1, 0] : [0]) {
        if (service === 'academy') {
          const button = modal.getByRole('button', { name: index ? 'My progress' : 'Catalog', exact: true })
          await button.click()
          assert.equal(await button.getAttribute('aria-pressed'), 'true')
        }
        const entry = choices[index]
        const address = modal.locator('.endpoint input')
        await address.click()
        await address.selectText()
        assert.equal(await address.inputValue(), entry.endpoint)
        assert.equal(await address.evaluate(el => el.selectionEnd - el.selectionStart), entry.endpoint.length)
        assert.equal(await modal.locator('.test-prompt q').innerText(), entry.testPrompt)
        assert.ok((await modal.locator('.setup-steps').innerText()).includes(entry.access))
        for (const selector of ['.endpoint button', '.test-prompt button']) {
          await modal.locator(selector).click({ trial: true })
        }
      }
      await modal.getByRole('button', { name: 'Close setup' }).click()
    }
    await page.goto(new URL('/contact/', url).href)
    for (const [id, value] of [['name', 'Test'], ['email', 'test@example.org'], ['message', 'Setup help']]) {
      const field = page.locator('#user-' + id)
      await field.fill(value)
      assert.equal(await field.inputValue(), value)
    }
    await page.locator('form button[type="submit"]').click({ trial: true })
    await page.goto(new URL('/privacy/', url).href)
    const headings = page.locator('article h2')
    assert.equal(await headings.count(), 9)
    for (const heading of await headings.all()) {
      assert.ok(await heading.isVisible())
      const content = heading.locator('xpath=following-sibling::*[1]')
      assert.ok(await content.isVisible())
      assert.ok((await content.innerText()).trim())
      assert.ok(await content.evaluate(el => el.checkVisibility({ opacityProperty: true, visibilityProperty: true })))
    }
    await page.close()
    console.log('Setup and contact passed at width', width)
  }
} finally {
  await browser.close()
}
