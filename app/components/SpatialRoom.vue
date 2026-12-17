<script setup lang="ts">
import {
  useDocumentVisibility,
  useIntersectionObserver,
  useMediaQuery,
  useResizeObserver,
} from '@vueuse/core'
import { roomStories } from '~/lib/day/stories'
import type { studio } from '~/lib/spatial/studio'

const props = defineProps<{
  selected: number
  paused: boolean
  still: boolean
  scrub?: number
}>()
const emit = defineEmits<{ choose: [index: number]; orbit: [active: boolean] }>()
const canvas = useTemplateRef<HTMLCanvasElement>('viewport')
const markers = useTemplateRef<HTMLButtonElement[]>('pins')
const compact = useMediaQuery('(max-width: 600px), (max-aspect-ratio: 9/10)')
const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
const visibility = useDocumentVisibility()
const visible = ref(false)
const ready = ref(false)
const pinsReady = ref(false)
const failed = ref(false)
let world: ReturnType<typeof studio> | undefined
let drag: { x: number; y: number; id: number; moved: boolean } | undefined
let raf = 0,
  last = 0,
  settle = 0,
  dx = 0,
  dy = 0
let alive = true

function frame(now: number) {
  raf = 0
  if (!world || !visible.value || visibility.value !== 'visible' || props.paused) return
  const dt = Math.max(0, Math.min(0.25, (now - last) / 1000))
  if (dt < (settle > 0 || drag ? 0.014 : 0.032) && !reduced.value) {
    raf = requestAnimationFrame(frame)
    return
  }
  last = now
  settle -= dt
  const points = world.draw(
    dt,
    { ...props, paused: props.paused, compact: compact.value, reduced: reduced.value },
    dx,
    dy,
    !!drag,
  )
  pinsReady.value = !!points
  for (const [i, p] of (points ?? []).entries()) {
    const button = markers.value?.[i]
    if (button)
      button.style.transform =
        'translate3d(' +
        (p.x + 1) * 0.5 * canvas.value!.clientWidth +
        'px,' +
        (1 - p.y) * 0.5 * canvas.value!.clientHeight +
        'px,0)'
  }
  ready.value = true
  if (!reduced.value && (!props.still || settle > 0 || drag)) raf = requestAnimationFrame(frame)
}
function paint() {
  settle = 2.5
  if (!world || raf) return
  last = performance.now() - 16
  raf = requestAnimationFrame(frame)
}
function stop() {
  cancelAnimationFrame(raf)
  raf = 0
}
function resize() {
  world?.resize()
  paint()
}
function lost() {
  stop()
  world?.dispose()
  world = undefined
  ready.value = false
  failed.value = true
}
async function mount() {
  if (world || !canvas.value) return
  try {
    // Keep the static room and skip Three.js on devices without WebGL 2.
    if (!canvas.value.getContext('webgl2', {
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })) {
      failed.value = true
      return
    }
    const { studio } = await import('~/lib/spatial/studio')
    if (!alive || !canvas.value) return
    world = studio(canvas.value)
    failed.value = false
    paint()
  } catch (error) {
    console.warn('3D view unavailable', error)
    lost()
  }
}
function pick(e: PointerEvent) {
  const box = canvas.value!.getBoundingClientRect()
  return world?.pick((e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height) ?? -1
}
function start(e: PointerEvent) {
  if (!e.isPrimary || e.button !== 0 || !world) return
  canvas.value!.setPointerCapture(e.pointerId)
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false }
  emit('orbit', true)
}
function move(e: PointerEvent) {
  if (drag && drag.id === e.pointerId) {
    const x = e.clientX - drag.x,
      y = e.clientY - drag.y
    if (!drag.moved && Math.hypot(x, y) < 5) return
    drag.moved = true
    dx = -Math.tanh(x / Math.min(270, canvas.value!.clientWidth * 0.28)) * 0.58
    dy = Math.tanh(y / 170) * 0.34
    paint()
  } else if (e.pointerType === 'mouse') canvas.value!.style.cursor = pick(e) === -1 ? 'grab' : 'pointer'
}
function end(e: PointerEvent) {
  if (!drag || e.pointerId !== drag.id) return
  if (!drag.moved && e.type === 'pointerup') {
    const i = pick(e)
    if (i >= 0) emit('choose', i)
    else if (props.selected >= 0) emit('choose', -1)
  }
  drag = undefined
  dx = dy = 0
  emit('orbit', false)
  paint()
}
useIntersectionObserver(canvas, ([entry]) => {
  visible.value = !!entry?.isIntersecting
})
useResizeObserver(canvas, resize)
watch([visibility, visible, () => props.paused], () => {
  stop()
  paint()
})
watch([() => props.selected, () => props.scrub, () => props.still, reduced, compact], paint)
onMounted(mount)
onBeforeUnmount(() => {
  alive = false
  stop()
  world?.dispose()
})
</script>
<template>
  <div class="room" :class="{ ready, failed, closeup: selected >= 0 }">
    <img src="/img/studio.webp" alt="" fetchpriority="high" >
    <canvas
      ref="viewport"
      aria-hidden="true"
      @pointerdown="start"
      @pointermove="move"
      @pointerup="end"
      @lostpointercapture="end"
      @webglcontextlost.prevent="lost"
      @webglcontextrestored="mount"
    />
    <div class="anchors" :inert="selected >= 0 || !ready || !pinsReady">
      <button
        v-for="(s, i) in roomStories"
        :key="s.id"
        ref="pins"
        type="button"
        class="room-hotspot"
        :data-service="s.id"
        :aria-label="'Explore ' + s.name + ('status' in s ? ', ' + s.status : '')"
        @click="emit('choose', i)"
      >
        <span class="marker"
          ><ServiceMark :service="s.id" /><span>{{ s.name }}</span></span
        >
      </button>
    </div>
  </div>
