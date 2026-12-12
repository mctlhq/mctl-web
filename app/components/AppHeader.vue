<script setup lang="ts">
import { onClickOutside, onKeyStroke, useEventListener, useMediaQuery, useStorage } from '@vueuse/core'

const { t } = useI18n()
const route = useRoute()
const nav = useTemplateRef<HTMLElement>('nav')
const burger = useTemplateRef<HTMLButtonElement>('burger')
const menuOpen = ref(false)
const theme = useStorage('mctl-theme', 'dark', undefined, { initOnMounted: true })
const light = computed(() => theme.value === 'light')
const sections = ['Apps', 'Platform', 'Approach']
const ids = ['apps', 'features', 'approach']
const active = ref('')
const wide = useMediaQuery('(min-width: 981px)')
useHead(() => ({
  htmlAttrs: { 'data-theme': light.value ? 'light' : 'dark', class: menuOpen.value ? 'nav-open' : '' },
}))

function updateSection() {
  active.value = route.path.startsWith('/approach') ? 'approach' : ''
  const marker = 80 + (window.innerHeight - 80) / 3
  for (const id of [...ids, 'request-access']) {
    const section = document.getElementById(id)
    if (section && section.getBoundingClientRect().top <= marker) active.value = id
  }
}
onMounted(updateSection)
useEventListener('scroll', updateSection, { passive: true })
useEventListener('resize', updateSection)
useEventListener('load', updateSection)
watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
    nextTick(updateSection)
  },
)
watch(wide, () => {
  menuOpen.value = false
})

function closeMenu() {
  if (!menuOpen.value) return
  menuOpen.value = false
  burger.value?.focus({ preventScroll: true })
}
onClickOutside(nav, closeMenu, { ignore: [burger] })
onKeyStroke('Escape', closeMenu)
onKeyStroke('Tab', (event) => {
  if (!menuOpen.value || !nav.value || !burger.value) return
  const items = [burger.value, ...nav.value.querySelectorAll('a')]
  const index = items.indexOf(document.activeElement as HTMLAnchorElement)
  event.preventDefault()
  items[(index + (event.shiftKey ? -1 : 1) + items.length) % items.length]?.focus()
})
function followLink(event: MouseEvent) {
  if (!menuOpen.value || !(event.target instanceof HTMLAnchorElement)) return
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
    closeMenu()
    return
  }
  menuOpen.value = false
  if (event.target.getAttribute('href')?.startsWith('#')) {
    document.getElementById(event.target.hash.slice(1))?.focus({ preventScroll: true })
  }
}
async function toggleMenu() {
  if (menuOpen.value) return closeMenu()
  menuOpen.value = true
  await nextTick()
  nav.value?.querySelector('a')?.focus({ preventScroll: true })
}
</script>

<template>
  <header class="mctl-site-header mctl-site-header--drawer-wide" :data-nav-open="menuOpen ? '' : null">
    <BaseContainer class="mctl-site-header__inner">
      <a class="mctl-site-brand" :href="route.path === '/' ? '#top' : '/'" aria-label="MCTL home">
        <span class="mctl-site-brand__accent">M</span>CTL
      </a>
      <button
        class="theme"
        type="button"
        :aria-label="light ? 'Switch to dark theme' : 'Switch to light theme'"
        @click="theme = light ? 'dark' : 'light'"
      >
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="1.75"
          aria-hidden="true"
        >
          <g class="sun">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
          </g>
          <path class="moon" d="M20.6 14.5A9 9 0 0 1 9.5 3.4a9 9 0 1 0 11.1 11.1Z" />
        </svg>
        <span>{{ light ? 'Dark' : 'Light' }}</span>
      </button>
      <button
        ref="burger"
        class="mctl-site-burger"
        type="button"
        :aria-label="menuOpen ? 'Close menu' : 'Menu'"
        aria-controls="main-nav"
        :aria-expanded="menuOpen"
        @click="toggleMenu"
      />
      <nav id="main-nav" ref="nav" class="mctl-site-nav" aria-label="Main" @click="followLink">
        <a
          v-for="(id, i) in ids"
          :key="id"
          :href="(route.path === '/' ? '#' : '/#') + id"
          :aria-current="active === id ? 'location' : undefined"
          >{{ sections[i] }}</a
        >
        <a href="https://docs.mctl.ai/">{{ t('nav.docs') }}</a>
        <a href="https://app.mctl.ai/">{{ t('nav.portal') }}</a>
      </nav>
    </BaseContainer>
  </header>
</template>
