<script setup lang="ts">
import { roomStories } from '~/lib/day/stories'

defineProps<{ selected: number }>()
</script>
<template>
  <span class="story-stack service-name">
    <span v-for="(s, i) in roomStories" :key="s.id" :aria-hidden="i !== selected">{{
      'link' in s ? 'Connect ' + s.name : 'Available apps'
    }}</span>
  </span>
</template>
