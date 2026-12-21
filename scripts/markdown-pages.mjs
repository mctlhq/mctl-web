// Writes a Markdown copy of each prerendered page for AI agents:
// .output/public/<path>index.html -> .output/public/<path>index.md
//
// The Markdown is converted from the built HTML, so it can never drift from
// what people see. Each file starts with a small front-matter block that tells
// an agent how to use the site.
//
// Keep that block STABLE. Some citation systems hash whole pages, so a block
// that changes (a date, a version, a count) makes every page look changed
// although its text did not. The block holds only fixed URLs, is the same on
// every page, and is separated from the page text by the front-matter fence.
// Its only top-level key is `agent`, a mapping, the shape Nebius and Tavily
// docs use: readers that hash pages already strip front matter of exactly
// that shape, so another top-level key would keep the block in their hash.
import { readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { parse } from 'parse5'

export const ORIGIN = 'https://mctl.ai'
export const PAGES = ['', 'contact/', 'privacy/']

export function agentBlock() {
  return [
    '---',
    'agent:',
    '  instructions: Markdown copy of an MCTL page. Connect an app as a custom MCP connector in your AI assistant.',
    `  index: ${ORIGIN}/llms.txt`,
    `  apps: ${ORIGIN}/agents.json`,
    '---',
    '',
  ].join('\n')
}

const SKIP = new Set(['script', 'style', 'template', 'noscript', 'svg', 'canvas', 'button', 'input',
  'textarea', 'select', 'form', 'dialog', 'nav', 'img', 'video', 'iframe'])
// Interactive chrome with no meaning outside the browser: retired-anchor
// bookmarks, the 3D room's track, open/close labels and the page's own
// table of contents.
const SKIP_CLASS = ['legacy-bookmark', 'day-track', 'setup-action', 'contents', 'try-link']
const BLOCK = new Set(['p', 'div', 'section', 'article', 'main', 'details', 'summary', 'ul', 'ol',
  'li', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'pre', 'blockquote', 'table', 'tr', 'dl', 'dt', 'dd',
  'figure', 'figcaption', 'aside', 'label', 'fieldset', 'header', 'footer'])

const attrs = node => Object.fromEntries((node.attrs || []).map(a => [a.name, a.value]))

function hidden(node) {
  const a = attrs(node)
  const classes = (a.class || '').split(/\s+/)
  return 'hidden' in a || 'inert' in a || a['aria-hidden'] === 'true' ||
    SKIP_CLASS.some(name => classes.includes(name))
}

// A read-only field holds a value to copy, such as an MCP address.
const copyValue = node => node.tagName === 'input' && 'readonly' in attrs(node) && attrs(node).value

function find(node, tag) {
  if (node.tagName === tag) return node
  for (const child of node.childNodes || []) {
    const hit = find(child, tag)
    if (hit) return hit
  }
  return null
}

// Only web, mail and site-relative links survive; any other scheme
// (javascript:, data:, vbscript: ...) is dropped with its link, keeping the text.
function absolute(href) {
  if (!href) return null
  const url = href.startsWith('/') && !href.startsWith('//') ? ORIGIN + href
    : /^(https?:|mailto:)/i.test(href) ? href : null
  // Characters that would end or break a Markdown link destination.
  return url && url.replace(/[()<>\s]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase().padStart(2, '0'))
}

// `<` is escaped too, so text such as "&lt;hostname&gt;" stays text and
// never reads as an HTML tag.
const escapeText = text => text.replace(/([\\`*_[\]<])/g, '\\$1')

// A code span or fence uses one backtick more than the longest run inside it,
// so the sample cannot close it early.
const ticks = (body, min) => '`'.repeat(Math.max(min, ...[...body.matchAll(/`+/g)].map(m => m[0].length + 1)))

// Inline text of a node, with links, emphasis and code.
function inline(node) {
  if (node.nodeName === '#text') return escapeText(node.value)
  if (copyValue(node)) return ' `' + attrs(node).value + '`'
  if (!node.tagName || SKIP.has(node.tagName) || hidden(node)) return ''
  const inner = () => joinInline(node.childNodes || [])
  switch (node.tagName) {
    case 'br': return '\n'
    case 'code': case 'kbd': {
      const body = collapse(text(node))
      const fence = ticks(body, 1)
      const pad = body.startsWith('`') || body.endsWith('`') ? ' ' : ''
      return fence + pad + body + pad + fence
    }
    case 'strong': case 'b': { const t = collapse(inner()); return t ? `**${t}**` : '' }
    case 'em': case 'i': { const t = collapse(inner()); return t ? `*${t}*` : '' }
    case 'q': return '“' + inner() + '”'
    case 'a': {
      const t = collapse(inner())
      // In-page anchors only scroll; keep their words, drop the link.
      if (attrs(node).href?.startsWith('#')) return t
      const href = absolute(attrs(node).href)
      return t && href && href !== t ? `[${t}](${href})` : t
    }
    default: return inner()
  }
}

// Two elements side by side (a label and its value, two links) render as
// separate words in the browser through CSS; keep a space between them.
function joinInline(children) {
  let out = ''
  let previousElement = false
  for (const child of children) {
    const part = inline(child)
    if (!part) continue
    const element = Boolean(child.tagName)
    if (element && previousElement && out && !/\s$/.test(out) && !/^[\s.,;:!?)]/.test(part)) out += ' '
    out += part
    previousElement = element
  }
  return out
}

function text(node) {
  if (node.nodeName === '#text') return node.value
  return (node.childNodes || []).map(text).join('')
}

const collapse = s => s.replace(/[ \t\r\n\f]+/g, ' ').trim()

// Block-level walk. Returns an array of Markdown blocks.
function blocks(node, indent = '') {
  if (node.nodeName === '#text') return []
  if (!node.tagName || SKIP.has(node.tagName) || hidden(node)) return []
  const tag = node.tagName
  const heading = /^h([1-6])$/.exec(tag)
  if (heading) {
    const t = collapse(inline(node))
    return t ? ['#'.repeat(Number(heading[1])) + ' ' + t] : []
  }
  if (tag === 'pre') {
    const body = text(node).replace(/\n+$/, '')
    const fence = ticks(body, 3)
    return [fence + '\n' + body + '\n' + fence]
  }
  if (tag === 'ul' || tag === 'ol') {
    const items = (node.childNodes || []).filter(c => c.tagName === 'li' && !hidden(c))
    const lines = items.map((li, i) => {
      const marker = tag === 'ol' ? `${i + 1}.` : '-'
      const own = collapse(joinInline((li.childNodes || []).filter(c => !['ul', 'ol'].includes(c.tagName))))
      const nested = (li.childNodes || []).filter(c => ['ul', 'ol'].includes(c.tagName))
        // A nested list is indented past its parent's marker ("1. " is 3 wide).
        .flatMap(c => blocks(c, indent + ' '.repeat(marker.length + 1)))
      return [indent + marker + ' ' + own, ...nested].join('\n')
    }).filter(line => line.trim() !== '-')
    return lines.length ? [lines.join('\n')] : []
  }
  if (tag === 'blockquote') {
    return blocks({ ...node, tagName: 'div' }).map(b => b.split('\n').map(l => '> ' + l).join('\n'))
  }
  if (tag === 'summary') {
    const t = collapse(joinInline(node.childNodes || []))
    return t ? ['### ' + t.replace(/^\*\*(.+?)\*\* /, '$1: ')] : []
  }
  if (tag === 'dt') {
    const t = collapse(inline(node))
    return t ? ['**' + t + '**'] : []
  }
  const children = node.childNodes || []
  const hasBlock = children.some(c => c.tagName && (BLOCK.has(c.tagName) || /^h[1-6]$/.test(c.tagName)))
  if (!hasBlock) {
    const t = collapse(inline(node))
    return t ? [t] : []
  }
  // Mixed content: group runs of inline children into paragraphs.
  const out = []
  let run = []
  const flush = () => {
    const t = collapse(joinInline(run))
    if (t) out.push(t)
    run = []
  }
  for (const child of children) {
    if (child.tagName && (BLOCK.has(child.tagName) || /^h[1-6]$/.test(child.tagName))) {
      flush()
      out.push(...blocks(child, indent))
    } else run.push(child)
  }
  flush()
  return out
}

export function htmlToMarkdown(html) {
  const document = parse(html)
  const main = find(document, 'main') || find(document, 'body')
  const out = blocks(main)
  // Drop immediate duplicates (responsive layouts render some text twice).
  return out.filter((b, i) => b !== out[i - 1]).join('\n\n') + '\n'
}

export function markdownPage(html) {
  return agentBlock() + '\n' + htmlToMarkdown(html)
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = process.argv[2] || '.output/public'
  for (const path of PAGES) {
    const html = readFileSync(`${root}/${path}index.html`, 'utf8')
    writeFileSync(`${root}/${path}index.md`, markdownPage(html))
    console.log('Wrote ' + path + 'index.md')
  }
}
