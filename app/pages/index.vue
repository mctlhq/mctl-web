<script setup lang="ts">
const { t } = useI18n()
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
  <div class="ecosystem-home">
    <div class="ecosystem-field">
      <div class="base-container mctl-site-container mctl-site-hero mctl-site-hero--stacked">
        <div class="mctl-site-hero__text">
          <p class="mctl-site-hero__eyebrow">MCTL · Apps and platform</p>
          <h1 class="mctl-site-hero__title">One platform for AI apps<span>.</span></h1>
          <p id="audience" class="mctl-site-hero__lede">
            MCTL runs apps that connect AI assistants like Claude and ChatGPT to everyday services. Developers
            can deploy their own apps from GitHub once they have workspace access.
          </p>
          <div class="mctl-site-hero__actions">
            <a class="explore-apps" href="#apps">Explore apps</a>
            <a class="second" href="#features">See the platform</a>
          </div>
        </div>
      </div>
      <section id="apps" aria-labelledby="apps-title" tabindex="-1">
        <div class="base-container mctl-site-container">
          <h2 id="apps-title" class="ecosystem-over">Apps running on MCTL</h2>
          <p id="why-section" class="apps-intro">
            MCP (Model Context Protocol) is an open standard that lets AI assistants use tools in other apps.
            Connect an app and ask for what you need in plain language.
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
              <h3>Telegram MCP</h3>
              <p>
                Search chats, summarize threads and draft replies with this unofficial connector.
                <a class="client-link" href="https://tg.mctl.ai/docs#client-status">Supported clients</a>
              </p>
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
              <p>
                Use your AI assistant to adjust the volume, start a smart home routine or have a Yandex Station
                smart speaker read a message aloud.
              </p>
              <a class="ecosystem-out" href="https://alice.mctl.ai/en/">Explore Alice MCP</a>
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
              <p>
                Try scenario-based questions for seven AI courses, from Agentic AI Builder to AI Solutions
                Architect. Each answer cites the docs.
              </p>
              <a class="ecosystem-out" href="https://academy.mctl.ai/practice">Start practice</a>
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
              <p>
                See IT jobs ranked against your resume. Adjust the dashboard in plain English on the web or
                inside Claude or ChatGPT.
              </p>
              <a class="ecosystem-out" href="https://gm.mctl.ai/">Explore Job Feed</a>
            </BaseCard>
          </div>
        </div>
      </section>
    </div>
    <section id="features" tabindex="-1">
      <div class="base-container mctl-site-container">
        <span class="ecosystem-over">Platform</span>
        <h2 class="mctl-site-section__title">How apps run on MCTL</h2>
        <p class="platform-intro">
          The same platform that runs these apps can turn your GitHub project into a public service.
        </p>
        <div class="product">
          <div id="pricing" class="now">
            <span class="ecosystem-over">Available now{{ access.invitationOnly ? ' · By invitation' : '' }}</span>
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
            <p id="orchestration">
              Push a release tag to GitHub. Deploy it from the portal or ask your assistant via MCP. MCTL builds
              the app, syncs the release to Kubernetes and checks its health.
            </p>
            <p v-if="!access.workspace" class="access-note">
              To request access, describe your project and leave your email. We’ll review your request and reply
              by email. No sign-in required.
            </p>
            <div id="how-to-start" class="ecosystem-links">
              <a class="explore-apps" href="#request-access">{{
                !access.workspace ? 'Request an invitation' : 'Set up a workspace'
              }}</a>
              <a class="ecosystem-out" href="https://app.mctl.ai/">Open developer portal</a>
            </div>
            <div class="ecosystem-links">
              <a class="ecosystem-out" href="https://docs.mctl.ai/platform/architecture">Architecture</a>
              <a class="ecosystem-out" href="https://docs.mctl.ai/guides/deploy-first-app">Deploy your first app</a>
            </div>
            <details class="trace" open>
              <summary>Example deployment</summary>
              <BaseCard class="terminal">
                <div class="bar"><i />mctl / demo <small>Example</small></div>
                <code
                  ><b>$</b> git push origin 1.2.0<br ><small
                    >→ Deploy 1.2.0 via portal or MCP<br >→ Build and test the app<br >→ Sync to Kubernetes
                    via GitOps</small
                  ><br ><b>✓</b> GET /healthz · 200 OK</code
                >
              </BaseCard>
            </details>
          </div>
          <div class="research">
            <span class="ecosystem-over">Planned</span>
            <h3>Platform extensions</h3>
            <p>These features aren’t available yet. Scope and timing may change.</p>
            <div class="ecosystem-row">
              <strong>MCP Platform</strong><span>Host and manage your own MCP servers</span>
            </div>
            <div class="ecosystem-row">
              <strong>Agents / DevLoop</strong
              ><span>Run AI agents that propose, test and refine code changes</span>
            </div>
            <div class="ecosystem-row">
              <strong>Agent Connect</strong><span>Let your agent delegate a task to another user’s agent</span>
            </div>
            <div class="ecosystem-row">
              <strong>Workspace / Apps</strong><span>Bring your apps and dashboards into one workspace</span>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section id="approach" tabindex="-1">
      <div class="base-container mctl-site-container split">
        <div>
          <span class="ecosystem-over">The MCTL approach</span>
          <h2 class="mctl-site-section__title">Closed-loop Agentic Engineering</h2>
          <p>How MCTL approaches software delivery with AI agents and human oversight.</p>
          <p class="motto">
            <span>Governed execution<b>.</b></span> <span>Verified outcomes<b>.</b></span>
            <span>Continuous improvement<b>.</b></span>
          </p>
          <h3 class="case-title">Example · Preventing duplicate notifications</h3>
          <ol class="cycle">
            <li><strong>Specify</strong><span>Each event should trigger exactly one notification.</span></li>
            <li><strong>Execute</strong><span>Deploy the notification service to a test environment.</span></li>
            <li>
              <strong>Observe</strong><span>Some users receive two notifications for the same event.</span>
            </li>
            <li><strong>Evaluate</strong><span>A retry processes the same event twice.</span></li>
            <li>
              <strong>Improve</strong
              ><span
                >An agent suggests tracking event IDs to skip duplicates. A reviewer approves the fix.</span
              >
            </li>
            <li>
              <strong>Verify</strong
              ><span>Replay the event twice. Confirm that the user receives one notification.</span>
            </li>
          </ol>
        </div>
        <figure class="loop-figure">
          <svg
            aria-label="Specify, execute, observe, evaluate, improve and verify. A human reviewer checks the evidence against the release policy."
            class="ring"
            fill="none"
            role="img"
            viewBox="0 0 500 430"
          >
            <circle cx="250" cy="215" r="122" stroke="var(--surface-line-strong)" stroke-dasharray="2 6" />
            <path d="M307.06 70.88 A155 155 0 0 1 346.28 93.53" stroke="var(--accent)" stroke-width="1.8" />
            <path
              d="M-6 -5L3 0 -6 5"
              stroke="var(--accent)"
              stroke-width="2.5"
              transform="translate(327.5 80.77) rotate(30)"
            />
            <g transform="translate(250 60)">
              <rect
                fill="var(--surface-card)"
                height="38"
                rx="6"
                stroke="var(--surface-control-border)"
                width="114"
                x="-57"
                y="-19"
              />
              <text y="6">SPECIFY</text>
            </g>
            <path d="M403.34 192.36 A155 155 0 0 1 403.34 237.64" stroke="var(--accent)" stroke-width="1.8" />
            <path
              d="M-6 -5L3 0 -6 5"
              stroke="var(--accent)"
              stroke-width="2.5"
              transform="translate(405 215) rotate(90)"
            />
            <g transform="translate(384.23 137.5)">
              <rect
                fill="var(--surface-card)"
                height="38"
                rx="6"
                stroke="var(--surface-control-border)"
                width="114"
                x="-57"
                y="-19"
              />
              <text y="6">EXECUTE</text>
            </g>
            <path d="M346.28 336.47 A155 155 0 0 1 307.06 359.12" stroke="var(--accent)" stroke-width="1.8" />
            <path
              d="M-6 -5L3 0 -6 5"
              stroke="var(--accent)"
              stroke-width="2.5"
              transform="translate(327.5 349.23) rotate(150)"
            />
            <g transform="translate(384.23 292.5)">
              <rect
                fill="var(--surface-card)"
                height="38"
                rx="6"
                stroke="var(--surface-control-border)"
                width="114"
                x="-57"
                y="-19"
              />
              <text y="6">OBSERVE</text>
            </g>
            <path d="M192.94 359.12 A155 155 0 0 1 153.72 336.47" stroke="var(--accent)" stroke-width="1.8" />
            <path
              d="M-6 -5L3 0 -6 5"
              stroke="var(--accent)"
              stroke-width="2.5"
              transform="translate(172.5 349.23) rotate(210)"
            />
            <g transform="translate(250 370)">
              <rect
                fill="var(--surface-card)"
                height="38"
                rx="6"
                stroke="var(--surface-control-border)"
                width="114"
                x="-57"
                y="-19"
              />
              <text y="6">EVALUATE</text>
            </g>
            <path d="M96.66 237.64 A155 155 0 0 1 96.66 192.36" stroke="var(--accent)" stroke-width="1.8" />
            <path
              d="M-6 -5L3 0 -6 5"
              stroke="var(--accent)"
              stroke-width="2.5"
              transform="translate(95 215) rotate(270)"
            />
            <g transform="translate(115.77 292.5)">
              <rect
                fill="var(--surface-card)"
                height="38"
                rx="6"
                stroke="var(--surface-control-border)"
                width="114"
                x="-57"
                y="-19"
              />
              <text y="6">IMPROVE</text>
            </g>
            <path d="M153.72 93.53 A155 155 0 0 1 192.94 70.88" stroke="var(--accent)" stroke-width="1.8" />
            <path
              d="M-6 -5L3 0 -6 5"
              stroke="var(--accent)"
              stroke-width="2.5"
              transform="translate(172.5 80.77) rotate(330)"
            />
            <g transform="translate(115.77 137.5)">
              <rect
                fill="var(--surface-card)"
                height="38"
                rx="6"
                stroke="var(--surface-control-border)"
                width="114"
                x="-57"
                y="-19"
              />
              <text y="6">VERIFY</text>
            </g>
            <text class="mark" x="250" y="203">MCTL</text>
            <text x="250" y="232">Evidence · Policy</text>
            <text x="250" y="255">Human governance</text>
          </svg>
          <figcaption>
            Logs and test results provide evidence. Under the release policy, a human reviewer decides whether
            to ship.
          </figcaption>
        </figure>
      </div>
    </section>
    <RequestAccessSection @entry-change="access = $event" />
    <ContactSection />
  </div>
</template>
