<script setup lang="ts">
import {
  useIntersectionObserver,
  useResizeObserver,
  useMediaQuery,
  useDocumentVisibility,
} from '@vueuse/core'
import { createRoom } from '~/lib/day/light'
import { pins, type Vec } from '~/lib/day/room'
import { sceneDurationMs, stories, lampColors } from '~/lib/day/stories'

const props = defineProps<{
  selected: number
  paused: boolean
  power: number
  color: number
  scrub?: number
}>()
const emit = defineEmits<{ choose: [index: number]; orbit: [active: boolean] }>()
const canvas = useTemplateRef<HTMLCanvasElement>('canvas')
const photo = useTemplateRef<HTMLImageElement>('photo')
const markers = shallowRef(pins)
const visible = ref(false)
const ready = ref(false)
const forming = ref(false)
const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
const compact = useMediaQuery('(max-width: 600px), (max-aspect-ratio: 9/10)')
const visibility = useDocumentVisibility()
let room: ReturnType<typeof createRoom>
const day = [1, 0, 0, 0]
let startDay = day.slice()
let startedAt = 0
let drag: { id: number; x: number; y: number; moved: boolean } | undefined
let t = 0,
  x = 0,
  y = 0,
  tx = 0,
  ty = 0
// Capture the timing once per transition so changing the controls cannot
// move an in-flight particle to a different point along its path.
const baseSeconds = sceneDurationMs / 1000
let scatterTime = baseSeconds
let gatherTime = baseSeconds
let spread = 1
let swirl = 0
let dissolveStart = -Infinity
function phase() {
  const elapsed = t - dissolveStart
  return elapsed < scatterTime ? elapsed / scatterTime : Math.min(2, 1 + (elapsed - scatterTime) / gatherTime)
}
function beginTransition() {
  const current = 1 - Math.abs(phase() - 1)
  const style = getComputedStyle(canvas.value!)
  function setting(name: string, fallback: number, min: number, max: number) {
    const value = parseFloat(style.getPropertyValue(name))
    return Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : fallback
  }
  scatterTime = baseSeconds / setting('--room-scatter-speed', 1.8, 0.25, 3)
  gatherTime = baseSeconds / setting('--room-gather-speed', 0.9, 0.25, 3)
  spread = setting('--room-spread', 1.2, 0, 3)
  swirl = setting('--room-swirl', 0.8, 0, 2)
  // Reverse an interrupted return without snapping to a solid room.
  dissolveStart = t - current * scatterTime
}
function replay() {
  if (reduced.value || !ready.value) return
  // An explicit replay should sample both phases in full.
  dissolveStart = -Infinity
  beginTransition()
  startDay = day.slice()
  startedAt = t
  requestPaint()
}
let frame = 0
let prev = 0

