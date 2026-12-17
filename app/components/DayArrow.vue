<script setup lang="ts">
defineProps<{ direction: 'forward' | 'back' | 'external' | 'down' }>()
</script>

<template>
  <svg
    class="day-arrow"
    :class="direction"
    width="1em"
    height="1em"
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    aria-hidden="true"
  >
    <path d="M2 10h15m-7-7 7 7-7 7" />
  </svg>
</template>

<style scoped>
.day-arrow {
  display: inline-block;
  vertical-align: -0.14em;
  flex: none;
}
.external { transform: rotate(-45deg) }
.back { transform: rotate(180deg) }
.down { transform: rotate(90deg) }
</style>
