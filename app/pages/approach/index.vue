<script setup lang="ts">
import { mountReleaseDemo } from '~/utils/releaseDemo'

const title = 'MCTL Approach — From Prompt to Release'
const description =
  'Run a local demo, watch an AI agent call MCTL tools and review a simulated release. No live services are changed.'

useSeoMeta({
  title,
  ogTitle: title,
  twitterTitle: title,
  description,
  ogDescription: description,
  twitterDescription: description,
})

const steps = [
  'Inspect the service',
  'Fix and test locally',
  'Check the preview',
  'Human approval',
  'Release the fix',
  'Verify production',
]
const samples = [
  {
    name: 'Search error',
    service: 'search-api',
    prompt:
      'Fix the 500 error when a search finds no results. Test the fix in a preview and wait for my approval before releasing.',
  },
  {
    name: 'Missing profile',
    service: 'profile-api',
    prompt:
      'A missing profile returns 500. Make it return 404 without affecting existing profiles. Test it on MCTL and ask me before releasing.',
  },
]

const demo = useTemplateRef<HTMLElement>('demo')
let unmount: (() => void) | undefined
onMounted(() => {
  if (demo.value) unmount = mountReleaseDemo(demo.value)
})
onBeforeUnmount(() => unmount?.())
</script>
<template>
  <div id="release-demo" ref="demo" class="wrap scope approach" data-state="idle">
    <div class="kicker">
      <svg
        width="20"
        height="20"
        class="ico i-branch"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linejoin="round"
        stroke-linecap="round"
      >
        <circle cx="6" cy="5" r="2.5" />
        <circle cx="6" cy="19" r="2.5" />
        <circle cx="18" cy="5" r="2.5" />
        <path d="M6 8v8m12-8q0 4-5 4t-7 4" /></svg
      >Our approach
    </div>
    <h1>From prompt to release<span class="period">.</span></h1>
    <p class="lead">
      See how an AI assistant fixes a bug on the <a class="inline" href="/platform/">MCTL platform</a>.
      Test the preview and decide whether to release the fix. This simulation runs in your browser.
    </p>
    <section class="agent-demo" aria-label="Interactive release simulation">
      <div class="process">
        <h2>Release steps</h2>
        <ol id="journey">
          <li v-for="(label, i) of steps" :key="label">
            <button type="button" disabled :data-jump="i">
              <span class="step-bullet"
                ><span>{{ i + 1 }}</span
                ><svg
                  width="17"
                  height="17"
                  class="ico i-check"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linejoin="round"
                  stroke-linecap="round"
                >
                  <path d="m4 12 5 5L20 6" /></svg
              ></span>
              <span>{{ label }}</span>
            </button>
          </li>
        </ol>
        <div class="service-meta">
          <span id="service">search-api</span><span id="live-version">Demo · v2.3.1</span>
        </div>
      </div>
      <div class="agent-window">
        <div class="agent-bar">
          <span class="agent-sign"
            ><svg
              width="23"
              height="23"
              class="ico i-terminal"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linejoin="round"
              stroke-linecap="round"
            >
              <path d="m4 6 6 6-6 6m9 0h7" /></svg
          ></span>
          <h2>MCTL agent</h2>
          <span id="run-status" class="agent-status" role="status">Ready</span>
          <button id="reset" type="button" aria-label="Reset demo" title="Reset demo" disabled>
            <svg
              width="19"
              height="19"
              class="ico i-reset"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linejoin="round"
              stroke-linecap="round"
            >
              <path d="M3 10a9 9 0 1 1 2 8M3 4v6h6" />
            </svg>
          </button>
        </div>
        <div class="mobile-progress">
          <span id="step-name">Choose a sample prompt</span
          ><progress id="progress" value="0" max="6" aria-label="Release steps" />
        </div>
        <div id="composer">
          <div class="sample-title">Choose a prompt</div>
          <div class="segmented presets" role="group" aria-label="Sample prompt">
            <button
              v-for="(sample, i) of samples"
              :key="sample.service"
              type="button"
              :data-preset="i"
              :data-service="sample.service"
              :aria-pressed="i === 0"
            >
              {{ sample.name }}
            </button>
          </div>
          <div class="draft-prompt">
            <div id="prompts">
              <p v-for="(sample, i) of samples" :key="sample.service" :aria-hidden="i !== 0">
                {{ sample.prompt }}
              </p>
            </div>
            <button id="send-prompt" type="button" class="btn">
              Run demo
              <svg
                width="18"
                height="18"
                class="ico i-send"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linejoin="round"
                stroke-linecap="round"
              >
                <path d="m3 3 18 9-18 9 3-9-3-9Zm3 9h15" />
              </svg>
            </button>
          </div>
          <p class="simulation-note">
            <svg
              width="16"
              height="16"
              class="ico i-lock"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linejoin="round"
              stroke-linecap="round"
            >
              <rect x="4" y="10" width="16" height="11" rx="3" />
              <path d="M7 10V7a5 5 0 0 1 10 0v3M12 14v3" /></svg
            ><span>Local simulation. No live requests or deployments.</span>
          </p>
        </div>
        <div id="stream" hidden>
          <div class="log-body">
            <div
              id="log"
              tabindex="0"
              role="log"
              aria-live="polite"
              aria-relevant="additions"
              aria-label="Agent activity"
            />
            <button id="latest" type="button" class="btn secondary" hidden>
              <svg
                width="15"
                height="15"
                class="ico i-downArrow"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linejoin="round"
                stroke-linecap="round"
              >
                <path d="M12 4v16m-7-7 7 7 7-7" /></svg
              >Latest
            </button>
          </div>
          <div id="playback" class="controls-run">
            <button id="pause" type="button">
              <svg
                width="16"
                height="16"
                class="ico i-pause"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linejoin="round"
                stroke-linecap="round"
              >
                <path d="M8 5v14m8-14v14" stroke-width="3" /></svg
              ><span>Pause</span>
            </button>
            <button id="next" type="button">
              <svg
                width="16"
                height="16"
                class="ico i-next"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linejoin="round"
                stroke-linecap="round"
              >
                <path d="m6 5 10 7L6 19ZM19 5v14" /></svg
              >Next
            </button>
            <button
              id="speed"
              type="button"
              title="Change playback speed"
              aria-label="Playback speed 1×"
            >
              1×
            </button>
          </div>
          <div id="approval" class="controls-run" hidden>
            <button id="hold" class="btn secondary" type="button">Hold release</button>
            <button id="accept" class="btn" type="button">Approve 2.4.0</button>
          </div>
          <div id="finish" class="controls-run" hidden>
            <strong id="run-result" />
            <button id="again" type="button">
              <svg
                width="16"
                height="16"
                class="ico i-reset"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linejoin="round"
                stroke-linecap="round"
              >
                <path d="M3 10a9 9 0 1 1 2 8M3 4v6h6" /></svg
              >Start over
            </button>
          </div>
          <p id="next-step">
            <span>See what we’ve built.</span> <a class="inline" href="/#apps">Explore our apps →</a>
          </p>
        </div>
        <div id="preview-trigger" hidden>
          <button type="button" aria-haspopup="dialog" aria-controls="preview-dialog">
            <svg
              width="18"
              height="18"
              class="ico i-browser"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linejoin="round"
              stroke-linecap="round"
            >
              <rect x="2" y="4" width="20" height="16" rx="3" />
              <path d="M2 9h20M6 6.5h.2m2.8 0h.2" /></svg
            ><span>Open preview</span>
          </button>
        </div>
        <noscript>Enable JavaScript to play this simulation.</noscript>
      </div>
    </section>
    <dialog id="preview-dialog" aria-labelledby="preview-title" aria-describedby="preview-build">
      <div class="preview-top">
        <span class="preview-icon"
          ><svg
            width="22"
            height="22"
            class="ico i-browser"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linejoin="round"
            stroke-linecap="round"
          >
            <rect x="2" y="4" width="20" height="16" rx="3" />
            <path d="M2 9h20M6 6.5h.2m2.8 0h.2" /></svg
        ></span>
        <div>
          <h2 id="preview-title">Service preview</h2>
          <p id="preview-build" />
        </div>
        <button id="preview-close" type="button" autofocus aria-label="Close preview">
          <svg
            width="21"
            height="21"
            class="ico i-close"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linejoin="round"
            stroke-linecap="round"
          >
            <path d="M5 5l14 14M5 19 19 5" />
          </svg>
        </button>
      </div>
      <div class="preview-body">
        <form id="preview-form" method="dialog" autocomplete="off">
          <label id="preview-label" for="preview-input">Search the library</label>
          <div class="preview-field">
            <input
              id="preview-input"
              type="text"
              spellcheck="false"
              autocomplete="off"
              autocapitalize="off"
              required
              maxlength="60"
              pattern=".*\S.*"
            >
            <button type="submit" class="btn">
              <svg
                width="18"
                height="18"
                class="ico i-search"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linejoin="round"
                stroke-linecap="round"
              >
                <circle cx="10.5" cy="10.5" r="7" />
                <path d="M16 16l5 5" /></svg
              ><span id="preview-action">Search</span>
            </button>
          </div>
          <div class="preview-examples">
            <span>Try</span><button type="button" data-example="bug" /><button type="button" data-example="control" />
          </div>
        </form>
        <div id="preview-response" role="status" aria-atomic="true">
          <div id="preview-display" />
          <div class="preview-compare">
            <code id="preview-route" />
            <div><span>Current · 2.3.1</span><strong id="live-http" /></div>
            <div><span>Preview · 2.4.0</span><strong id="preview-http" /></div>
          </div>
        </div>
      </div>
      <div class="preview-bottom">
        <span
          ><svg
            width="15"
            height="15"
            class="ico i-lock"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linejoin="round"
            stroke-linecap="round"
          >
            <rect x="4" y="10" width="16" height="11" rx="3" />
            <path d="M7 10V7a5 5 0 0 1 10 0v3M12 14v3" /></svg
          >Local simulation</span
        >
        <button id="preview-return" class="btn secondary" type="button">Back to review</button>
      </div>
    </dialog>
    <details id="events" class="fold event-inspector">
      <summary>
        Execution trace · AG-UI <span id="event-count">0</span
        ><svg
          width="20"
          height="20"
          class="ico i-plus"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linejoin="round"
          stroke-linecap="round"
        >
          <path d="M4 12h16m-8-8v16" />
        </svg>
      </summary>
      <p>
        The demo creates events in this browser. MCP describes the calls the agent makes to MCTL. AG-UI
        carries the progress, tool results and approval request to the interface.
      </p>
      <pre id="event-log" tabindex="0" aria-label="Local AG-UI event log">
Run the demo to see events here.</pre
      >
      <a class="inline" href="https://docs.ag-ui.com/concepts/events">AG-UI event reference</a>
    </details>
  </div>
</template>
<style src="~/assets/approach.css"></style>
