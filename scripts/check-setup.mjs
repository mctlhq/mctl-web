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
    await page.locator('.hours [data-service="academy"]').click()
    await page.locator('.try-link').click()
    const modal = page.locator('dialog[open]')
    for (const [label, path, prompt] of [
      ['Catalog', '/mcp', /courses/i],
      ['My progress', '/mcp/me', /my progress/i],
      ['Catalog', '/mcp', /courses/i],
    ]) {
      const button = modal.getByRole('button', { name: label, exact: true })
      await button.click()
      assert.equal(await button.getAttribute('aria-pressed'), 'true')
      const address = modal.locator('.endpoint input')
      assert.ok(await address.isVisible())
      assert.equal(await address.inputValue(), 'https://academy.mctl.ai' + path)
      assert.match(await modal.locator('.test-prompt q').innerText(), prompt)
    }
    await page.goto(new URL('/contact/', url).href)
    for (const [id, value] of [['name', 'Test'], ['email', 'test@example.org'], ['message', 'Setup help']]) {
      const field = page.locator('#user-' + id)
      await field.fill(value)
      assert.equal(await field.inputValue(), value)
    }
    await page.close()
    console.log('Setup and contact passed at width', width)
  }
} finally {
  await browser.close()
}
