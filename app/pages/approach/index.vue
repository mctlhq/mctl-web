<script setup lang="ts">
useSeoMeta({
  title: 'MCTL — Closed-loop Agentic Engineering',
  ogTitle: 'MCTL — Closed-loop Agentic Engineering',
  twitterTitle: 'MCTL — Closed-loop Agentic Engineering',
  description: 'Follow a duplicate notification bug from the first test to a verified fix in six steps.',
  ogDescription: 'Follow a duplicate notification bug from the first test to a verified fix in six steps.',
  twitterDescription:
    'Follow a duplicate notification bug from the first test to a verified fix in six steps.',
})
</script>

<template>
  <div class="landing ecosystem-field">
    <section aria-labelledby="method-title">
      <div class="base-container mctl-site-container split">
        <div>
          <span class="ecosystem-over">The MCTL approach</span>
          <h1 id="method-title" class="mctl-site-section__title">
            <span>Closed-loop</span> Agentic Engineering
          </h1>
          <p class="method-description">
            Start with the expected result. Test the change, investigate what went wrong and verify the fix
            against the original goal.
          </p>
          <h2 class="case-title">Example · Preventing duplicate notifications</h2>
          <ol class="cycle">
            <li><strong>Specify</strong><span>Each event should trigger exactly one notification.</span></li>
            <li>
              <strong>Execute</strong><span>Deploy the notification service to a test environment.</span>
            </li>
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
  </div>
</template>
