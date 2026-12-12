<script setup lang="ts">
const { t } = useI18n()
const route = useRoute()
</script>

<template>
  <footer class="mctl-site-footer">
    <div class="base-container mctl-site-container mctl-site-footer__inner">
      <small>{{ t('footer.copyright') }}</small>
      <div class="ecosystem-links">
        <a href="/">{{ t('footer.home') }}</a>
        <a href="https://docs.mctl.ai/">{{ t('footer.docs') }}</a>
        <a href="https://github.com/mctlhq">{{ t('footer.github') }}</a>
        <a
          :id="route.path === '/' ? 'contact' : undefined"
          href="/contact/"
          target="_blank"
          rel="noopener"
          :aria-label="t('footer.contact_tab')"
          >{{ t('footer.contact') }}</a
        >
        <a href="/privacy/">{{ t('footer.privacy') }}</a>
        <a href="#top">{{ t('footer.top') }}</a>
      </div>
    </div>
  </footer>
</template>