function markerStyle([left, top]: Vec) {
  return { left: left / 16.72 + '%', top: top / 9.41 + '%' }
}
function paint() {
  if (!room) return
  const age = reduced.value ? 5 : t - startedAt
  const progress = Math.min(1, (age * 1000) / sceneDurationMs)
  const mix = progress * progress * (3 - 2 * progress)
  for (let i = 0; i < day.length; i++) {
    day[i] =
      props.scrub === undefined
        ? startDay[i]! * (1 - mix) + (props.selected === i ? mix : 0)
        : Math.max(0, 1 - Math.abs(i - props.scrub))
  }
  const ease = drag || reduced.value ? 1 : 0.17
  x += (tx - x) * ease
  y += (ty - y) * ease
  if (Math.abs(x) + Math.abs(y) < 0.0002) x = y = 0
  const progress3d = phase()
  forming.value = progress3d > 0 && progress3d < 1.75
  // Keep the glyphs and light cues in sync even for a slow return.
  const cue = progress3d * baseSeconds + Math.max(0, t - dissolveStart - scatterTime - gatherTime)
  const response = props.scrub === undefined ? Math.min(age, cue) : 5
  const positions = room.draw(
    t,
    day,
    x,
    y,
    props.selected,
    response,
    props.power,
    props.color,
    compact.value,
    progress3d,
    spread,
    swirl,
  )
  markers.value = x || y ? positions : pins
  ready.value = true
}
// A finished reply stays still until the timeline advances or someone interacts.
function requestPaint() {
  if (frame || !room || !visible.value || props.paused || visibility.value !== 'visible') return
  prev = performance.now()
  function tick(now: number) {
    // Always draw one requested frame, including single keyboard/slider updates
    // after the automatic sequence has settled.
    const frameInterval = phase() < 2 ? 15 : 32
    if (now - prev < frameInterval && !reduced.value && !drag) {
      frame = requestAnimationFrame(tick)
      return
    }
    t += Math.max(0, now - prev) * 0.001
    prev = now
    paint()
    frame =
      !reduced.value &&
      (t - startedAt < 3.4 ||
        t - dissolveStart < scatterTime + gatherTime + 3.4 - 2 * baseSeconds ||
        x !== tx ||
        y !== ty)
        ? requestAnimationFrame(tick)
        : 0
  }
  frame = requestAnimationFrame(tick)
}
function stop() {
  cancelAnimationFrame(frame)
  frame = 0
}
function resize() {
  const el = canvas.value
  if (!el || !room) return
  const ratio = Math.min(
    2,
    Math.max(el.clientWidth < 900 ? 1.85 : 1, devicePixelRatio),
    2600 / Math.max(el.clientWidth, 1),
  )
  el.width = Math.round(el.clientWidth * ratio)
  el.height = Math.round(el.clientHeight * ratio)
  paint()
}
function initialize() {
  if (room || !canvas.value || !photo.value?.naturalWidth) return
  room = createRoom(canvas.value, photo.value)
  if (room && !reduced.value && t === 0) beginTransition()
  resize()
  requestPaint()
}
function lost() {
  stop()
  room = undefined
  markers.value = pins
  ready.value = false
}
function startDrag(e: PointerEvent) {
  if (!room || !e.isPrimary || e.button !== 0) return
  canvas.value!.setPointerCapture(e.pointerId)
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false }
  emit('orbit', true)
}
function move(e: PointerEvent) {
  const el = canvas.value
  if (!el || !room) return
  if (drag?.id === e.pointerId) {
    const dx = e.clientX - drag.x
    const dy = e.clientY - drag.y
    if (Math.hypot(dx, dy) > 5) drag.moved = true
    if (!drag.moved) return
    tx = Math.tanh(dx / (el.clientWidth * 0.16)) * 0.26
    ty = Math.tanh(dy / (el.clientHeight * 0.25)) * 0.12
    requestPaint()
  } else if (e.pointerType === 'mouse') {
    el.style.cursor = pick(e) === -1 ? 'grab' : 'pointer'
  }
}
function pick(e: PointerEvent) {
  const rect = canvas.value!.getBoundingClientRect()
  return room?.pick((e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height) ?? -1
}
function endDrag(e: PointerEvent) {
  if (drag?.id !== e.pointerId) return
  if (!drag.moved && e.type === 'pointerup') {
    const index = pick(e)
    if (index !== -1) emit('choose', index)
  }
  tx = ty = 0
  drag = undefined
  emit('orbit', false)
  requestPaint()
}
onMounted(initialize)
onBeforeUnmount(() => {
  stop()
  room?.dispose()
})
useResizeObserver(canvas, resize)
useIntersectionObserver(canvas, ([entry]) => (visible.value = !!entry?.isIntersecting))
watch([() => props.selected, () => props.scrub, reduced], ([selected], [previous]) => {
  if (reduced.value) dissolveStart = -Infinity
  else if (selected !== previous && ready.value) beginTransition()
  startDay = day.slice()
  startedAt = t
  requestPaint()
})
watch([() => props.power, () => props.color, compact], () => {
  startedAt = t - 5
  requestPaint()
})
watch([visible, visibility, () => props.paused], () => {
  stop()
  requestPaint()
})
</script>
<template>
  <div class="room" :class="{ ready, forming }">
    <div class="room-world">
      <img ref="photo" src="/img/desk.webp" alt="" fetchpriority="high" @load="initialize" >
      <span
        v-if="!ready && selected === 3"
        class="lamp-fallback"
        :style="{ backgroundColor: lampColors[color]!.color, filter: 'brightness(' + power + '%)' }"
      />
      <canvas
        ref="canvas"
        aria-hidden="true"
        @replay="replay"
        @pointerdown="startDrag"
        @pointermove="move"
        @pointerup="endDrag"
        @lostpointercapture="endDrag"
        @webglcontextlost.prevent="lost"
        @webglcontextrestored="initialize"
      />
      <button
        v-for="(s, i) of stories"
        :key="s.id"
        type="button"
        class="room-hotspot"
        :data-service="s.id"
        :aria-label="'Show ' + s.name + ' example'"
        :aria-pressed="selected === i"
        :style="markerStyle(markers[i]!)"
        @click="emit('choose', i)"
      >
        <ServiceMark :service="s.id" />
        <span>{{ s.name }}</span>
      </button>
    </div>
  </div>
</template>
<style scoped>
.room {
  position: absolute;
  inset: 0 0 clamp(116px, 16vh, 182px);
  container-type: size;
}
.room-world {
  position: absolute;
  width: clamp(min(100cqw, 227cqh), 177.68cqh, 114cqw);
  aspect-ratio: 1672/941;
  bottom: 0;
  right: 0;
}
.room-world img,
.room-world canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  mask-image:
    linear-gradient(to right, transparent 3%, black 50%),
    linear-gradient(to bottom, transparent, black 16%, black 84%, transparent 100%);
  mask-composite: intersect;
}
.room-world canvas {
  touch-action: pan-y;
  opacity: 0;
}
.ready canvas {
  cursor: grab;
  opacity: 1;
}
.ready img {
  visibility: hidden;
}
.room-world canvas:active {
  cursor: grabbing !important;
}
.lamp-fallback {
  position: absolute;
  left: 77.7%;
  top: 44.4%;
  width: 9.2%;
  height: 24.5%;
  border-radius: 25%/17%;
}
.room-hotspot {
  position: absolute;
  translate: -50% -50%;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: white;
}
.room-hotspot::before,
.room-hotspot::after,
.room-hotspot svg {
  grid-area: 1/1;
}
.room-hotspot::before {
  content: '';
  border-radius: 50%;
  border: 1px solid #ffffff94;
  background: #080c18a6;
  width: 33px;
  height: 33px;
  box-shadow: 0 3px 15px #0003;
}
.room-hotspot::after {
  content: '';
  width: 13px;
  height: 13px;
  background:
    linear-gradient(white, white) center/1.5px 100% no-repeat,
    linear-gradient(white, white) center/100% 1.5px no-repeat;
}
.room-hotspot svg,
.room-hotspot[aria-pressed='true']::after {
  opacity: 0;
}
.room-hotspot[aria-pressed='true']::before {
  background: #080c18ed;
  width: 42px;
  height: 42px;
  border-color: #fff;
  box-shadow: 0 0 0 6px #ffffff1c;
}
.room-hotspot[aria-pressed='true'] svg {
  opacity: 1;
}
.room-hotspot span {
  position: absolute;
  white-space: nowrap;
  border-radius: 20px;
  font-size: 0.85rem;
  padding: 5px 12px;
  bottom: calc(100% + 0.5rem);
  background: #0c101cef;
  opacity: 0;
  pointer-events: none;
}
.room-hotspot:focus-visible span {
  opacity: 1;
}
@media (hover: hover) {
  .room-hotspot:hover::before {
    border-color: #fff;
    background: #0c101c;
  }
  .room-hotspot:hover span {
    opacity: 1;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .room-hotspot {
    transition: opacity 240ms ease-out;
  }
  .forming .room-hotspot:not(:focus-visible) {
    opacity: 0;
    transition-duration: 130ms;
  }
  .room-hotspot::before,
  .room-hotspot::after,
  .room-hotspot svg,
  .room-hotspot span {
    transition: all 0.3s ease;
  }
}
@media (max-width: 600px), (max-aspect-ratio: 9/10) {
  .room {
    inset: 0 0 auto;
    height: var(--room-height);
  }
  .room-world {
    width: clamp(135cqw, 178cqh, 194cqw);
    right: 0;
  }
  .room-world img,
  .room-world canvas {
    mask-image: linear-gradient(to bottom, transparent, black 20%, black 83%, transparent 100%);
  }
  .room-hotspot::before {
    width: 29px;
    height: 29px;
  }
  .room-hotspot[aria-pressed='true']::before {
    width: 36px;
    height: 36px;
    box-shadow: 0 0 0 4px #fff2;
  }
  .room-hotspot svg {
    width: 18px;
    height: 18px;
  }
}
</style>
