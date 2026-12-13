<script setup lang="ts">
import { onClickOutside, onKeyStroke, useEventListener, useMediaQuery } from '@vueuse/core'
const route = useRoute()
const nav = useTemplateRef<HTMLElement>('nav')
const burger = useTemplateRef<HTMLButtonElement>('burger')
const appMenu = useTemplateRef<HTMLElement>('appMenu')
const trigger = useTemplateRef<HTMLButtonElement>('trigger')
const menuOpen = ref(false)
const appsOpen = ref(false)
const theme = ref('light')
const wide = useMediaQuery('(min-width: 961px)')
function applyTheme(value: string) {
  theme.value = value
  document.documentElement.dataset.theme = value
}
function choose(value: string) {
  applyTheme(value)
  try {
    localStorage.setItem('mctl-theme', value)
  } catch {
    /* This tab can still switch themes. */
  }
}
onMounted(() => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'))
useEventListener('storage', (e) => {
  if (e.key === 'mctl-theme' && (e.newValue === 'dark' || e.newValue === 'light')) applyTheme(e.newValue)
})
function close() {
  menuOpen.value = false
  appsOpen.value = false
}
function toggleMenu() {
  if (menuOpen.value) return close()
  menuOpen.value = true
  nextTick(() => trigger.value?.focus({ preventScroll: true }))
}
onClickOutside(nav, close, { ignore: [burger] })
onClickOutside(appMenu, () => {
  appsOpen.value = false
})
watch(wide, close)
watch(() => route.fullPath, close)
onKeyStroke('Escape', () => {
  if (appsOpen.value) {
    appsOpen.value = false
    trigger.value?.focus()
  } else if (menuOpen.value) {
    close()
    burger.value?.focus()
  }
})
useEventListener('focusin', (e) => {
  if (!(e.target instanceof Node)) return
  if (!appMenu.value?.contains(e.target)) appsOpen.value = false
  if (e.target !== burger.value && !nav.value?.contains(e.target)) close()
})
</script>
<template>
  <header class="site-head">
    <div class="wrap bar">
      <a href="/" class="brand" aria-label="MCTL home"><span>M</span>CTL</a>
      <button
        ref="burger"
        type="button"
        class="burger"
        :aria-label="menuOpen ? 'Close menu' : 'Menu'"
        :aria-expanded="menuOpen"
        aria-controls="nav"
        @click="toggleMenu"
      >
        <svg
          width="23"
          height="23"
          class="ico i-menu"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linejoin="round"
          stroke-linecap="round"
        >
          <path d="M3 7h18M3 12h18M3 17h18" /></svg
        ><svg
          width="22"
          height="22"
          class="ico i-close"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linejoin="round"
          stroke-linecap="round"
        >
          <path d="M5 5l14 14M5 19 19 5" />
        </svg>
      </button>
      <nav id="nav" ref="nav" aria-label="Main">
        <div ref="appMenu" class="directory">
          <button
            id="apps-button"
            ref="trigger"
            type="button"
            :aria-expanded="appsOpen"
            aria-controls="picker"
            @click="appsOpen = !appsOpen"
          >
            Apps
            <svg
              width="16"
              height="16"
              class="ico i-down"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linejoin="round"
              stroke-linecap="round"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          <div id="picker" :hidden="!appsOpen">
            <a href="https://tg.mctl.ai/"
              ><span class="glyph tg"
                ><svg
                  width="19"
                  height="19"
                  class="ico i-tg"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linejoin="round"
                  stroke-linecap="round"
                >
                  <path
                    d="M21.8 3.2c-.4-.3-1-.2-1.8.1L2.9 10.1c-1.3.5-1.2 1.3-.2 1.6l4.5 1.4 10.6-6.6c.5-.3.9-.1.5.3l-8.6 7.8-.3 4.5c.5 0 .7-.2 1-.5l2.2-2.2 4.5 3.3c.9.6 1.6.3 1.8-.9l3.2-14.2q.2-1-.3-1.4Z"
                    stroke="none"
                    fill="currentColor"
                  /></svg></span
              >Telegram</a
            >
            <a href="https://alice.mctl.ai/en/"
              ><span class="glyph alice"
                ><svg
                  width="19"
                  height="19"
                  class="ico i-alice"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linejoin="round"
                  stroke-linecap="round"
                >
                  <path d="M2 10v4m5-8v12m5-15v18m5-15v12m5-8v4" stroke-width="2.6" /></svg></span
              >Alice</a
            >
            <a href="https://gm.mctl.ai/"
              ><span class="glyph gm"
                ><svg
                  width="19"
                  height="19"
                  class="ico i-gm"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linejoin="round"
                  stroke-linecap="round"
                >
                  <rect x="2" y="6.8" width="20" height="14.2" rx="2.8" />
                  <path d="M8 6.8V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1.8M2 11q10 5 20 0m-10 1.5v3" /></svg></span
              >Job Feed</a
            >
            <a href="https://academy.mctl.ai/"
              ><span class="glyph academy"
                ><svg
                  width="19"
                  height="19"
                  class="ico i-academy"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linejoin="round"
                  stroke-linecap="round"
                >
                  <path d="m1 9 11-5 11 5-11 5ZM5.5 11.3V17q6.5 5 13 0v-5.7M22.6 9v7" /></svg></span
              >Academy</a
            >
          </div>
        </div>
        <a href="/platform/" :aria-current="route.path.startsWith('/platform') ? 'page' : undefined"
          >Platform</a
        >
        <a href="/approach/" :aria-current="route.path.startsWith('/approach') ? 'page' : undefined"
          >Approach</a
        >
        <a href="https://docs.mctl.ai/">Docs</a>
      </nav>
      <div class="actions">
        <div class="segmented theme" role="group" aria-label="Theme">
          <button
            type="button"
            data-theme="light"
            aria-label="Light theme"
            :aria-pressed="theme === 'light'"
            @click="choose('light')"
          >
            <svg
              width="18"
              height="18"
              class="ico i-sun"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linejoin="round"
              stroke-linecap="round"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
            </svg>
          </button>
          <button
            type="button"
            data-theme="dark"
            aria-label="Dark theme"
            :aria-pressed="theme === 'dark'"
            @click="choose('dark')"
          >
            <svg
              width="17"
              height="17"
              class="ico i-moon"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linejoin="round"
              stroke-linecap="round"
            >
              <path d="M21.1 14A9.3 9.3 0 0 1 10 2.9 9.3 9.3 0 1 0 21.1 14Z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </header>
</template>
