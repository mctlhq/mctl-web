import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const source = import.meta.dirname
const output = join(source, 'dist')
const read = file => readFileSync(join(source, file), 'utf8').trim()
const layout = read('layout.html')
const pages = [
  {
    title: 'MCTL · One platform for AI apps',
    description: 'Connect AI assistants to everyday services. Deploy your own apps from GitHub on the same platform.',
    path: '',
    main: read('home.html'),
  },
  {
    title: 'Privacy Policy · MCTL',
    description: 'Review the proposed MCTL privacy policy for platform accounts, invitations, activity and data retention.',
    path: 'privacy/',
    main: read('privacy.html'),
  },
]

function render(page, theme) {
  const light = theme === 'light'
  const opposite = light ? 'dark' : 'light'
  function link(darkHref, lightHref) {
    const href = light ? lightHref : darkHref
    return `href="${href}" data-dark-href="${darkHref}" data-light-href="${lightHref}"`
  }

  function home(anchor) {
    if (!page.path) return `href="#${anchor}"`
    const suffix = anchor === 'top' ? '' : '#' + anchor
    return link('/' + suffix, '/en-light/' + suffix)
  }

  const fields = {
    ...page,
    theme,
    opposite,
    label: light ? 'Dark' : 'Light',
    toggle: link('/en-light/' + page.path, page.path ? '/privacy/' : '/en/'),
    brand: home('top'),
    apps: home('apps'),
    features: home('features'),
    approach: home('approach'),
    otherPage: page.path ? home('top') : link('/privacy/', '/en-light/privacy/'),
    otherLabel: page.path ? 'Home' : 'Privacy',
  }
  return layout.replace(/{{(\w+)}}/g, (_, key) => {
    if (!Object.hasOwn(fields, key)) throw new Error('Unknown layout field ' + key)
    return fields[key]
  }) + '\n'
}

mkdirSync(output, { recursive: true })
for (const file of ['assets', 'robots.txt']) {
  cpSync(join(source, file), join(output, file), { recursive: true })
}
for (const prefix of ['/', '/en/', '/en-light/']) {
  for (const page of pages) {
    const dir = join(output, prefix, page.path)
    mkdirSync(dir, { recursive: true })
    const theme = prefix === '/en-light/' ? 'light' : 'dark'
    writeFileSync(join(dir, 'index.html'), render(page, theme))
  }
}
