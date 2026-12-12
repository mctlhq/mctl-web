<script setup lang="ts">
const { t } = useI18n()
useSeoMeta({
  title: () => t('contact.meta_title'),
  ogTitle: () => t('contact.meta_title'),
  twitterTitle: () => t('contact.meta_title'),
  description: () => t('contact.meta_description'),
  ogDescription: () => t('contact.meta_description'),
  twitterDescription: () => t('contact.meta_description'),
})
</script>

<template>
  <ContactSection />
</template>
