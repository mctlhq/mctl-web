<script setup lang="ts">
import { contactTopic } from '~/lib/contactTopic'
import { stories } from '~/lib/day/stories'

const selected = useState<string | null>('day-contact-app', () => null)
const route = useRoute()
const contactHref = computed(() => {
  const topic = route.path === '/' ? contactTopic(selected.value) : undefined
  return topic?.href ?? '/contact/'
})
</script>

<template>
  <footer v-if="route.name === 'contact'" class="day-footer contact-footer mx-site" aria-hidden="true" />
  <footer v-else class="day-footer mx-site" :data-theme="route.path === '/' ? 'dark' : undefined">
    <div class="day-wrap">
      <a class="day-logo" href="/" aria-label="MCTL home"><span>M</span>CTL</a>
      <nav class="footer-apps" aria-label="Apps">
        <a v-for="s of stories" :key="s.id" :href="s.link">{{ s.name }}</a>
      </nav>
      <nav aria-label="Footer">
        <a v-if="route.name === 'privacy'" href="/#apps">Connect an app</a>
        <a :href="contactHref">Contact</a>
        <a v-if="route.name !== 'privacy'" href="/privacy/">Privacy</a>
      </nav>
    </div>
  </footer>
</template>
