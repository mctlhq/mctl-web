import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, statSync } from 'node:fs'
import { parse } from 'parse5'
import { ORIGIN, PAGES, agentBlock, htmlToMarkdown } from './markdown-pages.mjs'

const read = path => readFileSync('.output/public/' + path, 'utf8')
const host = process.env.MCTL_PREVIEW_HOST || 'mctl.ai'
const image = 'https://' + host + '/img/mctl-room-v2.jpg'
const home = read('index.html')
assert.doesNotMatch(home, /\b(?:Claude|ChatGPT)\b/i, 'Keep the homepage assistant-neutral')
function elements(node, tag) {
  return (node.childNodes || []).flatMap(child => [
    ...(child.tagName && (!tag || child.tagName === tag) ? [child] : []), ...elements(child, tag),
  ])
}
function visibleText(node) {
  if (node.nodeName === '#text') return node.value
  if (!node.tagName || ['script', 'style', 'template'].includes(node.tagName)) return ''
  const a = attrs(node)
  if ('hidden' in a || 'inert' in a || a['aria-hidden'] === 'true') return ''
  return node.childNodes.map(visibleText).join('')
}
function attrs(node) {
  return Object.fromEntries(node.attrs.map(attr => [attr.name, attr.value]))
}
function byId(root, tag, id) {
  const matches = elements(root).filter(node => attrs(node).id === id)
  assert.equal(matches.length, 1, id)
  assert.equal(matches[0].tagName, tag)
  return matches[0]
}
const document = parse(home)
function verifyPage(path, scriptingEnabled) {
  const source = read(path + 'index.html')
  assert.ok(source.trimEnd().endsWith('</body></html>'), 'Incomplete page ' + path)
  const page = parse(source, {
    scriptingEnabled,
    onParseError: error => assert.fail(path + ' invalid HTML ' + error.code),
  })
  assert.equal(elements(page, "base").length, 0, "Unexpected base URL")
  const tags = elements(page, 'meta').map(node => {
    assert.equal(node.parentNode.tagName, 'head', 'Unexpected metadata outside the head')
    return attrs(node)
  })
  // The site uses one generic robots policy and no crawler-specific overrides.
  const allowedNames = new Set(['viewport', 'robots', 'description', 'twitter:card', 'twitter:title',
    'twitter:description', 'twitter:image', 'twitter:image:alt'])
  for (const tag of tags) {
    assert.equal(tag["http-equiv"], undefined, "Unexpected HTTP metadata on " + path)
    if (tag.name !== undefined) assert.ok(allowedNames.has(tag.name), 'Unexpected metadata name ' + tag.name)
    if (tag.property !== undefined) assert.ok(tag.property.startsWith('og:') && !tag.name)
  }
  function meta(key) {
    const attr = key.startsWith('og:') ? 'property' : 'name'
    const matches = tags.filter(tag => tag[attr]?.toLowerCase() === key)
    assert.equal(matches.length, 1, path + ' ' + key)
    assert.ok(matches[0].content?.trim())
    return matches[0].content
  }
  const canonical = elements(page, 'link').filter(node =>
    attrs(node).rel?.toLowerCase().split(/[\t\n\f\r ]+/).includes('canonical'))
  assert.equal(canonical[0]?.parentNode.tagName, 'head')
  assert.deepEqual(canonical.map(node => attrs(node).href), ['https://mctl.ai/' + path])
  assert.equal(meta('og:url'), 'https://mctl.ai/' + path)
  assert.equal(meta('robots'), host !== 'mctl.ai' || path === 'privacy/'
    ? 'noindex, follow' : 'max-image-preview:large, max-snippet:-1, max-video-preview:-1')
  assert.equal(meta('og:title'), meta('twitter:title'))
  assert.equal(meta('og:description'), meta('description'))
  assert.equal(meta('twitter:description'), meta('description'))
  assert.equal(meta('og:image'), image)
  assert.equal(meta('twitter:image'), image)
  assert.equal(meta('og:image:alt'), meta('twitter:image:alt'))
  assert.equal(meta('og:image:width'), '1200')
  assert.equal(meta('og:image:height'), '630')
  assert.equal(meta('og:image:type'), 'image/jpeg')
  if (path === 'privacy/') {
    const article = elements(page, 'article')[0]
    const sections = elements(article, 'h2')
    for (const heading of sections) {
      const siblings = heading.parentNode.childNodes
      const next = siblings.slice(siblings.indexOf(heading) + 1).find(node => node.tagName)
      assert.ok(next && next.tagName !== 'h2' && visibleText(next).trim().length > 0, attrs(heading).id)
    }
    assert.deepEqual(elements(page, 'h1').map(node => node.childNodes[0]?.value), ['Privacy Policy'])
    assert.deepEqual(elements(page, 'h2').map(node => attrs(node).id), [
      'overview', 'data-we-collect', 'how-we-use-your-data', 'data-retention', 'third-party-services',
      'security', 'your-rights', 'contact', 'changes-to-this-policy',
    ])
    assert.ok(elements(page, 'a').some(node => attrs(node).href === 'mailto:privacy@mctl.ai'))
  }
}
for (const path of ['', 'privacy/', 'contact/']) {
  verifyPage(path, true)
  verifyPage(path, false)
}
const jpeg = readFileSync('.output/public/img/mctl-room-v2.jpg')
// Pin the reviewed card, including the compressed scan past its dimensions.
assert.equal(createHash('sha256').update(jpeg).digest('hex'),
  '51ead31ceeb3941e4b36a3bd71ec95cd7ad12d72d8ae76b776f1eb40f89e6b69', 'Unexpected or incomplete social card')
