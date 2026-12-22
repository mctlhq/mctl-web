<script setup lang="ts">
import { useMediaQuery, useMounted } from '@vueuse/core'
import type { stories } from '~/lib/day/stories'

const props = defineProps<{ story: (typeof stories)[number] }>()
const emit = defineEmits<{ expanded: []; closed: [] }>()
const { catalog } = useAppConfig()
const choices = catalog.connections.filter((item) => item.service === props.story.id)
const scope = ref(0)
const entry = computed(() => choices[scope.value])
const field = useTemplateRef<HTMLInputElement>('field')
const promptField = useTemplateRef<HTMLElement>('promptField')
const row = useTemplateRef<HTMLDetailsElement>('row')
const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const mounted = useMounted()
const compact = useMediaQuery('(max-width: 730px), (max-aspect-ratio: 9/10)')
const inDialog = ref(false)
type CopyTarget = 'address' | 'prompt'
const target = ref<CopyTarget>('address')
const status = ref<'idle' | 'copying' | 'copied' | 'manual'>('idle')
const addressCopied = computed(() => target.value === 'address' && status.value === 'copied')
const promptCopied = computed(() => target.value === 'prompt' && status.value === 'copied')
const manual = computed(() => status.value === 'manual' ? target.value : undefined)
const anchor = 'connect-' + props.story.id
// The address, not the name: "Open Telegram" would promise Telegram itself.
const siteHost = new URL(props.story.link).host
let attempt = 0

// Clipboard permission prompts can outlive a dialog or an Academy scope switch.
function resetCopy() {
  attempt++
  target.value = 'address'
  status.value = 'idle'
}
watch(entry, resetCopy, { flush: 'sync' })

function openSetup() {
  if (!dialog.value?.showModal) return false
  resetCopy()
  dialog.value.showModal()
  dialog.value.scrollTop = 0
  inDialog.value = true
  emit('expanded')
  return true
}
function onClose() {
  if (dialog.value?.open) return
  inDialog.value = false
  resetCopy()
  emit('closed')
}
defineExpose({ id: props.story.id, openSetup })

async function copy(item: CopyTarget) {
  const value = item === 'address' ? entry.value?.endpoint : entry.value?.testPrompt
  if (!value || status.value === 'copying') return
  const id = ++attempt
  target.value = item
  status.value = 'copying'
  try {
    await navigator.clipboard.writeText(value)
    if (attempt === id) status.value = 'copied'
  } catch {
    if (attempt !== id) return
    if (item === 'address') {
      field.value?.focus({ preventScroll: true })
      field.value?.select()
    } else if (promptField.value) {
      window.getSelection()?.selectAllChildren(promptField.value)
    }
    status.value = 'manual'
  }
}

function showSetup(event: MouseEvent) {
  if (row.value?.open) return
  if (compact.value && openSetup()) {
    event.preventDefault()
  }
}

