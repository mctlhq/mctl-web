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
  &__intro {
    margin-bottom: 48px;
  }
}
</style>
