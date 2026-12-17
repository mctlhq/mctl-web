import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { parse } from 'parse5'

const read = path => readFileSync('.output/public/' + path, 'utf8')
const host = process.env.MCTL_PREVIEW_HOST || 'mctl.ai'
const image = 'https://' + host + '/img/mctl-room-v2.jpg'
const home = read('index.html')
assert.doesNotMatch(home, /\b(?:Claude|ChatGPT)\b/i, 'Keep the homepage assistant-neutral')
function headTags(html, tag) {
  const root = parse(html).childNodes.find(node => node.tagName === 'html')
  const head = root.childNodes.find(node => node.tagName === 'head')
  return head.childNodes.filter(node => node.tagName === tag)
    .map(node => Object.fromEntries(node.attrs.map(attr => [attr.name, attr.value])))
}
for (const path of ['', 'privacy/', 'contact/']) {
  const html = read(path + 'index.html')
  const tags = headTags(html, 'meta')
  // The site uses one generic robots policy and no crawler-specific overrides.
  const allowedNames = new Set(['viewport', 'robots', 'description', 'twitter:card', 'twitter:title',
    'twitter:description', 'twitter:image', 'twitter:image:alt'])
  for (const tag of tags) {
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
  const canonical = headTags(html, 'link').filter(tag => tag.rel === 'canonical')
  assert.deepEqual(canonical.map(tag => tag.href), ['https://mctl.ai/' + path])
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
}
const jpeg = readFileSync('.output/public/img/mctl-room-v2.jpg')
// Pin the reviewed card, including the compressed scan past its dimensions.
assert.equal(createHash('sha256').update(jpeg).digest('hex'),
  '51ead31ceeb3941e4b36a3bd71ec95cd7ad12d72d8ae76b776f1eb40f89e6b69', 'Unexpected or incomplete social card')
assert.match(home, /<a\b[^>]*id="contact"[^>]*href="\/contact\/"/, 'Legacy contact bookmark')
assert.equal(jpeg.readUInt16BE(0), 0xffd8)
const frame = Math.max(...[0xc0, 0xc2].map(marker => jpeg.indexOf(Buffer.from([0xff, marker]))))
assert.ok(frame > 0, 'Missing JPEG frame')
assert.equal(jpeg.readUInt16BE(frame + 5), 630)
assert.equal(jpeg.readUInt16BE(frame + 7), 1200)
const { connections, resources } = JSON.parse(read('agents.json'))
const ids = new Set(connections.map(item => item.service))
assert.deepEqual(connections.filter(item => item.service === 'academy').map(item => item.endpoint),
  ['https://academy.mctl.ai/mcp', 'https://academy.mctl.ai/mcp/me'])
assert.deepEqual(ids, new Set(['telegram', 'alice', 'job-feed', 'academy']))
const prompts = connections.map(item => item.testPrompt?.trim())
assert.ok(prompts.every(Boolean), 'Each connection needs a test prompt')
assert.equal(new Set(prompts).size, connections.length, 'Use a distinct prompt for each access scope')
const portal = home.slice(home.indexOf('id="teleports"'))
for (const id of ids) {
  // A modal inside the hidden mobile app list would leave the room inert.
  assert.ok(portal.includes('id="connect-' + id + '-dialog"'), id + ' needs a dialog outside the app list')
  assert.ok(home.includes('id="connect-' + id + '"'), id)
  const redirects = headTags(read('connect/' + id + '/index.html'), 'meta')
    .filter(tag => tag['http-equiv']?.toLowerCase() === 'refresh')
  assert.deepEqual(redirects.map(tag => tag.content), ['0; url=/#connect-' + id], id)
  // A service homepage is not a setup guide. Keep support in the site footer.
  const setup = home.split('id="connect-' + id + '"')[1].split('</details>')[0]
  const { guide, testPrompt } = connections.find(item => item.service === id)
  assert.ok(setup.includes(testPrompt), id + ' must show its default test prompt before hydration')
  const links = [...setup.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(match => match[1])
  assert.deepEqual(links, guide && guide !== new URL(guide).origin + '/' ? [guide] : [], id + ' setup links')
}
const contact = read('contact/index.html')
assert.match(contact, /<form\b[\s\S]*?href="\/privacy\/"[\s\S]*?<\/form>/, 'Keep Privacy accessible in the contact form')
assert.match(contact, /<footer class="day-footer contact-footer" aria-hidden="true">\s*<\/footer>/, 'Keep the Contact footer decorative')
console.log('Verified social cards, canonical URLs, robots directives and setup links for ' + host)
for (const key of ['platform', 'approach']) {
  assert.equal(resources[key], 'https://mctl.ai/agents/' + key + '.json')
  assert.ok(JSON.parse(read('agents/' + key + '.json')).name)
  assert.ok(read('llms.txt').includes(resources[key]))
}
