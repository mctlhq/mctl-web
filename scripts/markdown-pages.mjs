// Writes a Markdown copy of each prerendered page for AI agents:
// .output/public/<path>index.html -> .output/public/<path>index.md
//
// The Markdown is converted from the built HTML, so it can never drift from
// what people see. parse5 strips what a reader cannot see or use (hidden
// parts, scripts, controls, in-page anchors) and resolves links; turndown
// then writes the Markdown and does the escaping, list nesting and code
// fencing. Each file starts with a small front-matter block that tells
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
import { parse, serialize } from 'parse5'
import TurndownService from 'turndown'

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
  'textarea', 'select', 'form', 'dialog', 'nav', 'img', 'video', 'iframe', 'object', 'embed'])
// Interactive chrome with no meaning outside the browser: retired-anchor
// bookmarks, the 3D room's track, open/close labels, the page's own table of
// contents and the "see it in action" scroll link.
const SKIP_CLASS = ['legacy-bookmark', 'day-track', 'setup-action', 'contents', 'try-link']
const INLINE = new Set(['a', 'abbr', 'b', 'bdi', 'cite', 'code', 'em', 'i', 'kbd', 'mark', 'q', 's',
  'small', 'span', 'strong', 'sub', 'sup', 'time', 'u', 'var'])

const attrs = node => Object.fromEntries((node.attrs || []).map(a => [a.name, a.value]))
const setAttrs = (node, values) => { node.attrs = Object.entries(values).map(([name, value]) => ({ name, value })) }
const textNode = (value, parentNode) => ({ nodeName: '#text', value, parentNode })
const textOf = node => node.nodeName === '#text' ? node.value : (node.childNodes || []).map(textOf).join('')

function hidden(node) {
  const a = attrs(node)
  const classes = (a.class || '').split(/\s+/)
  const style = (a.style || '').toLowerCase().replace(/\s+/g, '')
  return 'hidden' in a || 'inert' in a || a['aria-hidden'] === 'true' || (a.type || '').trim().toLowerCase() === 'hidden' ||
    /(^|;)(display:none|visibility:hidden|visibility:collapse|content-visibility:hidden)(!important)?(;|$)/.test(style) ||
    SKIP_CLASS.some(name => classes.includes(name))
}

function find(node, tag) {
  if (node.tagName === tag) return node
  for (const child of node.childNodes || []) {
    const hit = find(child, tag)
    if (hit) return hit
  }
  return null
}

// Resolves a link against the page. Only web and mail links survive; any
// other scheme (javascript:, data:, vbscript: ...) loses its link and keeps
// its text. Characters that could end or break a Markdown destination are
// percent-encoded.
export function linkTarget(href, pageUrl) {
  if (!href || href.trim().startsWith('#')) return null
  let url
  try { url = new URL(href.trim(), pageUrl) } catch { return null }
  if (!['http:', 'https:', 'mailto:'].includes(url.protocol)) return null
  return url.href.replace(/[()<>\\\s]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase().padStart(2, '0'))
}

// Cleans the tree in place, before any Markdown is written. Inside code
// (`preformatted`) the markup is copied as it is, spacing included.
function clean(node, pageUrl, preformatted = false) {
  const out = []
  for (const child of node.childNodes || []) {
    if (!child.tagName) { if (child.nodeName === '#text') out.push(child); continue }
    if (hidden(child)) continue
    const a = attrs(child)
    // A visible read-only field holds a value to copy, such as an MCP address.
    // Only plain text fields: a password stays masked, other types are controls.
    if (child.tagName === 'input' && 'readonly' in a && a.value &&
        ['', 'text', 'url'].includes((a.type || '').trim().toLowerCase())) {
      out.push({ nodeName: 'code', tagName: 'code', attrs: [], namespaceURI: child.namespaceURI,
        parentNode: node, childNodes: [] })
      out.at(-1).childNodes.push(textNode(a.value, out.at(-1)))
      continue
    }
    if (SKIP.has(child.tagName)) continue
    clean(child, pageUrl, preformatted || ['pre', 'code', 'kbd', 'samp'].includes(child.tagName))
    if (child.tagName === 'a') {
      const target = linkTarget(a.href, pageUrl)
      if (!target) { out.push(...child.childNodes.map(c => Object.assign(c, { parentNode: node }))); continue }
      setAttrs(child, { href: target })
    }
    out.push(child)
  }
  // Two inline elements side by side that CSS shows as separate items (a
  // label and its value, two links) each start with a capital letter. Keep a
  // space there, and only there, so a value split across spans (an address
  // such as "https://" + "mctl.ai") stays whole.
  const startsWord = node => /^\s*\p{Lu}/u.test(textOf(node))
  node.childNodes = preformatted ? out : out.flatMap((child, i) => {
    const next = out[i + 1]
    return INLINE.has(child.tagName) && INLINE.has(next?.tagName) && startsWord(next)
      ? [child, textNode(' ', node)] : [child]
  })
}

function service() {
  const td = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced', bulletListMarker: '-',
    emDelimiter: '*', hr: '---' })
  // turndown leaves `<` alone; escape it so text such as "<hostname>" never
  // reads as an HTML tag.
  // turndown's own escape already handles backslashes.
  const escape = td.escape.bind(td)
  td.escape = text => escape(text).split('<').join('\\<')
  // An app row's summary (its name and what it does) as a heading, keeping
  // whatever Markdown its content converted to, links included.
  td.addRule('summary', {
    filter: 'summary',
    replacement: content => {
      const text = content.replace(/\s+/g, ' ').trim()
      return text ? '\n\n### ' + text + '\n\n' : ''
    },
  })
  td.addRule('term', {
    filter: 'dt',
    replacement: content => content.trim() ? '\n\n**' + content.trim() + '**\n\n' : '',
  })
  // A line break inside a heading would end the ATX heading early.
  td.addRule('headingBreak', {
    filter: node => node.nodeName === 'BR' && /^H[1-6]$/.test(node.parentNode?.nodeName || ''),
    replacement: () => ' ',
  })
  td.addRule('quote', { filter: 'q', replacement: content => '“' + content + '”' })
  return td
}

export function htmlToMarkdown(html, pageUrl = ORIGIN + '/') {
  const document = parse(html)
  const main = find(document, 'main') || find(document, 'body')
  // The container, or anything around it, may be hidden, not only what it holds.
  for (let node = main; node?.tagName; node = node.parentNode) if (hidden(node)) return '\n'
  if (!main) return '\n'
  clean(main, pageUrl)
  // turndown already separates blocks; code samples keep their blank lines.
  const markdown = service().turndown(serialize(main)).trim()
  return markdown + '\n'
}

export function markdownPage(html, path = '') {
  return agentBlock() + '\n' + htmlToMarkdown(html, ORIGIN + '/' + path)
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = process.argv[2] || '.output/public'
  for (const path of PAGES) {
    const html = readFileSync(`${root}/${path}index.html`, 'utf8')
    writeFileSync(`${root}/${path}index.md`, markdownPage(html, path))
    console.log('Wrote ' + path + 'index.md')
  }
}
