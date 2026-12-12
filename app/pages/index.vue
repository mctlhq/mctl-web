<script setup lang="ts">
const { t } = useI18n()
// Preserve links from older notification messages and bookmarks.
const route = useRoute()
onMounted(() => {
  watch(() => route.hash, (hash) => {
    if (hash === '#contact') window.location.replace('/contact/')
  }, { immediate: true })
})
// The form owns invitation eligibility, including provider and session changes.
const access = ref({ invitationOnly: true, workspace: false })

useHead({
  title: computed(() => t('meta.title')),
  meta: [
    { name: 'description', content: computed(() => t('meta.description')) },
    { property: 'og:title', content: computed(() => t('meta.og_title')) },
    { property: 'og:description', content: computed(() => t('meta.og_description')) },
    { name: 'twitter:title', content: computed(() => t('meta.tw_title')) },
    { name: 'twitter:description', content: computed(() => t('meta.tw_description')) },
  ],
})
</script>

<template>
  <div class="ecosystem-home landing">
    <div class="ecosystem-field">
      <div class="base-container mctl-site-container mctl-site-hero mctl-site-hero--stacked">
        <div class="mctl-site-hero__text">
          <h1 class="mctl-site-hero__title">A platform for AI apps<span>.</span></h1>
          <p id="audience" class="mctl-site-hero__lede">{{ t('meta.description') }}</p>
          <div class="mctl-site-hero__actions">
            <a class="explore-apps" href="#apps">Use an app</a>
            <a class="second" href="#features">Deploy your own</a>
          </div>
        </div>
      </div>
      <section id="apps" aria-labelledby="apps-title" tabindex="-1">
        <div class="base-container mctl-site-container">
          <h2 id="apps-title" class="mctl-site-section__title">Apps on MCTL</h2>
          <p id="why-section" class="apps-intro">
            Connect an app to your assistant over MCP (Model Context Protocol) and ask in plain language.
          </p>
          <div class="apps-grid">
            <BaseCard role="article">
              <svg
                aria-hidden="true"
                fill="none"
                height="22"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.65"
                viewBox="0 0 24 24"
                width="22"
              >
                <path d="M2 11l20-8-5 18-6-6-3 3v-5z M8 13 18 7" />
              </svg>
              <h3>Telegram MCP <span class="beta">Unofficial</span></h3>
              <p>Search chats, summarize threads, draft replies.</p>
              <a class="ecosystem-out" href="https://tg.mctl.ai/">Explore Telegram MCP</a>
            </BaseCard>
            <BaseCard role="article">
              <svg
                aria-hidden="true"
                fill="none"
                height="22"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.65"
                viewBox="0 0 24 24"
                width="22"
              >
                <path d="M3 10v4 M8 6v12 M13 2v20 M18 6v12 M23 10v4" />
              </svg>
              <h3>Alice MCP <span class="beta">Beta</span></h3>
              <p>Control a Yandex Station speaker and smart home routines.</p>
              <a class="ecosystem-out" href="https://alice.mctl.ai/en/">Explore Alice MCP</a>
            </BaseCard>
            <BaseCard role="article">
              <svg
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.65"
                viewBox="0 0 24 24"
                width="22"
                height="22"
              >
                <rect x="2" y="7" width="20" height="14" rx="2" />
                <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M2 12a24 24 0 0 0 20 0M12 12v3" />
              </svg>
              <h3>Job Feed <span class="beta">Concept demo</span></h3>
              <p>IT jobs ranked against your resume.</p>
              <a class="ecosystem-out" href="https://gm.mctl.ai/">Explore Job Feed</a>
            </BaseCard>
            <BaseCard role="article">
              <svg
                aria-hidden="true"
                fill="none"
                height="22"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.65"
                viewBox="0 0 24 24"
                width="22"
              >
                <path d="M2 8l10-5 10 5-10 5z M6 11v6l6 3 6-3v-6 M22 9v7" />
              </svg>
              <h3>MCTL Academy</h3>
              <p>Practice questions for seven AI courses. Answers cite the docs.</p>
              <a class="ecosystem-out" href="https://academy.mctl.ai/practice">Start practice</a>
            </BaseCard>
          </div>
        </div>
      </section>
    </div>
    <section id="features" tabindex="-1">
      <div class="base-container mctl-site-container">
        <span class="ecosystem-over">Platform</span>
        <h2 class="mctl-site-section__title">Deploy your own app</h2>
        <p class="platform-intro">
          The same platform that runs these apps can turn your GitHub project into a public service.
        </p>
        <div class="product">
          <div id="pricing" class="now">
            <div class="deploy-actions">
              <span class="ecosystem-over"
                >Available now{{ access.invitationOnly ? ' · By invitation' : '' }}</span
              >
              <svg
                aria-hidden="true"
                fill="none"
                height="22"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.65"
                viewBox="0 0 24 24"
                width="22"
              >
                <path d="M12 2l9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10" />
              </svg>
              <h3 id="tech-stack">Kubernetes Platform</h3>
              <div id="how-to-start" class="ecosystem-links">
                <a class="explore-apps" href="#request-access">{{
                  !access.workspace ? 'Request an invitation' : 'Set up a workspace'
                }}</a>
                <a class="ecosystem-out" href="https://docs.mctl.ai/guides/deploy-first-app">Deploy guide</a>
              </div>
            </div>
            <div id="orchestration" class="trace" role="group" aria-label="Example deployment">
              <BaseCard class="terminal">
                <div class="bar"><i />mctl / demo <small>Example</small></div>
                <code
                  ><b>$</b> git push origin 1.2.0<br ><small
                    >→ Deploy 1.2.0 via portal or MCP<br >→ Build and test the app<br >→ Sync to Kubernetes
                    via GitOps</small
                  ><br ><b>✓</b> GET /healthz · 200 OK</code
                >
              </BaseCard>
            </div>
          </div>
        </div>
        <p class="planned">
          <span class="ecosystem-over">Planned, subject to change:</span> MCP hosting · AI coding agents ·
          agent delegation · shared workspace for apps and dashboards
        </p>
      </div>
    </section>
    <section id="approach" tabindex="-1">
      <div class="base-container mctl-site-container approach-intro">
        <span class="ecosystem-over">The MCTL approach</span>
        <h2 class="mctl-site-section__title">How changes reach production</h2>
        <p>
          AI agents can suggest fixes. A human reviewer checks test results and logs before deciding what
          ships.
        </p>
        <a href="/approach/">Read the approach <span aria-hidden="true">→</span></a>
      </div>
    </section>
    <RequestAccessSection @entry-change="access = $event" />
  </div>
</template>
