<script setup lang="ts">
const route = useRoute()
</script>

<template>
  <header class="mx-head mx-site" :data-theme="route.path === '/' ? 'dark' : undefined">
    <div class="mx-bar">
      <a class="mx-logo" href="/" aria-label="MCTL home"><span>M</span>CTL</a>
      <a class="connect-link apps-link" href="/#apps">All apps <DayArrow direction="forward" /></a>
      <a class="connect-link room-link" href="/#day"><DayArrow direction="back" /> Room</a>
    </div>
  </header>
</template>
