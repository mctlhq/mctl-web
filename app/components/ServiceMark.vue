<script setup lang="ts">
import type { StoryId } from '~/lib/day/stories'
defineProps<{ service: StoryId | 'glovo' }>()
</script>
<template>
  <svg
    class="service-mark"
    :class="service"
    width="22"
    height="22"
    viewBox="0 0 24 24"
    stroke="currentColor"
    fill="none"
    stroke-linecap="round"
    stroke-linejoin="round"
    stroke-width="1.75"
    aria-hidden="true"
  >
    <path
      v-if="service === 'telegram'"
      fill="currentColor"
      stroke="none"
      d="M21.8 3.2c-.4-.3-1-.2-1.8.1L2.9 10.1c-1.3.5-1.2 1.3-.2 1.6l4.5 1.4 10.6-6.6c.5-.3.9-.1.5.3l-8.6 7.8-.3 4.5c.5 0 .7-.2 1-.5l2.2-2.2 4.5 3.3c.9.6 1.6.3 1.8-.9l3.2-14.2q.2-1-.3-1.4Z"
    />
    <path v-if="service === 'alice'" d="M2 10v4m5-8v12m5-15v18m5-15v12m5-8v4" stroke-width="2.6" />
    <g v-if="service === 'job-feed'">
      <rect x="2" y="6.8" width="20" height="14.2" rx="2.8" />
      <path d="M8 6.8V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1.8M2 11q10 5 20 0m-10 1.5v3" />
    </g>
    <path v-if="service === 'academy'" d="m1 9 11-5 11 5-11 5ZM5.5 11.3V17q6.5 5 13 0v-5.7M22.6 9v7" />
    <path v-if="service === 'glovo'" d="M5 7h14l1 12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2ZM8 10V6a4 4 0 1 1 8 0v4" />
  </svg>
</template>
