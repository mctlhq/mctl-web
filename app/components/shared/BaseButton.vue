<script setup lang="ts">
interface BaseButtonProps {
  variant?: 'primary' | 'secondary'
  size?: 'sm' | 'md' | 'lg'
  block?: boolean
}

const { variant = 'primary', size = 'md', block = false } = defineProps<BaseButtonProps>()
</script>

<template>
  <button
    class="base-button mx-button"
    :class="{ 'mx-button--quiet': variant === 'secondary', 'mx-button--small': size === 'sm', 'base-button--block': block }"
  >
    <slot />
  </button>
</template>

<style scoped>
/* The look is the shared button (ecosystem.css from ui.mctl.ai). */
.base-button--block {
  width: 100%;
}
</style>
