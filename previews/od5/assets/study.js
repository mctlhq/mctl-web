'use strict'
const root = document.documentElement
const header = document.querySelector('header')
const nav = header.querySelector('nav')
const burger = header.querySelector('button')
const theme = header.querySelector('.theme')
const links = [...nav.querySelectorAll('a')]
const contents = document.querySelector('.contents')
const localLinks = [...(contents || nav).querySelectorAll('a[href^="#"]')]
const sections = localLinks.map((link) => {
  const target = document.querySelector(link.hash)
  return [link, target, target.querySelector('h2') || target]
})
const wide = matchMedia('(min-width:981px)')
if (contents) {
  contents.open = wide.matches
  contents.addEventListener('click', (e) => {
    const link = e.target.closest('a')
    if (link && !wide.matches && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
      contents.open = false
      document.querySelector(link.hash).focus({ preventScroll: true })
    }
  })
}
const background = document.querySelectorAll('.skip, .mctl-site-brand, .theme, main, footer')
const opened = () => header.hasAttribute('data-nav-open')

function setMenu(open, restore = false) {
  header.toggleAttribute('data-nav-open', open)
  root.classList.toggle('nav-open', open)
  burger.setAttribute('aria-expanded', String(open))
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Menu')
  for (const item of background) item.inert = open
  if (open) links[0].focus({ preventScroll: true })
  else if (restore) burger.focus({ preventScroll: true })
}
burger.onclick = () => setMenu(!opened(), true)
document.addEventListener('keydown', (e) => {
  if (!opened()) return
  if (e.key === 'Escape') {
    e.preventDefault()
    setMenu(false, true)
  }
  if (e.key === 'Tab') {
    const loop = [burger, ...links]
    const index = loop.indexOf(document.activeElement)
    e.preventDefault()
    loop[(index + (e.shiftKey ? -1 : 1) + loop.length) % loop.length].focus()
  }
})
document.addEventListener('click', (e) => {
  if (opened() && !nav.contains(e.target) && !burger.contains(e.target)) setMenu(false, true)
})
nav.addEventListener('click', (e) => {
  const link = e.target.closest('a')
  if (!link || !opened()) return
  setMenu(false)
  if (link.getAttribute('href').startsWith('#'))
    document.querySelector(link.hash).focus({ preventScroll: true })
})
wide.addEventListener('change', (e) => {
  if (e.matches) setMenu(false)
  if (contents) contents.open = e.matches
})
window.addEventListener('hashchange', () => {
  if (opened()) setMenu(false)
})

function updateSection() {
  const atEnd = Math.ceil(scrollY + innerHeight) >= root.scrollHeight - 1
  const sticky = header.offsetHeight
  const mark = contents ? sticky + 45 : sticky + (innerHeight - sticky) / 3
  let active = contents ? localLinks[0] : null
  for (const [link, section, heading] of sections) {
    const top = section.getBoundingClientRect().top
    if (atEnd || heading.getBoundingClientRect().top <= mark || top <= sticky + 24) active = link
    // Several final anchors can share the same maximum scroll position.
    if (atEnd && link.hash === location.hash && top >= sticky - 1 && top < innerHeight) break
  }
  for (const [link] of sections) {
    if (link === active) {
      if (!link.hasAttribute('aria-current')) link.setAttribute('aria-current', 'location')
    } else link.removeAttribute('aria-current')
  }
}
window.addEventListener('scroll', updateSection, { passive: true })
window.addEventListener('resize', updateSection)
window.addEventListener('load', updateSection)
window.addEventListener('hashchange', updateSection)
document.addEventListener('toggle', updateSection, true)
updateSection()

function updateThemeLink() {
  theme.href = theme.dataset[root.dataset.theme + 'Href'] + location.search + location.hash
}
window.addEventListener('hashchange', updateThemeLink)
updateThemeLink()

function syncTheme() {
  const light = location.pathname.startsWith('/en-light/')
  root.dataset.theme = light ? 'light' : 'dark'
  for (const a of document.querySelectorAll('[data-light-href]')) {
    a.href = light ? a.dataset.lightHref : a.dataset.darkHref
  }
  updateThemeLink()
  theme.querySelector('span').textContent = light ? 'Dark' : 'Light'
  theme.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme')
}
window.addEventListener('popstate', syncTheme)
theme.onclick = (e) => {
  if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return
  e.preventDefault()
  history.replaceState(history.state, '', theme.pathname + location.search + location.hash)
  syncTheme()
}
