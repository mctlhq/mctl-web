import { test } from 'node:test'
import assert from 'node:assert/strict'
import { agentBlock, htmlToMarkdown, linkTarget, markdownPage } from './markdown-pages.mjs'

test('the agent block is front matter with the single top-level key agent', () => {
  const keys = agentBlock().split('\n').slice(1, -2).filter(line => /^\S/.test(line))
  assert.deepEqual(keys, ['agent:'])
  // The shape readers strip before hashing (mctlhq/mctl-academy#975):
  // every line inside starts with indentation. Written without nested
  // quantifiers that overlap, so the check cannot backtrack exponentially.
  assert.match(agentBlock() + '\n# Page', /^---\nagent:\n(?:[ \t][^\n]*\n)+---\n/)
})

test('the agent block holds no dates, versions or counts that would change every page', () => {
  {
    const block = agentBlock()
    assert.doesNotMatch(block.replace(/https:\/\/\S+/g, ''), /\d/)
    assert.ok(block.startsWith('---\n') && block.endsWith('---\n'))
    assert.ok(block.length < 400, 'keep the block short')
  }
})

test('the page text follows the block unchanged', () => {
  const html = '<html><body><main><h1>Title</h1><p>Text</p></main></body></html>'
  assert.equal(markdownPage(html), agentBlock() + '\n' + htmlToMarkdown(html))
})

test('converts headings, lists, links and emphasis; drops hidden and interactive parts', () => {
  const md = htmlToMarkdown(`<main>
    <h1>Your world,<br>connected.</h1>
    <p>Read <a href="/privacy/">the policy</a> or <a href="#apps">browse</a>.</p>
    <div aria-hidden="true">decor</div><button>Copy</button><svg><text>x</text></svg>
    <a class="legacy-bookmark" href="#apps">Browse apps</a>
    <ul><li><strong>Add it</strong><span>Paste the address.</span></li>
        <li>Copy <input readonly value="https://tg.mctl.ai/mcp"></li></ul>
    <details><summary><strong>Telegram</strong><span>Summarize chats.</span><b class="setup-action">Connect</b></summary></details>
    <dl><dt>Audit logs</dt><dd>Deleted after 90 days.</dd></dl>
  </main>`)
  assert.equal(md, [
    '# Your world, connected.',
    'Read [the policy](https://mctl.ai/privacy/) or browse.',
    '-   **Add it**Paste the address.\n-   Copy `https://tg.mctl.ai/mcp`',
    '### **Telegram**Summarize chats.',
    '**Audit logs**',
    'Deleted after 90 days.',
  ].join('\n\n') + '\n')
})

test('escapes Markdown syntax in page text, including at the start of a line', () => {
  assert.equal(htmlToMarkdown('<main><p>a*b_c [d]</p><p>---</p><p># not a heading</p><p>1. not a list</p></main>'),
    'a\\*b\\_c \\[d\\]\n\n\\---\n\n\\# not a heading\n\n1\\. not a list\n')
})

