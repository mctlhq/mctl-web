import { test } from 'node:test'
import assert from 'node:assert/strict'
import { agentBlock, htmlToMarkdown, markdownPage } from './markdown-pages.mjs'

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
    <ol><li><strong>Add it</strong><span>Paste the address.</span></li>
        <li>Copy <input readonly value="https://tg.mctl.ai/mcp"></li></ol>
    <details><summary><strong>Telegram</strong><span>Summarize chats.</span><b class="setup-action">Connect</b></summary></details>
    <dl><dt>Audit logs</dt><dd>Deleted after 90 days.</dd></dl>
  </main>`)
  assert.equal(md, [
    '# Your world, connected.',
    'Read [the policy](https://mctl.ai/privacy/) or browse.',
    '1. **Add it** Paste the address.\n2. Copy `https://tg.mctl.ai/mcp`',
    '### Telegram: Summarize chats.',
    '**Audit logs**',
    'Deleted after 90 days.',
  ].join('\n\n') + '\n')
})

test('escapes Markdown syntax in page text', () => {
  assert.equal(htmlToMarkdown('<main><p>a*b_c [d]</p></main>'), 'a\\*b\\_c \\[d\\]\n')
})

test('code samples keep their backticks inside a longer fence', () => {
  const md = htmlToMarkdown('<main><pre>a\n```\nb</pre><p>Use <code>a`b</code></p></main>')
  assert.equal(md, '````\na\n```\nb\n````\n\nUse ``a`b``\n')
})

test('escaped angle brackets in prose stay text', () => {
  assert.equal(htmlToMarkdown('<main><p>Replace &lt;hostname&gt; here.</p></main>'), 'Replace \\<hostname> here.\n')
})

test('only http, https, mailto and site-relative links are kept', () => {
  const md = htmlToMarkdown('<main><p><a href="javascript:alert(1)">a</a> <a href="data:text/html,x">b</a> ' +
    '<a href="//evil.example/">c</a> <a href="/x/">d</a> <a href="mailto:p@mctl.ai">e</a></p></main>')
  assert.equal(md, 'a b c [d](https://mctl.ai/x/) [e](mailto:p@mctl.ai)\n')
})

test('link destinations escape parentheses and spaces', () => {
  assert.equal(htmlToMarkdown('<main><p><a href="https://example.com/a)b (c)">x</a></p></main>'),
    '[x](https://example.com/a%29b%20%28c%29)\n')
})

test('nested lists are indented past the parent marker', () => {
  assert.equal(htmlToMarkdown('<main><ol><li>a<ul><li>b<ol><li>c</li></ol></li></ul></li></ol></main>'),
    '1. a\n   - b\n     1. c\n')
})