assert.equal(attrs(byId(document, 'a', 'contact')).href, '/contact/')
assert.equal(jpeg.readUInt16BE(0), 0xffd8)
const frame = Math.max(...[0xc0, 0xc2].map(marker => jpeg.indexOf(Buffer.from([0xff, marker]))))
assert.ok(frame > 0, 'Missing JPEG frame')
assert.equal(jpeg.readUInt16BE(frame + 5), 630)
assert.equal(jpeg.readUInt16BE(frame + 7), 1200)
const { connections, resources } = JSON.parse(read('agents.json'))
assert.deepEqual(JSON.parse(read('agents.json')), JSON.parse(readFileSync('public/agents.json', 'utf8')))
assert.equal(connections.length, 5)
for (const entry of connections) {
  for (const key of ['name', 'service', 'task', 'endpoint', 'guide', 'access', 'testPrompt']) {
    assert.ok(entry[key]?.trim(), entry.name + ' needs ' + key)
  }
}
const ids = new Set(connections.map(item => item.service))
assert.deepEqual(connections.filter(item => item.service === 'academy').map(item => item.endpoint),
  ['https://academy.mctl.ai/mcp', 'https://academy.mctl.ai/mcp/me'])
assert.deepEqual(ids, new Set(['telegram', 'alice', 'job-feed', 'academy']))
const prompts = connections.map(item => item.testPrompt?.trim())
assert.ok(prompts.every(Boolean), 'Each connection needs a test prompt')
assert.equal(new Set(prompts).size, connections.length, 'Use a distinct prompt for each access scope')
const portal = byId(document, 'div', 'teleports')
assert.equal(portal.parentNode.tagName, 'body')
for (const id of ids) {
  // A modal inside the hidden mobile app list would leave the room inert.
  const dialog = byId(document, 'dialog', 'connect-' + id + '-dialog')
  assert.ok(dialog.parentNode === portal, id + ' needs a dialog in the portal')
  const setup = byId(document, 'div', 'connect-' + id)
  assert.equal(setup.parentNode.tagName, 'details')
  // Nitro generates a single refresh. No base, script or noscript may override its destination.
  assert.equal(read('connect/' + id + '/index.html').trim(),
    '<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0; url=/#connect-' + id + '"></head></html>')
  const [summary] = elements(setup.parentNode, 'summary')
  assert.equal(elements(summary, 'a').length, 0, 'No competing link in ' + id)
  if (id === 'job-feed') assert.match(visibleText(summary), /sample of IT job listings/)
  const { guide, testPrompt, endpoint, access } = connections.find(item => item.service === id)
  assert.ok(visibleText(setup).includes(access), id + ' setup permissions')
  assert.deepEqual(elements(setup, 'q').map(node => node.childNodes[0]?.value), [testPrompt])
  assert.deepEqual(elements(setup, 'input').map(node => attrs(node).value), [endpoint])
  const [address] = elements(setup, 'input')
  assert.ok('readonly' in attrs(address))
  checkControl(address, true)
  const controls = elements(setup, 'button')
  const scopes = controls.filter(node => 'aria-pressed' in attrs(node))
  assert.deepEqual(scopes.map(node => [visibleText(node), attrs(node)['aria-pressed']]),
    id === 'academy' ? [['Catalog', 'true'], ['My progress', 'false']] : [])
  assert.deepEqual(controls.filter(node => !scopes.includes(node)).map(node => attrs(node)['aria-label']),
    ['address', 'test prompt'].map(item => 'Copy ' + connections.find(entry => entry.service === id).name + ' ' + item))
  for (const control of controls) checkControl(control)
  const links = elements(setup, 'a').map(node => attrs(node).href)
  const site = { telegram: 'https://tg.mctl.ai/', 'job-feed': 'https://jf.mctl.ai/', academy: 'https://academy.mctl.ai/', alice: 'https://alice.mctl.ai/en/' }[id]
  assert.deepEqual(links, [...new Set([guide, site])], id + ' setup links')
}
assert.equal(elements(document, 'summary').length, ids.size)
assert.ok(!visibleText(byId(document, 'section', 'apps')).includes('Glovo'))
assert.deepEqual(connections.filter(item => item.service === 'academy').map(item => item.guide),
  ['public', 'personal'].map(mode => 'https://academy.mctl.ai/mcp-guide?mode=' + mode))
