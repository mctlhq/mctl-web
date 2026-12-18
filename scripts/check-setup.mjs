// Run after generation against a static server with Chrome installed.
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'

// Playwright treats opacity: 0 as visible, and innerText keeps text that sits
// in a transparent child. A label or disclosure counts only when the element
// and every ancestor up to it are actually opaque.
function shownText(root) {
  const options = { opacityProperty: true, visibilityProperty: true }
  const concealed = (el) => {
    for (let node = el; node; node = node.parentElement) {
      if (Number(getComputedStyle(node).opacity) === 0) return true
      if (!node.checkVisibility(options)) return true
      if (node === root) return false
    }
    return true
  }
  if (concealed(root)) return ''
  let text = ''
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const value = walker.currentNode.textContent
    if (!value.trim()) continue
    const parent = walker.currentNode.parentElement
    if (!parent || concealed(parent)) return ''
    text += value
  }
  return text.trim()
}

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
    assert.equal(await page.locator('#apps summary a').count(), 0)
    assert.equal(await page.locator('#apps .app-line').count(), 4)
    assert.equal(await page.locator('.hours [data-service="glovo"]').count(), 1)
    for (const service of ['telegram', 'job-feed', 'alice', 'academy']) {
      await page.locator('.hours [data-service="' + service + '"]').click()
      await page.locator('.try-link').click()
      assert.ok(await modal.locator('h2').evaluate(el =>
        getComputedStyle(el).color === getComputedStyle(el.closest('dialog')).color))
      const choices = entries.connections.filter(entry => entry.service === service)
      for (const index of service === 'academy' ? [0, 1, 0] : [0]) {
        if (service === 'academy') {
          const button = modal.getByRole('button', { name: index ? 'My progress' : 'Catalog', exact: true })
          await button.click()
          assert.equal(await button.getAttribute('aria-pressed'), 'true')
        }
        const entry = choices[index]
        const link = modal.locator('.setup-guide')
        assert.equal(await link.getAttribute('href'), entry.guide)
        assert.equal((await link.innerText()).trim(), service === 'job-feed' ? 'Open Job Feed' : 'View setup guide')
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
    await page.goto(new URL('/#apps', url).href)
    const job = page.locator('summary').filter({ hasText: 'Job Feed' })
    await job.locator('span').first().click()
    const jobSetup = width === 390 ? modal : page.locator('details[open]')
    await jobSetup.getByRole('link', { name: 'Open Job Feed' }).waitFor()
    assert.equal(page.url(), new URL('/#apps', url).href)
    await page.goto(new URL('/approach/', url).href)
    await page.locator('#send-prompt').click()
    await page.locator('#release-demo[data-state="running"]').waitFor()
    await page.goto(new URL('/contact/', url).href)
    for (const [id, value] of [['name', 'Test'], ['email', 'test@example.org'], ['message', 'Setup help']]) {
      const field = page.locator('#user-' + id)
      await field.fill(value)
      assert.equal(await field.inputValue(), value)
    }
    const submit = page.locator('form button[type="submit"]')
    await submit.click({ trial: true })
    assert.ok(await submit.evaluate(shownText))
    await page.goto(new URL('/privacy/', url).href)
    const headings = page.locator('article h2')
    assert.equal(await headings.count(), 9)
    for (const heading of await headings.all()) {
      assert.ok(await heading.evaluate(shownText))
      const content = heading.locator('xpath=following-sibling::*[1]')
      assert.ok(await content.evaluate(shownText))
    }
    await page.close()
    console.log('Setup and contact passed at width', width)
  }
} finally {
  await browser.close()
}