function onToggle() {
  const el = row.value
  if (!el?.open) {
    if (!inDialog.value) resetCopy()
    return
  }
  emit('expanded')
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
      :aria-describedby="anchor + '-intro'"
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
        <p :id="anchor + '-intro'" class="setup-intro">
          {{ story.id === 'telegram' ? 'Read your chats and draft replies with your AI assistant.' : story.summary }}
        </p>
      </div>
    </dialog>
  </Teleport>
  <details ref="row" class="app-connection" name="connections" @toggle="onToggle">
    <summary class="app-line" :aria-haspopup="mounted && compact ? 'dialog' : undefined" @click="showSetup">
      <ServiceMark :service="story.id" />
      <!-- The space separates the words in copies of the page (the summary is a flex row, so it adds no gap). -->
      <strong>{{ story.name }}</strong>{{ ' ' }}<span>{{ story.summary }}</span>
      <b class="setup-action">
        <span class="action-open">Connect</span><span class="action-close">Close</span>
        <svg class="chevron" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="m3 6 5 5 5-5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </b>
    </summary>
    <!-- Keep the setup inline for native fragment navigation, including without JavaScript. -->
    <Teleport defer :to="'#' + anchor + '-panel'" :disabled="!inDialog">
      <div :id="anchor" class="setup" :data-service="story.id">
        <template v-if="entry">
          <div v-if="choices.length > 1" class="scope-switch" role="group" aria-label="Academy access">
            <button type="button" :aria-pressed="scope === 0" @click="scope = 0">Catalog</button>
            <button type="button" :aria-pressed="scope === 1" @click="scope = 1">My progress</button>
          </div>
          <ol class="setup-steps" role="list" aria-label="Setup steps">
            <li :aria-current="target === 'address' && !addressCopied ? 'step' : undefined">
              <div class="step-title" role="status" aria-atomic="true">
                <span v-if="addressCopied" class="success">✓ Address copied</span>
                <template v-else-if="manual === 'address'">Copy the address manually</template>
                <template v-else-if="target === 'address' && status === 'copying'">Copying address…</template>
                <template v-else>Copy the connection address</template>
              </div>
              <div class="endpoint">
                <input
                  :id="anchor + '-url'"
                  ref="field"
                  :value="entry.endpoint"
                  :aria-label="entry.name + ' MCP address'"
                  readonly
                  @focus="field?.select()"
                >
                <button
                  type="button"
                  :aria-label="'Copy ' + entry.name + ' address'"
                  :aria-disabled="status === 'copying'"
                  @click="copy('address')"
                >
                  Copy
                </button>
              </div>
              <p v-if="manual === 'address'">Clipboard access failed. Use your device’s Copy command.</p>
            </li>
            <li :aria-current="addressCopied ? 'step' : undefined">
              <strong class="step-title">Add it to your AI assistant</strong>
              <p>Open your assistant’s connector settings and paste the address.</p>
            </li>
            <li aria-live="polite" aria-atomic="true">
              <strong class="step-title">
                Review permissions <small v-if="entry.status">{{ entry.status }}</small>
              </strong>
              <p>{{ entry.access }}</p>
            </li>
          </ol>
          <div class="setup-finish">
            <div class="test-prompt">
              <div>
                <div class="step-title" role="status" aria-atomic="true">
                  <span v-if="promptCopied" class="success">✓ Prompt copied</span>
                  <template v-else-if="manual === 'prompt'">Copy the prompt manually</template>
                  <template v-else-if="target === 'prompt' && status === 'copying'">Copying prompt…</template>
                  <template v-else>Try it out</template>
                </div>
                <p><q ref="promptField">{{ entry.testPrompt }}</q></p>
              </div>
              <button
                type="button"
                :aria-label="'Copy ' + entry.name + ' test prompt'"
                title="Copy prompt"
                :aria-disabled="status === 'copying'"
                @click="copy('prompt')"
              >
                <svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.6" aria-hidden="true">
                  <path v-if="promptCopied" class="success" d="m4 12 5 5L20 6" />
                  <g v-else>
                    <rect x="8" y="8" width="13" height="13" rx="2" />
                    <path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2" />
                  </g>
                </svg>
              </button>
            </div>
            <a
              v-if="entry.guide"
              class="setup-guide"
              :href="entry.guide"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ entry.guide === story.link ? 'Open ' + story.name : 'View setup guide' }} <DayArrow direction="external" />
            </a>{{ entry.guide !== story.link ? ' ' : '' }}<a v-if="entry.guide !== story.link" class="setup-site" :href="story.link">
              Visit {{ siteHost }} <DayArrow direction="external" />
            </a>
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
  font-family: var(--mx-type);
  width: min(94%, 34rem);
  margin: auto;
  border-radius: 1.25rem;
  max-height: calc(100dvh - 1.5rem);
  overflow: auto;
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
.setup-dialog :focus-visible {
  outline-color: var(--ivory);
}
.setup-panel {
  padding: clamp(0.875rem, 4vw, 1.75rem);
}
.setup-heading,
.setup-action,
.endpoint,
.setup-guide,
.setup-site,
.scope-switch {
  display: flex;
  align-items: center;
}
.setup-heading {
  gap: 0.7rem;
}
.setup-heading h2 {
  color: inherit;
  margin: 0;
  font: 450 clamp(1.2rem, 6vw, 1.95rem) / 1.1 var(--mx-display);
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
  padding: 0;
}
.setup-intro,
.setup p {
  color: #c2c3c9;
  font-size: clamp(0.9rem, 3.7vw, 0.97rem);
  line-height: 1.45;
  margin: 0.3rem 0 0;
}
.setup-intro {
  margin-bottom: 1.25rem;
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
.setup-action {
  justify-content: center;
  gap: 0.45em;
  border: 1px solid #ffffff50;
  border-radius: 2em;
  min-width: 7.35em;
  padding: 0.38em 0.7em;
  transition: background 0.18s, border-color 0.18s;
}
.setup-action span {
  font: inherit;
  color: inherit;
}
.setup-action .chevron {
  width: 1em;
  height: 1em;
}
details[open] .chevron {
  transform: rotate(180deg);
}
details[open] .action-open,
details:not([open]) .action-close {
  display: none;
}
summary:hover .setup-action,
summary:focus-visible .setup-action {
  background: #ffffff10;
  border-color: var(--ivory);
}
summary:hover span {
  color: var(--ivory);
}
.setup {
  container-type: inline-size;
  padding: 0 0 1.5rem calc(34px + 2.4vw);
  scroll-margin-top: 10rem;
}
.setup-steps {
  --indent: 2.25rem;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;
  list-style: none;
}
.setup-steps li {
  position: relative;
  padding-left: var(--indent);
}
.setup-steps li::before {
  content: counter(list-item);
  position: absolute;
  left: 0;
  top: 0;
  width: 1.6rem;
  height: 1.6rem;
  display: grid;
  place-items: center;
  font: 500 0.8rem/1 'JetBrains Mono', monospace;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1px var(--rule);
  color: #c2c3c9;
}
.setup-steps [aria-current]::before {
  background: var(--ivory);
  color: var(--night);
}
.step-title {
  font-weight: 550;
  line-height: 1.6rem;
  display: block;
  letter-spacing: -0.015em;
}
.step-title small {
  margin-left: 0.35em;
  color: #bec0c7;
  font-weight: 400;
}
.success {
  color: #84dfc0;
}
.setup-steps li:nth-child(2)[aria-current]::before {
  background: var(--app-color);
}
.setup-steps li:nth-child(2)[aria-current] .step-title {
  color: var(--app-color);
}
.setup-finish {
  border-top: 1px solid var(--rule);
  margin-top: 1.15rem;
  padding-top: 0.85rem;
}
.test-prompt {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  max-width: 30rem;
}
.test-prompt q {
  user-select: all;
  -webkit-user-select: all;
}
.test-prompt button {
  display: grid;
  place-items: center;
  flex: 0 0 44px;
  height: 44px;
  border-radius: 0.6rem;
  border: 1px solid var(--rule);
}
.test-prompt button:hover {
  background: #ffffff12;
}
.setup-guide,
.setup-site {
  width: fit-content;
  margin-top: 0.75rem;
  gap: 0.35em;
  min-height: 44px;
  font-size: 0.92rem;
  font-weight: 500;
}
.setup-site {
  margin-top: 0;
}
.setup-guide:hover,
.setup-site:hover {
  text-decoration: underline;
  text-underline-offset: 0.25em;
}
.endpoint {
  margin-top: 0.6rem;
  gap: 6px;
  background: var(--night);
  border: 1px solid var(--rule);
  padding: 5px 5px 5px 10px;
  border-radius: 12px;
  max-width: 30rem;
}
.endpoint input {
  flex: 1;
  min-width: 0;
  width: 100%;
  font: 0.88rem/1.5 'JetBrains Mono', monospace;
  background: none;
  border: none;
}
.endpoint button,
.scope-switch button {
  min-height: 44px;
  border-radius: 8px;
  padding-inline: 0.9rem;
  font-weight: 550;
  font-size: 0.9rem;
}
.endpoint button {
  color: var(--night);
  background: var(--ivory);
}
.endpoint button:hover {
  background: white;
  box-shadow: 0 0 0 3px #ffffff24;
}
.scope-switch {
  margin-bottom: 1.25rem;
  background: var(--night);
  padding: 4px;
  border-radius: 12px;
  max-width: 25rem;
}
.scope-switch button {
  flex: 1;
  padding-inline: 0.35rem;
  color: #b8bac1;
}
.scope-switch button[aria-pressed='true'] {
  background: #303238;
  color: var(--ivory);
}
@container (min-width: 54rem) {
  .setup-steps {
    grid-template-columns: minmax(22rem, 1.44fr) 1fr 1.1fr;
    gap: clamp(1rem, 2.5cqi, 2.5rem);
  }
  .endpoint input {
    font-size: clamp(0.75rem, 1.28cqi, 0.88rem);
  }
  .setup-finish,
  .test-prompt > div {
    display: flex;
    align-items: center;
    gap: 1rem;
  }
  .test-prompt {
    max-width: none;
  }
  .test-prompt .step-title {
    min-width: 8.75rem;
  }
  .test-prompt p {
    margin: 0;
  }
  .setup-guide {
    margin: 0 0 0 auto;
  }
  .setup-site {
    margin: 0;
  }
}
@media (max-width: 960px) {
  .setup {
    padding-inline: 0;
  }
}
@container (max-width: 25rem) {
  .setup-steps {
    --indent: 2rem;
    gap: 1rem;
  }
  .step-title {
    font-size: 0.93rem;
  }
  .endpoint {
    margin-left: calc(-1 * var(--indent));
  }
  .endpoint input {
    font-size: clamp(0.75rem, 3.95cqi, 0.88rem);
  }
  .endpoint button {
    padding-inline: 0.6rem;
  }
}
@container (max-width: 19rem) {
  .endpoint {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    padding: 6px;
  }
  .endpoint input {
    min-height: 26px;
    text-align: center;
  }
}
@media (max-height: 680px) {
  .setup-intro,
  .scope-switch {
    margin-bottom: 0.75rem;
  }
  .setup-steps {
    gap: 0.8rem;
  }
}
</style>
