<script setup lang="ts">
import { useForm } from 'vee-validate';
import * as yup from 'yup';

import type { ContactFormData } from '@/types';
import { contactPrefix, type ContactTopic } from '~/lib/contactTopic';

const props = defineProps<{ topic?: ContactTopic }>();
const { t, locale } = useI18n();
const runtimeConfig = useRuntimeConfig();

const prefix = computed(() => contactPrefix(props.topic));
const schema = computed(() => yup.object({
  name: yup.string().required().max(50),
  email: yup.string().required().email(),
  // Validate the user's own text against the Worker's minimum before adding the topic.
  message: yup.string().trim().required(t('validation.required'))
    .min(10, 'Enter at least 10 characters.')
    .max(500 - prefix.value.length, 'Use at most ${max} characters.'),
}));

const { defineField, errors, handleSubmit, resetForm } = useForm<ContactFormData>({ validationSchema: schema });

const [name, nameProps] = defineField('name');
const [email, emailProps] = defineField('email');
const [message, messageProps] = defineField('message');

const { submitContactForm, isLoading, error } = useContactForm();

const turnstileEl = ref<HTMLElement | null>(null);
const {
  token: turnstileToken,
  state: turnstileState,
  missingTokenMessageKey,
  render: renderTurnstile,
  reset: resetTurnstile,
} = useTurnstile();

const turnstileStatus = ref<string | null>(null);
const sent = ref(false);

// The submit error, the verification message and the confirmation share one
// status slot, so a stale "complete the challenge" line cannot sit next to a
// fresh API error, and an old confirmation cannot outlive a new attempt.
const formStatus = computed(() => {
  if (turnstileStatus.value) return { message: turnstileStatus.value, type: 'error' as const };
  if (error.value) return { message: error.value.message, type: 'error' as const };
  if (sent.value) return { message: t('js.contact.success'), type: 'success' as const };
  return null;
});

onMounted(() => {
  if (turnstileEl.value) {
    renderTurnstile(turnstileEl.value, runtimeConfig.public.turnstileSiteKey, locale.value);
  }
});

// The confirmation describes the message that was just sent. It goes away as
// soon as the user starts a new one (any field becomes non-empty; resetForm
// itself empties them, so it does not clear the banner it precedes) or tries
// to submit the empty form.
watch(
  () => [name.value, email.value, message.value],
  (values) => {
    if (values.some(Boolean)) sent.value = false;
  },
);

// A verification message describes a missing token; once one arrives (the
// invisible challenge finished, or an expired one refreshed itself) the
// message is stale.
watch(turnstileToken, (value) => {
  if (value) turnstileStatus.value = null;
});

function onRetryTurnstile() {
  turnstileStatus.value = null;
  resetTurnstile();
}

const onSubmit = handleSubmit(async (formData) => {
  // Gate, don't replace: existing validation/submit logic is unchanged,
  // this just requires a Turnstile token before calling the API.
  // Say so rather than returning silently — the token is absent whenever the
  // widget is still loading, has expired, or errored, and a submit button
  // that does nothing at all is indistinguishable from a broken form.
  if (!turnstileToken.value) {
    // Distinguish "still verifying" from "it will never load". Expired and
    // failed challenges are explained by BaseTurnstileNotice, so the status
    // line stays empty for them instead of contradicting it.
    const key = missingTokenMessageKey();
    turnstileStatus.value = key ? t(key) : null;
    return;
  }

  turnstileStatus.value = null;
  sent.value = false;

  try {
    const ok = await submitContactForm(
      { ...formData, message: prefix.value + formData.message, turnstile_token: turnstileToken.value },
      { failed: t('js.contact.send_failed'), network: t('js.contact.network_error') },
    );
    if (ok) {
      // Clear only after the Worker accepted the message; on any failure the
      // user's text stays in place for another attempt.
      resetForm();
      sent.value = true;
    }
  } finally {
    // Turnstile tokens are single-use; siteverify consumes one on success
    // too, and this form stays mounted after a successful send, so the
    // widget must reset after every attempt that may have reached
    // siteverify — not only on failure.
    resetTurnstile();
  }
}, () => {
  sent.value = false;
});
</script>

<template>
  <BaseForm
    :submit-text="t('contact.submit')"
    :is-loading="isLoading"
    :status="formStatus"
    class="contact-form"
    @submit="onSubmit"
  >
    <BaseFormField
      id="user-name"
      v-model.trim="name"
      v-bind="nameProps"
      :label="t('contact.label.name')"
      :placeholder="t('contact.placeholder.name')"
      :error="errors.name"
    />

    <BaseFormField
      id="user-email"
      v-model.trim="email"
      v-bind="emailProps"
      :label="t('contact.label.email')"
      :placeholder="t('contact.placeholder.email')"
      :error="errors.email"
    />

    <BaseFormField
      id="user-message"
      :label="t('contact.label.message')"
      :error="errors.message"
    >
      <BaseTextarea
        id="user-message"
        v-model.trim="message"
        v-bind="messageProps"
        :placeholder="topic ? `How can we help with ${topic.name}?` : t('contact.placeholder.message')"
      />
    </BaseFormField>

    <div class="form-notice">
      <p>
        {{ t('contact.privacy') }}
        <a href="/privacy/" target="_blank" rel="noopener noreferrer">
          {{ t('footer.privacy') }} <DayArrow direction="external" />
        </a>
      </p>
    </div>
    <div ref="turnstileEl" class="contact-form__turnstile" />
    <BaseTurnstileNotice
      :state="turnstileState"
      @retry="onRetryTurnstile"
    />
  </BaseForm>
</template>

<style lang="scss" scoped>
.contact-form {
  .form-notice p {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0 0.5rem;
    margin: 0;
  }

  .form-notice a { gap: 0.2em }

  &__turnstile {
    margin-top: 16px;
  }
}
</style>
