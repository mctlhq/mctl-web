<script setup lang="ts">
const { t } = useI18n()
const route = useRoute()
</script>

<template>
  <footer class="mctl-site-footer">
    <div class="base-container mctl-site-container mctl-site-footer__inner">
      <small>{{ t('footer.copyright') }}</small>
      <div class="ecosystem-links">
        <a href="/">Home</a>
        <a href="https://docs.mctl.ai/">Documentation</a>
        <a href="https://github.com/mctlhq">GitHub</a>
        <a :id="route.path === '/' ? 'contact' : undefined" href="/contact/" target="_blank" rel="noopener" aria-label="Contact (opens in a new tab)">Contact</a>
        <a href="/privacy/">{{ t('footer.privacy') }}</a>
        <a href="#top">Back to top</a>
      </div>
    </div>
  </footer>
</template>
