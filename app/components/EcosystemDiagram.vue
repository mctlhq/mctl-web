<script setup lang="ts">
import { useDocumentVisibility, useIntersectionObserver, useMediaQuery, useResizeObserver } from '@vueuse/core'
import { homeApps, type AppId } from '~/lib/homeApps'
import { drawWorld, type Highlights } from '~/lib/world/render'

const props = defineProps<{ highlighted?: AppId }>()
const surface = useTemplateRef<HTMLCanvasElement>('surface')
const dark = useMediaQuery('(prefers-color-scheme: dark)')
const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
const visibility = useDocumentVisibility()
const inView = ref(false)
const ready = ref(false)
const playing = ref<boolean>()
const paused = computed(() => !(playing.value ?? !reduced.value))
const selected = ref<AppId>()
const dragging = ref(false)
let ctx: CanvasRenderingContext2D | null = null
let time = 0
let rotation = 0
let tilt = 0
const highlights: Highlights = { tg: 0, alice: 0, gm: 0, academy: 0 }
const active = computed(() => selected.value ?? props.highlighted)
const running = computed(
  () => ready.value && !paused.value && inView.value && visibility.value === 'visible' && !dragging.value,
)

function draw(blend = 1) {
  if (!ctx) return
  for (const { id } of homeApps) {
    const target = active.value === id ? 1 : 0
    highlights[id] += (target - highlights[id]) * blend
  }
  drawWorld(ctx, time, rotation, tilt, dark.value, highlights)
}

function resize() {
  const canvas = surface.value
  if (!canvas || !ctx || !canvas.clientWidth) return
  const density = Math.min(2, window.devicePixelRatio)
  canvas.width = Math.round(canvas.clientWidth * density)
  canvas.height = Math.round(canvas.clientHeight * density)
  draw()
  ready.value = true
}

useResizeObserver(surface, resize)
useIntersectionObserver(surface, ([entry]) => {
  inView.value = !!entry?.isIntersecting
})
function loseContext() {
  ctx = null
  ready.value = false
}
function initialize() {
  if (typeof Path2D === 'undefined') return
  ctx = surface.value?.getContext('2d') ?? null
  resize()
}
onMounted(initialize)
watch(reduced, () => {
  playing.value = undefined
})
watch([dark, active], () => {
  if (!running.value) draw()
})
watchEffect((cleanup) => {
  if (!running.value) return
  let frame: number
  let previous = performance.now()
  function tick(now: number) {
    const elapsed = now - previous
    if (elapsed >= 32) {
      time += Math.min(elapsed, 100) / 1000
      previous = now
      draw(1 - Math.exp(-elapsed / 85))
    }
    frame = requestAnimationFrame(tick)
  }
  frame = requestAnimationFrame(tick)
  cleanup(() => cancelAnimationFrame(frame))
})

function rotate(dx: number, dy: number) {
  rotation += dx
  tilt = Math.max(-1.5, Math.min(0.9, tilt + dy))
  draw()
}

let lastX = 0
let lastY = 0
function start(event: PointerEvent) {
  if (!event.isPrimary || event.button !== 0 || !ready.value) return
  surface.value?.setPointerCapture(event.pointerId)
  lastX = event.clientX
  lastY = event.clientY
  dragging.value = true
}
function drag(event: PointerEvent) {
  const canvas = surface.value
  if (!dragging.value || !canvas?.hasPointerCapture(event.pointerId)) return
  const scale = 6 / canvas.clientWidth
  rotate((event.clientX - lastX) * scale, (event.clientY - lastY) * scale)
  lastX = event.clientX
  lastY = event.clientY
}
</script>
<template>
  <div class="world" role="group" aria-label="MCTL apps">
    <picture v-if="!ready">
      <source media="(prefers-color-scheme: dark)" srcset="~/assets/world-dark.webp" >
      <img src="~/assets/world-light.webp" width="700" height="430" alt="" >
    </picture>
    <canvas
      ref="surface"
      aria-hidden="true"
      :class="{ ready, dragging }"
      @contextlost="loseContext"
      @contextrestored="initialize"
      @pointerdown="start"
      @pointermove="drag"
      @lostpointercapture="dragging = false"
    />
    <a
      v-for="app in homeApps"
      :key="app.id"
      :href="app.href"
      class="world-link"
      :class="[app.id, { highlighted: highlighted === app.id }]"
      @mouseenter="selected = app.id"
      @mouseleave="selected = undefined"
      @focus="selected = app.id"
      @blur="selected = undefined"
    >
      {{ app.name }}
    </a>
    <span v-if="ready" id="world-help" class="sr">Drag the globe or use the arrow keys to rotate it.</span>
    <button
      v-if="ready"
      aria-describedby="world-help"
      class="motion"
      type="button"
      :aria-label="paused ? 'Play animation' : 'Pause animation'"
      @keydown.left.prevent="rotate(-0.25, 0)"
      @keydown.right.prevent="rotate(0.25, 0)"
      @keydown.up.prevent="rotate(0, -0.15)"
      @keydown.down.prevent="rotate(0, 0.15)"
      @click="playing = paused"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path v-if="paused" d="M4 2 14 8 4 14Z" />
        <path v-else d="M4 3h3v10H4zM9 3h3v10H9z" />
      </svg>
    </button>
  </div>
</template>

<style scoped>
.world {
  position: relative;
  aspect-ratio: 700 / 430;
  user-select: none;
}
.world::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle, var(--edge) 1px, transparent 1.2px) center / 18px 18px;
  mask-image: radial-gradient(ellipse, black 22%, transparent 74%);
  opacity: 0.7;
}
picture img,
canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
canvas.ready {
  cursor: grab;
  touch-action: pan-y pinch-zoom;
}
canvas.dragging {
  cursor: grabbing;
}
.world-link {
  position: absolute;
  left: 14.2857%;
  top: 8%;
  width: 26%;
  height: 35%;
  transform: translateX(-50%);
  display: flex;
  justify-content: center;
  align-items: end;
  font-size: clamp(0.825rem, 1.25vw, 1rem);
  line-height: 1.2;
  font-weight: 600;
  border-radius: 16px;
}
.world-link.alice,
.world-link.academy {
  left: 85.7143%;
}
.world-link.gm,
.world-link.academy {
  top: 56%;
}
.world-link:is(:hover, :focus-visible, .highlighted) {
  color: var(--hue);
  text-decoration: underline;
  text-underline-offset: 0.25em;
}
.motion {
  width: 44px;
  height: 44px;
  position: absolute;
  left: calc(50% - 22px);
  bottom: min(0px, 6% - 22px);
  display: grid;
  place-items: center;
  color: var(--muted);
  border-radius: 50%;
}
.motion::before {
  content: '';
  position: absolute;
  inset: 6px;
  border: 1px solid var(--edge);
  border-radius: inherit;
}
.motion:hover {
  color: var(--accent);
}
@media (max-width: 870px) {
  .world-link {
    height: 37%;
  }
}
@media (max-width: 760px) {
  .world {
    width: min(110%, 33rem);
    justify-self: center;
    margin: 1.25rem 0;
  }
}
</style>
