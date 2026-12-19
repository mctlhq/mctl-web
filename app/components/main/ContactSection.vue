<script setup lang="ts">
import { useMounted } from '@vueuse/core'
import { contactTopic } from '~/lib/contactTopic'

const { t } = useI18n()
const route = useRoute()
// The shared static /contact/ page is generated without a query string.
const mounted = useMounted()
const topic = computed(() => mounted.value ? contactTopic(route.query.app) : undefined)

function removeTopic() {
  const query = { ...route.query }
  delete query.app
  return navigateTo({ path: route.path, query, hash: route.hash }, { replace: true })
}
</script>

<template>
  <BaseSection
    id="contact"
    class="contact-section"
    band
  >
    <h1 class="mctl-site-section__title">{{ t('contact.title') }}</h1>
    <p class="contact-section__intro mctl-site-section__lede" aria-live="polite">
      <button
        v-if="topic"
        type="button"
        class="contact-section__topic"
        :aria-label="`${topic.label}. Remove this topic from your message`"
        @click="removeTopic"
      >
        <ServiceMark :service="topic.id" />
        {{ topic.label }}
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M3 3l8 8M3 11l8-8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
        </svg>
      </button>
      <template v-else>{{ t('contact.intro') }}</template>
    </p>
    <ContactForm :topic="topic" class="contact-section__form mctl-site-section__narrow" />
  </BaseSection>
</template>

<style lang="scss" scoped>
.contact-section {
  --accent: var(--ink);
  --color-accent: var(--accent);
  --control-focus-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 20%, transparent);

  &__intro {
    margin-bottom: 48px;
  }

  &__topic {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    vertical-align: middle;
    padding: 6px 12px;
    border: 1px solid var(--edge);
    border-radius: 2rem;
    background: var(--card);
    color: var(--ink);
    font-size: .9rem;
    line-height: 1.25;
    font-weight: 500;

    .service-mark {
      width: 18px;
      height: 18px;
      color: inherit;
    }

    &:hover {
      background: var(--soft);
      border-color: var(--muted);
    }

    @media (pointer: coarse) {
      &::after {
        content: '';
        position: absolute;
        inset: -7px 0;
      }
    }
  }
}
</style>

<style scoped>
:global(.app .main:has(> #contact)) {
  display: flex;
  flex-direction: column;
  justify-content: center;
}
#contact {
  --control-bg: var(--mx-card);
}
#contact h1 {
  font-family: var(--mx-display);
  font-weight: 450;
  letter-spacing: -0.045em;
}
@media (max-width: 730px), (max-height: 1200px) {
  #contact {
    padding-block: clamp(8px, 10dvh - 50px, 44px);
    --space: clamp(6px, 8dvh - 38px, 28px);
  }
  #contact :deep(.base-container) { padding-inline: var(--site-gutter, 5%) }
  #contact h1, #contact .contact-section__intro { text-align: center }
  #contact h1 { margin: 0 0 6px; font-size: clamp(1.5rem, 4dvh, 2rem) }
  #contact .contact-section__intro { margin-block: 0 var(--space); line-height: 1.35; font-size: .94rem }
  #contact :deep(.base-form-field) { margin-bottom: var(--space) }
  #contact :deep(label) { padding-bottom: 3px; line-height: 1.25 }
  #contact :deep(input), #contact :deep(textarea) {
    display: block;
    padding: 9px 12px;
    min-height: 44px;
    font-size: 16px;
  }
  #contact :deep(textarea) { height: clamp(68px, 52dvh - 220px, 260px); resize: vertical }
  #contact :deep(.form-notice) { margin: 0 0 var(--space); border: 0; padding: 0; font-size: .875rem; line-height: 1.35 }
  #contact :deep(.form-notice p), #contact :deep(.contact-form__turnstile) { margin: 0 }
  #contact :deep(.base-button) { padding-block: 10px; min-height: 44px }
}
@media (min-width: 731px) and (max-height: 1200px) {
  #contact { --space: clamp(6px, 6dvh - 28px, 24px) }
  #contact :deep(textarea) { height: clamp(68px, 50dvh - 255px, 245px) }
}
@media (max-width: 730px) {
  #contact { padding-bottom: max(12px, env(safe-area-inset-bottom)) }
  #contact, #contact :deep(.base-container), #contact :deep(.contact-form),
  #contact :deep(.base-form-field:has(textarea)), #contact :deep(.base-textarea) {
    display: flex;
    flex-direction: column;
    flex: 1 0 auto;
  }
  #contact :deep(.contact-form) { width: 100% }
  #contact :deep(textarea) { flex: 1 0 auto; height: 68px; max-height: 36dvh }
}
@media (min-width: 731px) and (max-height: 540px) {
  #contact :deep(.contact-form) {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 20px;
  }
  #contact :deep(.base-form-field:has(textarea)) { grid-area: 1 / 2 / 3 / 3 }
  #contact :deep(textarea) { height: 117px }
  #contact :deep(.form-notice) { align-self: center; margin: 0 }
  #contact :deep(.base-form__footer) { grid-area: 3 / 2 }
  #contact :deep(.contact-form__turnstile), #contact :deep(.contact-form > [role]) { grid-column: 1 / -1 }
}
</style>
