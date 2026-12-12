<script setup lang="ts">
const { t } = useI18n()
useSeoMeta({
  title: () => t('approach.meta_title'),
  ogTitle: () => t('approach.meta_title'),
  twitterTitle: () => t('approach.meta_title'),
  description: () => t('approach.meta_description'),
  ogDescription: () => t('approach.meta_description'),
  twitterDescription: () => t('approach.meta_description'),
})
</script>

<template>
  <div class="landing ecosystem-field">
    <section aria-labelledby="method-title">
      <div class="base-container mctl-site-container split">
        <div>
          <span class="ecosystem-over">{{ t('approach.label') }}</span>
          <h1 id="method-title" class="mctl-site-section__title">
            <span>{{ t('approach.prefix') }}</span> {{ t('approach.title') }}
          </h1>
          <p class="method-description">{{ t('approach.intro') }}</p>
          <h2 class="case-title">{{ t('approach.case') }}</h2>
          <ol class="cycle">
            <li>
              <strong>{{ t('approach.specify') }}</strong
              ><span>{{ t('approach.specify_detail') }}</span>
            </li>
            <li>
              <strong>{{ t('approach.execute') }}</strong
              ><span>{{ t('approach.execute_detail') }}</span>
            </li>
            <li>
              <strong>{{ t('approach.observe') }}</strong
              ><span>{{ t('approach.observe_detail') }}</span>
            </li>
            <li>
              <strong>{{ t('approach.evaluate') }}</strong
              ><span>{{ t('approach.evaluate_detail') }}</span>
            </li>
            <li>
              <strong>{{ t('approach.improve') }}</strong
              ><span>{{ t('approach.improve_detail') }}</span>
            </li>
            <li>
              <strong>{{ t('approach.verify') }}</strong
              ><span>{{ t('approach.verify_detail') }}</span>
            </li>
          </ol>
        </div>
        <figure class="loop-figure">
          <svg :aria-label="t('approach.diagram')" class="ring" fill="none" role="img" viewBox="0 0 500 430">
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
              <text y="6">{{ t('approach.specify').toUpperCase() }}</text>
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
              <text y="6">{{ t('approach.execute').toUpperCase() }}</text>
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
              <text y="6">{{ t('approach.observe').toUpperCase() }}</text>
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
              <text y="6">{{ t('approach.evaluate').toUpperCase() }}</text>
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
              <text y="6">{{ t('approach.improve').toUpperCase() }}</text>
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
              <text y="6">{{ t('approach.verify').toUpperCase() }}</text>
            </g>
            <text class="mark" x="250" y="203">MCTL</text>
            <text x="250" y="232">{{ t('approach.evidence') }}</text>
            <text x="250" y="255">{{ t('approach.review') }}</text>
          </svg>
          <figcaption>{{ t('approach.caption') }}</figcaption>
        </figure>
      </div>
    </section>
  </div>
</template>