test('code samples keep their backticks inside a longer fence', () => {
  const md = htmlToMarkdown('<main><pre><code>a\n```\nb</code></pre><p>Use <code>a`b</code></p></main>')
  assert.match(md, /^(`{4,}|~{3,})\n/)
  assert.ok(md.includes('a\n```\nb'))
  assert.ok(md.includes('Use ``a`b``'))
})

test('escaped angle brackets in prose stay text', () => {
  assert.equal(htmlToMarkdown('<main><p>Replace &lt;hostname&gt; here.</p></main>'), 'Replace \\<hostname> here.\n')
})

test('ampersands never form a character reference, in text or in links', () => {
  assert.equal(htmlToMarkdown('<main><p>Write &amp;lt;team&amp;gt; &amp; more <code>a &amp;&amp; b</code></p></main>'),
    'Write \\&lt;team\\&gt; \\& more `a && b`\n')
  assert.equal(htmlToMarkdown('<main><p>&amp;<span>lt;</span> <a href="/s?q&amp;copy;=1&amp;b=2">s</a></p></main>'),
    '\\&lt; [s](https://mctl.ai/s?q\\&copy;=1\\&b=2)\n')
  assert.equal(htmlToMarkdown('<main><p><a href="/s?q\\&amp;copy;">s</a></p></main>'),
    '[s](https://mctl.ai/s?q%5C\\&copy;)\n')
})

test('links resolve against the page; only http, https and mailto survive', () => {
  const md = htmlToMarkdown('<main><p><a href="javascript:alert(1)">a</a> <a href="data:text/html,x">b</a> ' +
    '<a href="vbscript:x">c</a> <a href="../privacy/">d</a> <a href="mailto:p@mctl.ai">e</a> ' +
    '<a href="//cdn.example/x">f</a></p></main>', 'https://mctl.ai/contact/')
  assert.equal(md, 'a b c [d](https://mctl.ai/privacy/) [e](mailto:p@mctl.ai) [f](https://cdn.example/x)\n')
})

test('link destinations encode characters that would break them', () => {
  assert.equal(htmlToMarkdown('<main><p><a href="https://example.com/a)b (c)">x</a> <a href="/docs\\">y</a></p></main>'),
    '[x](https://example.com/a%29b%20%28c%29) [y](https://mctl.ai/docs/)\n')
  assert.equal(linkTarget('https://example.com/a\\b'), 'https://example.com/a/b')
  assert.equal(linkTarget('mailto:a\\b@x'), 'mailto:a%5Cb@x')
})

test('nested lists keep their nesting, also when wrapped in a div', () => {
  const md = htmlToMarkdown('<main><ol><li>Setup<div><ul><li>Install</li></ul></div></li><li>Run</li></ol></main>')
  assert.match(md, /^1\. +Setup\n(?: *\n)* {4}- +Install\n/)
  assert.match(md, /\n2\. +Run\n$/)
})

test('hidden fields never reach the copy', () => {
  assert.equal(htmlToMarkdown('<main><p>Address <input hidden readonly value="/internal"> ' +
    '<input type="hidden" readonly value="/secret"></p></main>'), 'Address\n')
})

test('code samples keep consecutive blank lines', () => {
  assert.ok(htmlToMarkdown('<main><pre><code>a\n\n\n\nb</code></pre></main>').includes('a\n\n\n\nb'))
})

test('a hidden main publishes nothing', () => {
  assert.equal(htmlToMarkdown('<main hidden><p>Internal content</p></main>'), '\n')
  assert.equal(htmlToMarkdown('<main aria-hidden="true"><p>Internal content</p></main>'), '\n')
})

test('a summary keeps its links', () => {
  assert.equal(htmlToMarkdown('<main><details><summary><a href="/privacy/">Privacy</a></summary></details></main>'),
    '### [Privacy](https://mctl.ai/privacy/)\n')
})

test('content under a hidden ancestor publishes nothing', () => {
  assert.equal(htmlToMarkdown('<div hidden><main><p>Internal content</p></main></div>'), '\n')
})

test('hidden input types match in any case', () => {
  assert.equal(htmlToMarkdown('<main><p>A <input type="HIDDEN" readonly value="secret"></p></main>'), 'A\n')
})

test('adjacent spans inside code keep their exact spacing', () => {
  const md = htmlToMarkdown('<main><pre><code><span>a</span><span>b</span></code></pre><p><code><span>x</span><span>y</span></code></p></main>')
  assert.ok(md.includes('\nab\n'), md)
  assert.ok(md.includes('`xy`'), md)
})

test('inline style may only set custom properties; anything else fails the build', () => {
  for (const style of ['display: none', 'visibility:hidden !important', 'display:n\\6f ne', 'display:none;display:block',
    '--state:none;display:var(--state)', '/* x */ color: red', '\\2d\\2d x: 1', "--a:'/';display:none;--b:'/'",
    '--a: 1 /* c */', '--a:var(--b)', '--a:x(1)', '--a\\:b: 1']) {
    assert.throws(() => htmlToMarkdown(`<main><p>A</p><div style="${style}">B</div></main>`), /only custom properties/, style)
  }
  assert.throws(() => htmlToMarkdown('<body style="display:none"><main><p>A</p></main></body>'), /only custom properties/)
  assert.throws(() => htmlToMarkdown('<main><style>.a{display:none}</style><p class="a">A</p></main>'), /<style> inside/)
  assert.equal(htmlToMarkdown('<main><div style="--order: 0; --scene-time:680ms;"><p style="--chapters:5">A</p></div></main>'), 'A\n')
})

test('password and non-text read-only fields never reach the copy', () => {
  assert.equal(htmlToMarkdown('<main><p>A <input type="password" readonly value="secret"> ' +
    '<input type="checkbox" readonly value="on"></p></main>'), 'A\n')
})

test('text is kept as written: no spaces are invented between elements', () => {
  assert.equal(htmlToMarkdown('<main><p><span>https://</span><span>mctl.ai</span></p></main>'), 'https://mctl.ai\n')
  assert.equal(htmlToMarkdown('<main><p><span>https://</span><span>MCTL.ai</span></p></main>'), 'https://MCTL.ai\n')
  assert.equal(htmlToMarkdown('<main><p><strong>Add it</strong> <span>Open settings.</span></p></main>'),
    '**Add it** Open settings.\n')
})



test('without code, a page converts to its prose alone', () => {
  const html = '<main><p>Text &lt;b&gt;</p><blockquote><pre><code class="language-html">&lt;div&gt;</code></pre></blockquote>' +
    '<p>More <code>&lt;i&gt;</code> <input readonly value="https://x.test/mcp"></p></main>'
  assert.ok(htmlToMarkdown(html).includes('<div>'))
  const prose = htmlToMarkdown(html, undefined, { withCode: false })
  assert.doesNotMatch(prose, /(^|[^\\])<[a-z]/)
  assert.doesNotMatch(prose, /x\.test/)
  assert.match(prose, /Text \\<b>/)
})
