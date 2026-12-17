<script setup lang="ts">
import type { stories } from '~/lib/day/stories'

const props = defineProps<{ story: (typeof stories)[number] }>()
const emit = defineEmits<{ closed: [] }>()
const { catalog } = useAppConfig()
const choices = catalog.connections.filter((item) => item.service === props.story.id)
const scope = ref(0)
const entry = computed(() => choices[scope.value])
const field = useTemplateRef<HTMLInputElement>('field')
const row = useTemplateRef<HTMLDetailsElement>('row')
const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const inDialog = ref(false)
const status = ref('')
const anchor = 'connect-' + props.story.id

function openSetup() {
  if (!dialog.value?.showModal) return false
  status.value = ''
  dialog.value.showModal()
  inDialog.value = true
  return true
}
function onClose() {
  inDialog.value = false
  status.value = ''
  emit('closed')
}
defineExpose({ id: props.story.id, openSetup })

watch(entry, () => (status.value = ''))
async function copy() {
  const value = entry.value?.endpoint
  if (!value) return
  try {
    await navigator.clipboard.writeText(value)
    if (entry.value?.endpoint === value) status.value = 'Copied'
  } catch {
    if (entry.value?.endpoint !== value) return
    field.value?.select()
    status.value = 'Select and copy the address'
  }
}

function showSetup(event: MouseEvent) {
  if (window.matchMedia('(max-width: 730px), (max-aspect-ratio: 9/10)').matches && openSetup()) {
    event.preventDefault()
  }
}

function onToggle() {
  const el = row.value
  if (!el?.open) {
    status.value = ''
    return
  }
  // Opening a lower row can close a taller row above it.
  el.scrollIntoView({ block: 'nearest' })
}
</script>
<template>
  <!-- The mobile room hides the app index, including any dialogs inside it. -->
  <Teleport to="#teleports">
    <dialog
      :id="anchor + '-dialog'"
      ref="dialog"
      class="setup-dialog"
      :aria-labelledby="anchor + '-title'"
      @click.self="dialog?.close()"
      @close="onClose"
    >
      <div :id="anchor + '-panel'" class="setup-panel">
        <div class="setup-heading">
          <ServiceMark :service="story.id" />
          <h2 :id="anchor + '-title'">Connect {{ story.name }}</h2>
          <button type="button" aria-label="Close setup" @click="dialog?.close()">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M2 2l14 14M2 16 16 2" stroke="currentColor" stroke-width="1.6" />
            </svg>
          </button>
        </div>
      </div>
    </dialog>
  </Teleport>
  <details ref="row" class="app-connection" name="connections" @toggle="onToggle">
    <summary class="app-line" @click="showSetup">
      <ServiceMark :service="story.id" />
      <strong>{{ story.name }}</strong>
      <span>{{ story.summary }}</span>
      <b aria-hidden="true" />
    </summary>
    <!-- Keep the setup inline for native fragment navigation, including without JavaScript. -->
    <Teleport defer :to="'#' + anchor + '-panel'" :disabled="!inDialog">
      <div :id="anchor" class="setup">
        <template v-if="entry">
          <div v-if="choices.length > 1" class="scope-switch" role="group" aria-label="Academy access">
            <button type="button" :aria-pressed="scope === 0" @click="scope = 0">Catalog</button>
            <button type="button" :aria-pressed="scope === 1" @click="scope = 1">My progress</button>
          </div>
          <div class="access" aria-live="polite">
            <div class="small-label">
              Access<template v-if="entry.status"> · {{ entry.status }}</template>
            </div>
            <p>{{ entry.access }}</p>
            <div class="guides">
              <a v-if="entry.guide !== story.link" :href="entry.guide">Setup guide <DayArrow direction="external" /></a>
              <a :href="story.link">Open {{ story.name }} <DayArrow direction="external" /></a>
            </div>
          </div>
          <div class="address">
            <label class="small-label" :for="anchor + '-url'">MCP address</label>
            <div class="endpoint">
              <input
                :id="anchor + '-url'"
                ref="field"
                :value="entry.endpoint"
                readonly
                @focus="field?.select()"
              >
              <button
                type="button"
                :aria-label="status === 'Copied' ? 'Copied' : 'Copy MCP address'"
                aria-live="polite"
                @click="copy"
              >
                {{ status === 'Copied' ? '✓' : 'Copy' }}
              </button>
            </div>
            <p v-if="status && status !== 'Copied'" role="status">{{ status }}</p>
            <p>Add this MCP server address to your AI assistant. Review the permissions before connecting.</p>
          </div>
        </template>
        <a v-else :href="story.link">Continue to {{ story.name }} <DayArrow direction="external" /></a>
      </div>
    </Teleport>
  </details>
