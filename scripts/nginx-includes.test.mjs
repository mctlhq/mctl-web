// nginx's add_header is inherited only into a block that declares none of its
// own. Every block that sets any header must therefore include the shared
// security headers and the generated Report-Only header itself.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const SEC = 'include /etc/nginx/snippets/security-headers.conf;'
const RO = 'include /etc/nginx/snippets/csp-report-only.conf;'

/** Splits a server block into [{ head, body }] for each top-level location. */
export function locations(text) {
  const out = []
  const re = /^\s{4}(location\s[^{]*)\{/gm
  for (const m of text.matchAll(re)) {
    let depth = 1
    let i = m.index + m[0].length
    for (; i < text.length && depth > 0; i++) {
      if (text[i] === '{') depth++
      else if (text[i] === '}') depth--
    }
    if (depth !== 0) throw new Error(`unbalanced braces in ${m[1]}`)
    out.push({ head: m[1].trim(), body: text.slice(m.index + m[0].length, i - 1) })
  }
  return out
}

export function problems(text) {
  const bad = []
  const locs = locations(text)
  if (locs.length === 0) bad.push('parsed no locations')
  const header = /^\s*add_header\s/m
  // Health checks deliberately carry no security headers (plain-text probes).
  const exempt = new Set(['location = /healthz', 'location = /readyz'])
  for (const l of locs) {
    if (!header.test(l.body) || exempt.has(l.head)) continue
    if (!l.body.includes(SEC)) bad.push(`${l.head}: missing ${SEC}`)
    if (!l.body.includes(RO)) bad.push(`${l.head}: missing ${RO}`)
    if (/add_header\s+Content-Security-Policy/i.test(l.body)) bad.push(`${l.head}: inline CSP header, use the snippet`)
  }
  const serverLevel = text.replace(/^\s{4}location\s[^{]*\{[\s\S]*?^\s{4}\}/gm, '')
  if (!serverLevel.includes(SEC)) bad.push(`server level: missing ${SEC}`)
  if (!serverLevel.includes(RO)) bad.push(`server level: missing ${RO}`)
  return bad
}

const NGINX = readFileSync(join(here, '../nginx.conf'), 'utf8')

test('every location that sets a header includes the shared snippets', () => {
  assert.deepEqual(problems(NGINX), [])
  assert.ok(locations(NGINX).length >= 6)
})

test('MUTATION: dropping the include from one location is detected', () => {
  const m = NGINX.replace(
    `add_header Cache-Control "public, immutable";\n        ${SEC}\n        ${RO}\n`,
    'add_header Cache-Control "public, immutable";\n',
  )
  assert.notEqual(m, NGINX)
  const p = problems(m)
  assert.equal(p.length, 2)
  assert.match(p[0], /_nuxt/)
})

test('MUTATION: a reintroduced inline CSP copy is detected', () => {
  const m = NGINX.replace(`${SEC}\n        ${RO}\n        try_files $uri $uri/ =404;`,
    `${SEC}\n        ${RO}\n        add_header Content-Security-Policy "default-src 'self';" always;\n        try_files $uri $uri/ =404;`)
  assert.notEqual(m, NGINX)
  assert.ok(problems(m).some((x) => /inline CSP/.test(x)))
})

test('retired pages redirect people to a readable page, never to JSON', () => {
  const target = (key) => {
    const at = NGINX.indexOf(`location ~ ^/${key}/?$ {`)
    assert.ok(at >= 0, key + ' location')
    return NGINX.slice(at, NGINX.indexOf('}', at)).match(/return 301 (\S+);/)?.[1]
  }
  assert.equal(target('platform'), 'https://docs.mctl.ai/platform/overview')
  assert.equal(target('approach'), '/')
})

test('human routes never redirect to the machine-readable directory', () => {
  assert.doesNotMatch(NGINX, /(?:return 30[1278]|rewrite \S+)\s+\S*\/agents\//)
})

test('Markdown negotiation: q=0 refuses it, index.html URLs are rewritten too', () => {
  const start = NGINX.indexOf('map $http_accept $wants_markdown')
  const map = NGINX.slice(start, NGINX.indexOf('\n}', start))
  // nginx and JavaScript read these regexes the same way.
  // Rules are single-quoted; nginx turns each doubled backslash into one.
  const rules = [...map.matchAll(/'~\*([^']+)' ([01]);/g)].map(([, re, v]) => [new RegExp(re.replace(/\\\\/g, '\\'), 'i'), v])
  const wants = accept => (rules.find(([re]) => re.test(accept))?.[1] ?? '0') === '1'
  assert.equal(wants('text/markdown'), true)
  assert.equal(wants('text/markdown, text/html;q=0.9'), true)
  assert.equal(wants('text/html, text/markdown;q=0'), false)
  assert.equal(wants('text/markdown;q=0.000, */*'), false)
  assert.equal(wants('text/markdown;q=0.5'), true)
  assert.equal(wants('text/html, text/markdown; charset=utf-8; q=0'), false)
  assert.equal(wants('text/html, text/markdown-extra'), false)
  assert.equal(wants('text/markdown; charset=utf-8'), true)
  assert.equal(wants('text/html; foo="x,text/markdown,y"'), false)
  assert.equal(wants('text/html; foo="x,y", text/markdown'), true)
  assert.equal(wants('text/html; foo="a\\",text/markdown"'), false)
  assert.equal(wants('text/markdown; p="a,b"; q=0'), false)
  assert.equal(wants('TEXT/MARKDOWN'), true)
  assert.equal(wants('text/html,application/xhtml+xml,*/*;q=0.8'), false)
  const rewrite = NGINX.match(/rewrite \^\(\.\*\/\)\(index\\\.html\)\?\$ \$1index\.md last;/)
  assert.ok(rewrite, 'rewrite covers / and /index.html')
})
