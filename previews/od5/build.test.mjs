import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'

const read = path => readFileSync(join(import.meta.dirname, 'dist', path), 'utf8')
const html = path => read(join(path, 'index.html'))

test('design assets match ui.mctl.ai/0.20.2', () => {
  const pinned = {
    'mctl.css': '063ceae822d3b139c670fd2b687a00ff021cf2d75443995c14c3b19145324958',
    'global.css': 'cd78060bdc83c56508594fe20fd9302951130e8720604c547140c16f1762ff03',
    'site.css': 'd184836c17818edbe85923d356da872113f07cb8d088477796f39d0fc01ad31a',
  }
  for (const [name, digest] of Object.entries(pinned)) {
    assert.equal(createHash('sha256').update(read('assets/' + name)).digest('hex'), digest)
  }
})

test('crawlers are excluded and both dark paths serve the same content', () => {
  assert.match(read('robots.txt'), /Disallow: \/$/m)
  assert.equal(html('/'), html('/en/'))
  assert.equal(html('/privacy/'), html('/en/privacy/'))
})

for (const prefix of ['/', '/en/', '/en-light/']) {
  const theme = prefix === '/en-light/' ? 'light' : 'dark'
  const home = theme === 'light' ? '/en-light/' : '/'
  for (const path of [prefix, prefix + 'privacy/']) {
    test(path + ' has local assets, working navigation and no forms', () => {
      const page = html(path)
      assert.ok(page.includes(`<html lang="en" data-theme="${theme}">`))
      assert.match(page, /name="robots" content="noindex,nofollow"/)
      assert.match(page, /href="https:\/\/github.com\/mctlhq"/)
      assert.doesNotMatch(page, /{{|chatgpt\.site|<form|<iframe|<script[^>]*src="https?:/i)
      for (const [, href] of page.matchAll(/(?:href|src)="([/#][^"]*)"/g)) {
        if (href.startsWith('/assets/')) {
          assert.ok(read(href).length > 0)
          continue
        }
        const [route, fragment] = href.split('#')
        const target = html(route || path)
        if (fragment) assert.ok(target.includes(`id="${fragment}"`), href)
      }
    })
  }

  test(prefix + ' links the app catalog and draft policy in the selected theme', () => {
    const landing = html(prefix)
    assert.ok(landing.includes(`href="${home}privacy/"`))
    assert.equal(landing.match(/<article /g).length, 4)
    assert.match(landing, /href="https:\/\/academy.mctl.ai\/practice">Start practice</)
    assert.match(landing, /href="https:\/\/gm.mctl.ai\/"/)
    assert.match(landing, /Available now[\s\S]*Kubernetes Platform[\s\S]*Planned/)
    assert.match(landing, /Closed-loop Agentic Engineering/)
    const policy = html(prefix + 'privacy/')
    assert.ok(policy.includes(`href="${home}#apps"`))
    assert.match(policy, /Draft for review/)
    assert.match(policy, /href="https:\/\/mctl.ai\/privacy\/"/)
    assert.match(policy, /ZITADEL/)
    assert.match(policy, /verified primary email address/)
    assert.doesNotMatch(policy, /or your public profile email/)
  })
}
