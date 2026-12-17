<script setup lang="ts">
import { useDocumentVisibility, useIntersectionObserver, useMediaQuery, useMounted } from '@vueuse/core'
import { glovo, roomStories, sceneDurationMs, stories } from '~/lib/day/stories'

const selected = ref(0)
const overview = ref(true)
const setupOpen = ref(false)
const connections = useTemplateRef('connections')
const story = computed(() => roomStories[selected.value]!)
const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
const mounted = useMounted()
const motion = computed(() => mounted.value && !reduced.value)
const paused = ref(false)
const inspecting = ref(false)
const discovered = ref(false)
const contactApp = useState<string | null>('day-contact-app', () => null)
const hintKey = 'mctl.room.explored'
const stage = useTemplateRef('stage')
const visible = ref(false)
const visibility = useDocumentVisibility()
const scrubbing = ref<number>()
const orbiting = ref(false)
const playing = computed(
  () =>
    visible.value &&
    visibility.value === 'visible' &&
    !paused.value &&
    !setupOpen.value &&
    motion.value &&
    scrubbing.value === undefined &&
    !orbiting.value &&
    !inspecting.value,
)
useIntersectionObserver(
  stage,
  ([entry]) => {
    visible.value = (entry?.intersectionRatio ?? 0) >= 0.65
  },
  { threshold: 0.65 },
)
const available = computed(() => 'link' in story.value)
const connectHref = computed(() => (available.value ? '#connect-' + story.value.id : '#apps'))
const route = useRoute()
// Retired platform sections lead to the public directory. No access flow is exposed.
const directoryBookmarks = ['why-section', 'audience', 'request-access', 'features', 'pricing', 'tech-stack', 'orchestration', 'how-to-start', 'approach']
// The fill is also the clock. Restart it even if the same chapter is picked again.
const cycle = ref(0)
function changeStory(i: number) {
  overview.value = i === -1
  if (i >= 0) selected.value = i
  cycle.value++
}
// A deliberate selection is sticky. Only the play button starts the tour again.
function interact() {
  paused.value = true
  if (discovered.value) return
  discovered.value = true
  try {
    localStorage.setItem(hintKey, '1')
  } catch {
    // Keep the hint dismissed in memory when storage is unavailable.
  }
}
function choose(i: number) {
  interact()
  contactApp.value = roomStories[i]?.id ?? null
  changeStory(i)
}
async function switchView(index: number, keyboard = false) {
  choose(index)
  if (keyboard) {
    await nextTick()
    stage.value?.querySelector<HTMLElement>('.try-link')?.focus({ preventScroll: true })
  }
}
function orbit(active: boolean) {
  orbiting.value = active
  if (active) interact()
}
function togglePlayback() {
  if (paused.value) {
    contactApp.value = null
    paused.value = false
  } else {
    interact()
    if (!overview.value) contactApp.value = story.value.id
  }
}
function expanded(id: string) {
  interact()
  contactApp.value = id
}
function advance() {
  if (playing.value)
    changeStory(overview.value ? 0 : selected.value === roomStories.length - 1 ? -1 : selected.value + 1)
}
function connect(event: MouseEvent) {
  expanded(story.value.id)
  if (
    !available.value ||
    event.defaultPrevented ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  )
    return
  const row = connections.value?.find((item) => item?.id === story.value.id)
  if (row?.openSetup()) {
    event.preventDefault()
    setupOpen.value = true
  }
}
function seek(e: PointerEvent) {
  const rail = e.currentTarget as HTMLElement
  if (e.type === 'pointerdown' && e.button === 0 && e.isPrimary) rail.setPointerCapture(e.pointerId)
  if (!rail.hasPointerCapture(e.pointerId)) return
  const { left, width } = rail.getBoundingClientRect()
  const first = rail.parentElement!.querySelector('button')!
  // The desktop markers sit on the left edge. Phone labels sit at cell centres.
  const offset = getComputedStyle(first).textAlign === 'center' ? 0.5 : 0
  const position = Math.max(
    0,
    Math.min(roomStories.length - 1, ((e.clientX - left) * roomStories.length) / width - offset),
  )
  scrubbing.value = position
  const next = Math.round(position)
  if (e.type === 'pointerdown' || overview.value || next !== selected.value) choose(next)
}
function release() {
  scrubbing.value = undefined
  cycle.value++
}
onMounted(() => {
  try {
    discovered.value = localStorage.getItem(hintKey) === '1'
  } catch {
    // The room works without storage.
  }
  watch(() => route.hash, (hash) => {
    if (route.path !== '/') return
    if (hash === '#contact') void navigateTo('/contact/', { replace: true })
    if (directoryBookmarks.includes(hash.slice(1))) void navigateTo('/#apps', { replace: true })
  }, { immediate: true })
})
</script>
<template>
  <div
    class="day-home"
    :class="{ 'story-motion': motion }"
    :style="{ '--scene-time': sceneDurationMs + 'ms' }"
  >
    <section
      id="day"
      ref="stage"
      class="day-stage"
      :class="[story.id, { playing, overview }]"
      :data-service="overview ? undefined : story.id"
    >
      <SpatialRoom
        :selected="overview ? -1 : selected"
        :paused="setupOpen"
        :still="paused"
        :scrub="scrubbing"
        :discovered="discovered"
        @inspect="inspecting = $event"
        @orbit="orbit"
        @choose="switchView"
      />
      <div class="day-wrap day-layout">
        <div v-if="overview" class="intro-copy introduction" @pointerdown="interact">
          <h1>Your world,<br >connected.</h1>
          <p>Ask AI to summarize chats, find jobs or dim the lights.</p>
          <a class="try-link" href="#apps" @click.prevent="switchView(0, $event.detail === 0)">
            See it in action <DayArrow direction="forward" />
          </a>
        </div>
        <div v-else class="intro-copy moment" :aria-live="playing ? 'off' : 'polite'" @pointerdown="interact">
          <div class="story-stack example">
            <span v-for="(s, i) of roomStories" :key="s.id" :aria-hidden="i !== selected">
              <ServiceMark :service="s.id" />{{ s.name
              }}<span class="small-label">{{ 'status' in s ? s.status : 'Example' }}</span>
            </span>
          </div>
          <!-- The tallest example sizes each row so the action stays in place. -->
          <h1 class="story-stack">
            <span v-for="(s, i) of roomStories" :key="s.id" :aria-hidden="i !== selected">
              {{ s.headline[0] }}<br >{{ s.headline[1] }}
            </span>
          </h1>
          <div class="story-stack answer">
            <span v-for="(s, i) of roomStories" :key="s.id" :aria-hidden="i !== selected">
              <span class="reply" :data-service="s.id">
                <span class="reply-mark" aria-hidden="true">
                  <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor">
                    <path
                      d="M10 3Q11 12 20 13Q11 14 10 23Q9 14 0 13Q9 12 10 3M19 0Q19.5 4.5 24 5Q19.5 5.5 19 10Q18.5 5.5 14 5Q18.5 4.5 19 0"
                    />
                  </svg>
                </span>
                <span><span class="sr-only">AI reply. </span>{{ s.result }}</span>
              </span>
            </span>
          </div>
          <a
            :href="connectHref"
            class="try-link"
            :aria-haspopup="available ? 'dialog' : undefined"
            @click="connect"
          >
            <DayServiceName :selected="selected" />
            <DayArrow :direction="available ? 'external' : 'down'" />
          </a>
        </div>
        <div class="day-track">
          <div class="track-head">
            <span>A day with AI</span>
            <span v-if="overview && mounted && !discovered" class="tap-help">Tap an object to explore</span>
            <span v-if="overview" class="orbit-help">
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                aria-hidden="true"
              >
                <path d="M10 6C5 6 2 8 2 11s4 5 10 5 10-2 10-5-3-4-6-5m-7 7 3 3-3 3" />
              </svg>
              Drag to orbit
            </span>
            <button v-else type="button" class="view-room" @click="switchView(-1, $event.detail === 0)">
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                aria-hidden="true"
              >
                <path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6" />
              </svg>
              Room view
            </button>
            <button
              v-if="motion"
              class="motion-key"
              type="button"
              :aria-label="paused ? 'Play timeline' : 'Pause timeline'"
              @click="togglePlayback"
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path v-if="paused" d="M4 2 14 8 4 14Z" />
                <path v-else d="M4 3h3v10H4zM9 3h3v10H9z" />
              </svg>
            </button>
          </div>
          <div
            class="hours"
            :style="{ '--chapters': roomStories.length }"
            role="group"
            aria-label="Explore apps by time of day"
          >
            <div
              class="day-rail"
              aria-hidden="true"
              @pointerdown="seek"
              @pointermove="seek"
              @lostpointercapture="release"
            >
              <span
                v-if="scrubbing !== undefined"
                class="scrub-dot"
                :style="{ left: (scrubbing * 100) / roomStories.length + '%' }"
              />
              <span
                v-else-if="motion"
                :key="cycle"
                class="day-progress"
                :style="{ left: (overview ? 0 : (selected * 100) / roomStories.length) + '%' }"
                @animationend.self="advance"
              />
            </div>
            <button
              v-for="(s, i) of roomStories"
              :key="s.id"
              :data-service="s.id"
              :aria-pressed="!overview && i === selected"
              type="button"
              @click="choose(i)"
            >
              <strong class="hour-app"><ServiceMark :service="s.id" />{{ s.name }}</strong>
              <span class="clock">
                <span>{{ s.time }}</span>
                <span v-if="'status' in s" class="timeline-status">{{ s.status }}</span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
    <section id="apps" class="apps-index" aria-labelledby="apps-heading">
      <div class="day-wrap">
        <a id="contact" class="legacy-bookmark" href="/contact/">Contact us</a>
        <a v-for="id in directoryBookmarks" :id="id" :key="id" class="legacy-bookmark" href="#apps">Browse apps</a>
        <!-- Keep existing #how bookmarks pointing at the MCP explanation. -->
        <div id="how" class="apps-intro">
          <h2 id="apps-heading">Connect an app<span>.</span></h2>
          <p>
            Choose an app for your AI assistant. Review what it can read or change.
          </p>
        </div>
        <AppConnection
          v-for="s of stories"
          :key="s.id"
          ref="connections"
          :story="s"
          @expanded="expanded(s.id)"
          @closed="setupOpen = false"
        />
        <div class="app-line upcoming">
          <ServiceMark service="glovo" />
          <strong>{{ glovo.name }}</strong>
          <span>{{ glovo.summary }}</span>
          <b>{{ glovo.status }}</b>
        </div>
        <a class="no-script" href="/agents.json">All MCP addresses and setup guides</a>
      </div>
    </section>
  </div>
</template>