</template>
<style scoped>
.room {
  position: absolute;
  container-type: size;
  inset: 0 0 clamp(126px, 17.6vh, 205px);
  overflow: hidden;
  mask-image: linear-gradient(180deg, black 91%, transparent);
}
.room img,
.room canvas,
.anchors {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.room img {
  width: min(57.9cqw, 114cqh);
  height: auto;
  top: 53.5%;
  left: 69%;
  transform: translate(-50%, -57.5%);
  max-width: none;
}
.ready img {
  visibility: hidden;
}
.failed canvas {
  pointer-events: none;
}
.room canvas {
  cursor: grab;
  touch-action: pan-y;
  opacity: 0;
}
.room canvas:active {
  cursor: grabbing !important;
}
.ready canvas {
  opacity: 1;
}
.room::after {
  content: '';
  inset: 0;
  position: absolute;
  pointer-events: none;
  background:
    linear-gradient(90deg, #060810 9%, #060810fb 27%, #060810ed 38%, #0608108a 48%, transparent 61%),
    linear-gradient(180deg, #060810ab, transparent 17%, transparent 82%, #0608109c);
  opacity: 0;
}
.room.closeup::after {
  opacity: 1;
}
.anchors {
  opacity: 0;
  pointer-events: none;
}
.ready .anchors:not([inert]) {
  opacity: 1;
}
.room-hotspot {
  position: absolute;
  left: 0;
  top: 0;
  width: 44px;
  height: 44px;
  margin-left: -22px;
  margin-top: calc(-1 * clamp(41px, 6vh, 75px) - 44px);
  color: white;
}
.marker {
  display: flex;
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  border: 1px solid #ffffff54;
  background: #101421ed;
  border-radius: 40px;
  padding: 0 12px;
  min-height: 37px;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
  font-size: 0.82rem;
  font-weight: 500;
  box-shadow: 0 5px 16px #0004;
}
.marker svg {
  width: 17px;
  height: 17px;
}
.anchors:not([inert]) .room-hotspot,
.anchors:not([inert]) .marker {
  pointer-events: auto;
}
.marker::before,
.marker::after {
  content: '';
  position: absolute;
  top: 100%;
  left: 50%;
  height: clamp(41px, 6vh, 75px);
  width: 1px;
  background: linear-gradient(#ffffffa1, #fffffff0);
}
.marker::after {
  top: calc(100% + clamp(41px, 6vh, 75px));
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: white;
  transform: translate(-2px, -3px);
  box-shadow: 0 0 0 4px #fff2;
}
.room-hotspot:focus-visible .marker,
.marker:hover {
  background: #fff;
  color: #080e17;
  border-color: white;
}
@media (prefers-reduced-motion: no-preference) {
  .room::after {
    transition: opacity 0.62s;
  }
  .anchors {
    transition: opacity 0.15s;
  }
  .ready .anchors:not([inert]) {
    transition: opacity 0.28s;
  }
  .marker {
    transition:
      background 0.2s,
      color 0.2s;
  }
}
@media (max-width: 600px), (max-aspect-ratio: 9/10) {
  .room {
    position: relative;
    inset: auto;
    grid-area: 4 / 1 / 5 / -1;
    align-self: stretch;
    mask-image: linear-gradient(black 93%, transparent);
  }
  .room img {
    width: min(100cqw, 115cqh);
    top: 50%;
    transform: translate(-50%, -50%);
    left: 50%;
  }
  .room.closeup::after {
    background: linear-gradient(#060810b0, transparent 25%, transparent 81%, #060810d6);
  }
}
@media (max-width: 1140px), (max-aspect-ratio: 9/10), (max-height: 620px) {
  .room-hotspot {
    margin-top: -76px;
  }
  .marker {
    height: 36px;
    min-height: 36px;
    width: 36px;
    padding: 0;
    justify-content: center;
  }
  .marker span {
    display: none;
  }
  .marker::before {
    height: 32px;
  }
  .marker::after {
    top: calc(100% + 32px);
  }
}
</style>
