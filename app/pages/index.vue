<script setup lang="ts">
const title = 'Apps for Claude and ChatGPT · MCTL'
const description =
  'Use MCTL to catch up on Telegram, control your smart home, find IT jobs or study for an AI exam. Deploy your own service from GitHub by invitation.'
useSeoMeta({
  title,
  ogTitle: title,
  twitterTitle: title,
  description,
  ogDescription: description,
  twitterDescription: description,
})
const help = useTemplateRef<HTMLDialogElement>('help')
const route = useRoute()
const router = useRouter()
// Preserve bookmarks from the former single-page site without forwarding credentials.
const destinations = new Map([
  ['#contact', '/contact/'],
  ['#request-access', '/platform/#request-access'],
  ['#features', '/platform/'],
  ['#pricing', '/platform/'],
  ['#tech-stack', '/platform/'],
  ['#orchestration', '/platform/'],
  ['#how-to-start', '/platform/'],
  ['#approach', '/approach/'],
  ['#why-section', '/#apps'],
  ['#audience', '/#apps'],
])
const destinationLabels = new Map([
  ['/contact/', 'Contact MCTL'],
  ['/platform/#request-access', 'Request an invitation'],
  ['/platform/', 'Explore the platform'],
  ['/approach/', 'See the approach'],
  ['/#apps', 'Browse apps'],
])
onMounted(() => {
  watch(
    () => route.hash,
    (hash) => {
      const destination = destinations.get(hash)
      if (route.path === '/' && destination) void router.replace(destination)
    },
    { immediate: true },
  )
})
</script>
<template>
  <div class="apps-home">
    <div class="wrap">
      <noscript>
        <div v-for="[hash, url] in destinations" :id="hash.slice(1)" :key="hash" class="legacy-link">
          This section has moved.
          <a class="inline" :href="url">{{ destinationLabels.get(url) }}</a>
        </div>
      </noscript>
      <section class="app-hero">
        <div>
          <h1>Apps for Claude <br >and ChatGPT<span class="period">.</span></h1>
          <p class="lead">
            Use MCTL to catch up on Telegram, control your smart home, find IT jobs or study for an AI exam.
          </p>
        </div>
        <EcosystemDiagram />
      </section>
      <section id="apps" class="collection" aria-labelledby="directory-title">
        <div class="row-title">
          <h2 id="directory-title">Explore the apps</h2>
          <button id="explain" type="button" aria-haspopup="dialog" @click="help?.showModal()">
            <svg
              width="18"
              height="18"
              class="ico i-help"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linejoin="round"
              stroke-linecap="round"
            >
              <circle cx="12" cy="12" r="9.5" />
              <path d="M9 9a3 3 0 1 1 4.5 2.6Q12 12.5 12 14m0 3h.01" /></svg
            >What is MCP?
          </button>
        </div>
        <div class="cards">
          <a class="appcard" href="https://tg.mctl.ai/"
            ><div class="art">
              <span class="glyph tg"
                ><svg
                  width="28"
                  height="28"
                  class="ico i-tg"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linejoin="round"
                  stroke-linecap="round"
                >
                  <path
                    d="M21.8 3.2c-.4-.3-1-.2-1.8.1L2.9 10.1c-1.3.5-1.2 1.3-.2 1.6l4.5 1.4 10.6-6.6c.5-.3.9-.1.5.3l-8.6 7.8-.3 4.5c.5 0 .7-.2 1-.5l2.2-2.2 4.5 3.3c.9.6 1.6.3 1.8-.9l3.2-14.2q.2-1-.3-1.4Z"
                    stroke="none"
                    fill="currentColor"
                  /></svg></span
              ><span class="status">Unofficial</span>
            </div>
            <h3>Telegram</h3>
            <p>Search your chats, catch up on a thread or draft a reply.</p>
            <span class="go">Connect Telegram</span></a
          ><a class="appcard" href="https://alice.mctl.ai/en/"
            ><div class="art">
              <span class="glyph alice"
                ><svg
                  width="28"
                  height="28"
                  class="ico i-alice"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linejoin="round"
                  stroke-linecap="round"
                >
                  <path d="M2 10v4m5-8v12m5-15v18m5-15v12m5-8v4" stroke-width="2.6" /></svg></span
              ><span class="status">Beta</span>
            </div>
            <h3>Alice</h3>
            <p>Control your Yandex Station and run smart home routines.</p>
            <span class="go">Set up Alice</span></a
          ><a class="appcard" href="https://gm.mctl.ai/"
            ><div class="art">
              <span class="glyph gm"
                ><svg
                  width="28"
                  height="28"
                  class="ico i-gm"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linejoin="round"
                  stroke-linecap="round"
                >
                  <rect x="2" y="6.8" width="20" height="14.2" rx="2.8" />
                  <path d="M8 6.8V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1.8M2 11q10 5 20 0m-10 1.5v3" /></svg></span
              ><span class="status">Demo</span>
            </div>
            <h3>Job Feed</h3>
            <p>Compare IT jobs with your skills and location preferences.</p>
            <span class="go">Browse jobs</span></a
          ><a class="appcard" href="https://academy.mctl.ai/"
            ><div class="art">
              <span class="glyph academy"
                ><svg
                  width="28"
                  height="28"
                  class="ico i-academy"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linejoin="round"
                  stroke-linecap="round"
                >
                  <path d="m1 9 11-5 11 5-11 5ZM5.5 11.3V17q6.5 5 13 0v-5.7M22.6 9v7" /></svg
              ></span>
            </div>
            <h3>Academy</h3>
            <p>Practice for AI certifications with questions that cite their sources.</p>
            <span class="go">Start practicing</span></a
          >
        </div>
      </section>
      <section class="developer">
        <div class="devicon">
          <svg
            width="32"
            height="32"
            class="ico i-layers"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linejoin="round"
            stroke-linecap="round"
          >
            <path d="m2 7 10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5" />
          </svg>
        </div>
        <div>
          <h2>Build on MCTL</h2>
          <p>Run a GitHub project on our Kubernetes platform. Access is by invitation.</p>
        </div>
        <a class="btn secondary" href="/platform/">Explore the platform</a>
      </section>
    </div>
    <dialog ref="help" aria-labelledby="mcp-title">
      <div class="row-title">
        <h2 id="mcp-title">What is MCP?</h2>
        <button class="dismiss" type="button" aria-label="Close" @click="help?.close()">
          <svg
            width="22"
            height="22"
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
      <p>
        Model Context Protocol (MCP) lets an AI assistant use tools from another app. For example, Claude can
        search a Telegram chat you’ve connected.
      </p>
      <p>
        Choose an app, copy its MCP address and add it to your assistant. Review the permissions before you
        connect. Job Feed and Academy also work in a browser.
      </p>
      <a class="inline" href="https://docs.mctl.ai/mcp/connecting">Platform connection guide</a>
    </dialog>
  </div>
</template>