</template>
<style scoped>
:global(html:has(.setup-dialog[open])) {
  overflow: hidden;
}
.setup-dialog {
  font-family: var(--day-body);
  width: min(92%, 32rem);
  margin: auto;
  border-radius: 1.25rem;
  max-height: calc(100dvh - 2rem);
  overscroll-behavior: contain;
  padding: 0;
  color: var(--ivory);
  background: #151619;
  border: 1px solid var(--rule);
  box-shadow: 0 24px 80px #0008;
}
.setup-dialog::backdrop {
  background: #050608b8;
  backdrop-filter: blur(6px);
}
.setup-panel {
  padding: clamp(1rem, 4vw, 1.75rem);
}
.setup-heading {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
}
.setup-heading h2 {
  margin: 0;
  font: 450 clamp(1.3rem, 6vw, 2rem) / 1.1 var(--story-font);
  letter-spacing: -0.045em;
}
.setup-heading button {
  margin-left: auto;
  display: grid;
  place-items: center;
  flex: 0 0 44px;
  height: 44px;
  border: 1px solid var(--rule);
  border-radius: 50%;
}
.setup-heading button:hover {
  background: #ffffff12;
}
.setup-dialog .setup {
  grid-template-columns: minmax(0, 1fr);
  padding: 0;
}
.setup-dialog .setup p {
  margin-bottom: 0;
}
.app-connection {
  scroll-margin-block: 2rem;
}
summary {
  list-style: none;
}
summary::-webkit-details-marker {
  display: none;
}
summary b {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
}
summary b::before,
summary b::after {
  content: '';
  grid-area: 1 / 1;
  width: 19px;
  height: 2px;
  background: currentColor;
}
summary b::after {
  transform: rotate(90deg);
}
details[open] summary b::after {
  display: none;
}
summary:hover span {
  color: var(--ivory);
}
.guides a:hover {
  text-decoration: underline;
  text-underline-offset: 0.3em;
}
.setup .small-label {
  display: block;
}
.setup {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 5fr);
  gap: 1.25rem 6%;
  padding: 0 calc(26px + 2.4vw) 2.25rem calc(34px + 2.4vw);
  scroll-margin-top: 10rem;
}
.setup p {
  color: #c2c3c6;
  line-height: 1.5;
  margin-top: 0.65rem;
}
.guides,
.endpoint,
.scope-switch {
  display: flex;
  align-items: center;
  gap: 1rem;
}
.guides {
  flex-wrap: wrap;
  gap: 0.5rem 1.4rem;
  margin-top: 1rem;
}
.endpoint {
  margin-top: 0.65rem;
  gap: 8px;
  background: var(--night);
  border: 1px solid var(--rule);
  padding: 6px 6px 6px 16px;
  border-radius: 12px;
}
.endpoint input {
  flex: 1;
  min-width: 0;
  font: clamp(0.84rem, 1.3vw, 0.94rem) 'JetBrains Mono', monospace;
  background: none;
  border: none;
}
.endpoint button,
.scope-switch button {
  min-height: 42px;
  border: 1px solid #ffffff66;
  border-radius: 8px;
  padding-inline: 1.1rem;
}
.endpoint button {
  width: 5rem;
}
.endpoint button:hover,
.scope-switch button[aria-pressed='true'] {
  background: var(--ivory);
  color: var(--night);
}
.scope-switch {
  grid-column: 1 / -1;
  gap: 0.5rem;
}
@media (max-width: 960px) {
  .setup {
    grid-template-columns: minmax(0, 1fr);
    padding-inline: 0;
  }
  .endpoint {
    padding-left: 9px;
    gap: 6px;
  }
  .endpoint input {
    font-size: clamp(0.7rem, 3.25vw, 0.94rem);
  }
  .endpoint button {
    width: 3.5rem;
    padding: 0 8px;
    font-size: 0.875rem;
  }
}
@media (max-width: 360px) {
  .setup-heading { gap: 0.45rem }
  .setup-heading h2 { font-size: 1.15rem }
  .setup-heading .service-mark { width: 1.25rem }
  .guides { gap: 0.6rem; font-size: 0.9rem }
}
</style>