const contact = parse(read('contact/index.html'))
const [form] = elements(contact, 'form')
const fields = [byId(form, 'input', 'user-name'), byId(form, 'input', 'user-email'),
  byId(form, 'textarea', 'user-message')]
const submit = elements(form, 'button').filter(node => attrs(node).type === 'submit')
assert.equal(submit.length, 1)
assert.ok(visibleText(submit[0]).trim())
for (const field of [...fields, ...submit]) checkControl(field)
function checkControl(field, readOnly = false) {
  if (field.tagName === 'input') {
    const types = attrs(field).id === 'user-email' ? ['text', 'email'] : ['text']
    assert.ok(types.includes(attrs(field).type || 'text'))
  }
  for (let parent = field; parent?.tagName; parent = parent.parentNode) {
    const attributes = attrs(parent)
    assert.ok((readOnly || !('readonly' in attributes)) && !('inert' in attributes) && !('hidden' in attributes) && !('disabled' in attributes) && attributes.type !== 'hidden')
  }
}
assert.ok(elements(form, 'a').some(node => attrs(node).href === '/privacy/'))
const footer = elements(contact, 'footer').find(node => attrs(node).class === 'day-footer contact-footer mx-site')
assert.equal(attrs(footer)['aria-hidden'], 'true')
assert.equal(footer.childNodes.length, 0)
console.log('Verified social cards, canonical URLs, robots directives and setup links for ' + host)
// Pin the whole static file: retired pages, malformed XML and encoded URLs cannot slip in.
assert.equal(read('sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://mctl.ai/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>
  <url><loc>https://mctl.ai/contact/</loc></url>
</urlset>
`, 'Update this copy when the sitemap changes on purpose')
for (const key of ['platform', 'approach']) {
  // Retired human pages: nginx redirects them, so a built file would be unreachable.
  // Only ENOENT proves absence; a permission error must fail the check.
  assert.throws(() => statSync('.output/public/' + key + '/index.html'), { code: 'ENOENT' }, key + ' page is retired')
  assert.equal(resources[key], 'https://mctl.ai/agents/' + key + '.json')
  assert.ok(JSON.parse(read('agents/' + key + '.json')).name)
  assert.ok(read('llms.txt').includes(resources[key]))
}

// Markdown copies for agents: one per page, each opening with the fixed agent
// block, and the home copy lists every MCP address from agents.json.
for (const path of PAGES) {
  const markdown = read(path + 'index.md')
  assert.ok(markdown.startsWith(agentBlock() + '\n# '), path + 'index.md needs the agent block, then the page title')
  // Code samples may show tags; prose must not. Convert the page again
  // without its code instead of cutting code out of the Markdown.
  const prose = htmlToMarkdown(read(path + 'index.html'), ORIGIN + '/' + path, { withCode: false })
  // An escaped \< is text, not a tag.
  assert.doesNotMatch(prose, /(^|[^\\])<[a-z][^>]*>/im, path + 'index.md carries raw HTML')
  assert.ok(read('llms.txt').includes('https://mctl.ai/' + path + 'index.md'), 'llms.txt lists ' + path + 'index.md')
}
for (const { endpoint, testPrompt } of connections.filter(item => item.endpoint !== 'https://academy.mctl.ai/mcp/me')) {
  assert.ok(read('index.md').includes('`' + endpoint + '`'), 'index.md lists ' + endpoint)
  assert.ok(read('index.md').includes(testPrompt), 'index.md shows ' + testPrompt)
}
console.log('Verified Markdown copies of ' + PAGES.length + ' pages')
