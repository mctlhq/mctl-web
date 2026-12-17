<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <BaseSection
    id="contact"
    class="contact-section"
    band
  >
    <h1 class="mctl-site-section__title">{{ t('contact.title') }}</h1>
    <p class="contact-section__intro mctl-site-section__lede">{{ t('contact.intro') }}</p>
    <ContactForm class="contact-section__form mctl-site-section__narrow" />
  </BaseSection>
</template>

<style lang="scss" scoped>
.contact-section {
  --accent: var(--ink);
  --color-accent: var(--accent);
  --control-focus-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 20%, transparent);

  &__intro {
    margin-bottom: 48px;
  }
}
</style>
