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
  discovered: boolean
  scrub?: number
}>()
const emit = defineEmits<{
  choose: [index: number, keyboard?: boolean]
  orbit: [active: boolean]
  inspect: [active: boolean]
}>()
const canvas = useTemplateRef<HTMLCanvasElement>('viewport')
const markers = useTemplateRef<HTMLButtonElement[]>('pins')
const compact = useMediaQuery('(max-width: 600px), (max-aspect-ratio: 9/10)')
const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
const visibility = useDocumentVisibility()
const visible = ref(false)
const ready = ref(false)
const pinsReady = ref(false)
const failed = ref(false)
const overview = computed(() => props.selected < 0 && (failed.value || pinsReady.value))
const hovered = ref(-1)
const focused = ref(-1)
const inspected = computed(() => focused.value >= 0 ? focused.value : hovered.value)
const introduced = ref(false)

// Start the sequence only after projection. Keep the class through subsequent
// camera flights so returning to the overview never restarts the animation.
watchEffect(() => {
  if (overview.value && visible.value && visibility.value === 'visible' && !props.paused)
    introduced.value = true
})
watch(() => inspected.value >= 0, (active) => emit('inspect', active))
watch(() => props.selected, () => {
  hovered.value = focused.value = -1
})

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
let mountGeneration = 0
function lost() {
  mountGeneration++
  stop()
  world?.dispose()
  world = undefined
  if (drag) {
    drag = undefined
    dx = dy = 0
    emit('orbit', false)
  }
  for (const button of markers.value ?? []) button.style.removeProperty('transform')
  pinsReady.value = false
  ready.value = false
  failed.value = true
}
async function mount() {
  if (world || !canvas.value) return
  const generation = ++mountGeneration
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
    if (!alive || !canvas.value || generation !== mountGeneration) return
    world = studio(canvas.value)
    failed.value = false
    paint()
  } catch (error) {
    if (!alive || generation !== mountGeneration) return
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
  hovered.value = -1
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
  } else if (e.pointerType !== 'touch' && !drag) hovered.value = pick(e)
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
      :class="{ actionable: hovered >= 0 }"
      @pointerdown="start"
      @pointermove="move"
      @pointerleave="hovered = -1"
      @pointerup="end"
      @pointercancel="end"
      @lostpointercapture="end"
      @webglcontextlost.prevent="lost"
      @webglcontextrestored="mount"
    />
    <div class="anchors" :class="{ introduce: introduced && !discovered }" :inert="!overview">
      <button
        v-for="(s, i) in roomStories"
        :key="s.id"
        ref="pins"
        type="button"
        class="room-hotspot"
        :class="{ inspected: inspected === i }"
        :data-service="s.id"
        :aria-label="'Explore ' + s.name + ('status' in s ? ', ' + s.status : '')"
        @pointerenter="hovered = $event.pointerType === 'touch' ? -1 : i"
        @pointerleave="hovered = -1"
        @focus="focused = i"
        @blur="focused = -1"
        @click="emit('choose', i, $event.detail === 0)"
      >
        <span v-if="failed" class="poster-target" aria-hidden="true" />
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
.room img,
.failed .anchors {
  width: min(57.9cqw, 114cqh);
  height: auto;
  aspect-ratio: 1600 / 1360;
  inset: auto;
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
.room canvas.actionable {
  cursor: pointer;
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
.anchors:not([inert]) {
  opacity: 1;
}
/* The static poster and its fallback hit targets share the same crop. */
.failed [data-service='telegram'] { left: 28.4%; top: 61.5% }
.failed [data-service='job-feed'] { left: 41%; top: 49.5% }
.failed [data-service='academy'] { left: 51.5%; top: 72% }
.failed [data-service='alice'] { left: 75%; top: 62% }
.failed [data-service='glovo'] { left: 35.5%; top: 77% }
.room-hotspot {
  --shift: 0px;
  --rise: calc(18px + clamp(41px, 6vh, 75px));
  position: absolute;
  left: 0;
  top: 0;
  width: 44px;
  height: 44px;
  margin-left: calc(var(--shift) - 22px);
  margin-top: calc(-22px - var(--rise));
  border-radius: 50%;
  color: white;
}
.marker {
  display: flex;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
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
.room-hotspot::before,
.room-hotspot::after {
  content: '';
  position: absolute;
  pointer-events: none;
}
.room-hotspot::before {
  top: 50%;
  left: 50%;
  height: hypot(var(--shift), var(--rise));
  width: 1px;
  transform-origin: top left;
  transform: rotate(atan2(var(--shift), var(--rise)));
  background: linear-gradient(#ffffff67, #ffffffde);
}
.room-hotspot::after,
.poster-target {
  position: absolute;
  top: calc(50% + var(--rise));
  left: calc(50% - var(--shift));
  transform: translate(-50%, -50%);
  border-radius: 50%;
}
.poster-target {
  width: max(40px, 10%);
  height: 40px;
}
.room-hotspot::after {
  width: 5px;
  height: 5px;
  background: white;
  box-shadow: 0 0 0 4px #fff2;
}
.room-hotspot.inspected {
  z-index: 1;
}
.inspected .marker {
  background: #101421;
  border-color: var(--app-color);
  box-shadow: 0 0 16px color-mix(in srgb, var(--app-color) 35%, transparent);
}
.inspected::before {
  background: var(--app-color);
}
.inspected::after {
  background: var(--app-color);
  box-shadow: 0 0 0 5px #fff3, 0 0 16px 6px var(--app-color);
}
@media (prefers-reduced-motion: no-preference) {
  .room::after {
    transition: opacity 0.62s;
  }
  .anchors {
    transition: opacity 0.15s;
  }
  .anchors:not([inert]) {
    transition: opacity 0.28s;
  }
  .marker {
    transition:
      background 0.2s,
      box-shadow 0.2s,
      border-color 0.2s;
  }
  .room-hotspot:nth-child(2) {
    --order: 1;
  }
  .room-hotspot:nth-child(3) {
    --order: 2;
  }
  .room-hotspot:nth-child(4) {
    --order: 3;
  }
  .room-hotspot:nth-child(5) {
    --order: 4;
  }
  .introduce .room-hotspot::after {
    animation: room-cue 1.25s ease-in-out calc(0.4s + var(--order, 0) * 0.72s);
  }
  @keyframes room-cue {
    45% {
      background: var(--app-color);
      box-shadow:
        0 0 0 9px color-mix(in srgb, var(--app-color) 24%, transparent),
        0 0 22px 8px var(--app-color);
    }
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
  .room img,
  .failed .anchors {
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
    --rise: 50px;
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
  .inspected .marker span {
    display: block;
    position: absolute;
    left: calc(100% + 6px);
    padding: 5px 10px;
    border-radius: 20px;
    background: #101421;
    pointer-events: none;
  }
  [data-service='alice'] .marker span {
    left: auto;
    right: calc(100% + 6px);
  }
}
/* Fan out the five pins on phones without shifting their object anchors. */
@container (max-height: 360px) or (max-width: 480px) {
  .room-hotspot {
    --spread: clamp(16px, 82px - 19cqh, 50px);
    --rise: clamp(30px, 20cqh, 50px);
  }
  [data-service='telegram'] { --shift: calc(-1 * var(--spread)) }
  [data-service='job-feed'] {
    --shift: calc(-0.23 * var(--spread));
    --rise: clamp(21px, 41cqh - 28px, 57px);
  }
  [data-service='academy'] { --shift: calc(0.37 * var(--spread)) }
  [data-service='alice'] { --shift: calc(0.88 * var(--spread)) }
  [data-service='glovo'] {
    --shift: calc(-0.95 * var(--spread));
    --rise: clamp(-38px, 29px - 32cqh, -8px);
  }
}
</style>
