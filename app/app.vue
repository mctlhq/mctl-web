<script setup lang="ts">
// Without a canonical the prerendered output has none, so Google picks its own
// and reports "Duplicate without user-selected canonical". Pre-rendered paths
// are served with a trailing slash as their canonical form.
const route = useRoute();
const canonical = computed(() => {
  const path = route.path.endsWith('/') ? route.path : `${route.path}/`;
  return `https://mctl.ai${path}`;
});

useHead({
  link: [{ rel: 'canonical', href: canonical }],
  meta: [{ property: 'og:url', content: canonical }],
});
</script>

<template>
  <div id="top" class="app mx-site">
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<style lang="scss">
@use "~/assets/scss/base.scss";
</style>
<style src="~/assets/ecosystem.css"></style>
<style src="~/assets/day.css"></style>
