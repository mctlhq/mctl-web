<script lang="ts" setup>
import { invitationEntryView, shouldStartInvitedLogin } from '~/lib/invitationRequest';
import { SIGN_IN_ERROR_KEYS, sessionIdentity } from '~/lib/zitadelSession';

import GithubAuth from './GithubAuth.vue';

const runtimeConfig = useRuntimeConfig();
// Unknown public configuration stays on the invitation path. UI choices do not
// authorize provisioning; the Worker and identity hook remain authoritative.
const invitationOnly = ref(true);
const emit = defineEmits<{
  entryChange: [view: { invitationOnly: boolean; workspace: boolean }];
}>();
const entry = ref<'default' | 'invitation' | 'workspace'>('default');

onMounted(async () => {
  try {
    const response = await fetch(apiUrl('/signup-status'), { cache: 'no-store', credentials: 'omit' });
    const body = response.ok ? await response.json() : null;
    if (typeof body?.invitationOnly === 'boolean') invitationOnly.value = body.invitationOnly;
  } catch { /* Keep the invitation entry when public status is unavailable. */ }
});

const props = defineProps<{ platformCompact?: boolean }>();

const { t } = useI18n();

const { profile, authData, errorCode, logout, isAuth } = useAuth();

// `?auth_flow=zitadel` (C1b): the same badge and form, fed by the Worker's
// session instead of the legacy identity. The legacy path below is unchanged.
const session = useSession();
const zitadel = computed(() => session.flow.value === 'zitadel');
const authError = ref<string | null>(null);
const entryView = computed(() => invitationEntryView({
  entry: entry.value, invitationOnly: invitationOnly.value,
  flow: zitadel.value ? 'zitadel' : 'legacy', signedIn: session.signedIn.value,
  canRequestWorkspace: session.canRequestWorkspace.value,
  legacySignedIn: isAuth.value, authError: !!authError.value,
}));
const workspaceForm = computed(() => entryView.value.workspace);
onMounted(() => {
  watch([invitationOnly, workspaceForm], ([only, workspace]) => {
    emit('entryChange', { invitationOnly: only, workspace });
  }, { immediate: true });
});
const badgeUser = computed(() => (zitadel.value ? session.profile.value : profile.value));
// The first session read establishes the identity without remounting a draft
// typed while that read was pending. Only a later observed account change
// resets the form and its account-specific acceptance receipt.
const formRevision = ref(0);
let observedIdentity: string | undefined;
watch(() => {
  if (zitadel.value && session.status.value !== 'ready') return undefined;
  return zitadel.value
    ? `zitadel:${sessionIdentity(session.view.value)}`
    : `legacy:${authData.value?.id || authData.value?.login || 'anonymous'}`;
}, (identity) => {
  if (identity === undefined) return;
  if (observedIdentity !== undefined && identity !== observedIdentity) formRevision.value++;
  observedIdentity = identity;
}, { immediate: true });
// The badge stays mounted (the prerendered HTML has it, and the hydrating
// render must match) but is hidden, keeping its height, until the session
// answer arrives, so a signed-in visitor does not see "Sign in" first.
const mounted = ref(false);
onMounted(() => {
  mounted.value = true;
});
const badgePending = computed(() => mounted.value && zitadel.value && session.status.value === 'unknown');
const sessionNotice = computed(() => {
  if (!zitadel.value) return null;
  if (session.status.value === 'unavailable') return t('js.session.unavailable');
  if (session.signedIn.value && !session.canRequestWorkspace.value) return t('js.session.not_in_test_group');
  return null;
});

const { baseUrlFront } = runtimeConfig.public;

const githubLoginUrl = `${apiUrl('/github/login')}?redirect_to=${encodeURIComponent(baseUrlFront)}`;

function showAuthError(message: string) {
  authError.value = message;
  setTimeout(() => {
    authError.value = null;
  }, 10000);
}

function startInvitedWorkspace() {
  entry.value = 'workspace';
  if (shouldStartInvitedLogin(zitadel.value ? 'zitadel' : 'legacy', session.signedIn.value, isAuth.value)) {
    session.login();
  }
}

defineExpose({ startInvitedWorkspace });

function handleLogin() {
  if (zitadel.value) {
    session.login();
    return;
  }
  window.location.href = githubLoginUrl;
}

// Google exists only on the ZITADEL flow, and only when the Worker offers it.
const googleOffered = computed(() => zitadel.value && session.providers.value.includes('google'));

function handleGoogleLogin() {
  if (googleOffered.value) session.login('google');
}

async function handleLogout() {
  if (zitadel.value) {
    const key = await session.logout();
    if (key) showAuthError(t(key));
    return;
  }
  logout();
}

onMounted(() => {
  const code = errorCode.value;
  if (!code) return;

  const errorMessages: Record<string, string> = {
    ACCESS_DENIED: t('js.oauth.access_denied'),
    INVALID_STATE: t('js.oauth.invalid_state'),
    MISSING_PARAMS: t('js.oauth.missing_params'),
    TOKEN_EXCHANGE: t('js.oauth.token_exchange'),
    PROFILE_FETCH: t('js.oauth.profile_fetch'),
    PARSE_ERROR: t('js.oauth.parse_error'),
    EMAIL_UNVERIFIED: t('js.oauth.email_unverified'),
  };

  const sessionKey = zitadel.value ? SIGN_IN_ERROR_KEYS[code] : undefined;
  showAuthError(sessionKey ? t(sessionKey) : (errorMessages[code] ?? t('js.oauth.failed')));
});
</script>

<template>
  <BaseSection
    id="request-access"
    class="request-access"
    :class="{ 'request-access--platform-compact': props.platformCompact }"
    band
    :start="!!props.platformCompact"
    :title="props.platformCompact && !workspaceForm ? undefined : (workspaceForm ? t('form.title') : t('invitation.submit'))"
  >
    <BaseCard class="request-access__card mctl-site-section__narrow">
      <h2
        v-if="props.platformCompact && !workspaceForm"
        class="request-access__card-title"
      >
        {{ t('invitation.submit') }}
      </h2>
      <p class="request-access__subtitle">
        {{ t(workspaceForm ? 'form.subtitle' : 'invitation.subtitle') }}
      </p>
      <GithubAuth
        v-if="entryView.badge"
        :user="badgeUser"
        :auth-error="authError"
        class="request-access__github-auth"
        :class="{ 'request-access__github-auth--pending': badgePending }"
        :google="googleOffered"
        @click-login="handleLogin"
        @click-google-login="handleGoogleLogin"
        @click-logout="handleLogout"
      />
      <p
        v-if="sessionNotice"
        class="request-access__notice"
        role="status"
      >
        {{ sessionNotice }}
      </p>
      <template v-if="!workspaceForm">
        <noscript>Enable JavaScript to request an invitation.</noscript>
        <InvitationRequestForm />
      </template>
      <template v-else>
        <RequestAccessForm
          :key="formRevision"
          :auth-data="authData"
          :session-mode="zitadel"
        />
        <BaseButton v-if="invitationOnly" variant="secondary" class="request-access__switch" @click="entry = 'invitation'">{{ t('invitation.back') }}</BaseButton>
      </template>
    </BaseCard>
  </BaseSection>
</template>

<style lang="scss" scoped>
.request-access {
  // The hero above sits on the page's grid; an opaque band starting right
  // under it reads as a hard cut, so the band's fill fades in over its first
  // 160px instead.
  &.base-section--band.mctl-site-section {
    background-color: transparent;
    background-image: linear-gradient(to bottom, transparent, var(--color-bg-secondary) 160px);
  }

  // The card is centred under the title by site.css's __narrow (600px at
  // most); its own content stays centred, as the sign-in and form flows were
  // laid out.
  &__card {
    margin-top: 32px;
    text-align: center;
  }

  &--platform-compact &__card {
    margin-top: 0;
    text-align: left;
  }

  &__card-title {
    margin: 0 0 0.35rem;
    font-size: 1.125rem;
    font-weight: 630;
    line-height: 1.25;
    letter-spacing: -0.02em;
    color: var(--ink, var(--surface-fg));
  }
  &__switch { margin-top: 24px; }

  &__subtitle {
    margin-bottom: 20px;
    color: var(--color-text-muted);
  }

  &__github-auth {
    margin-bottom: 32px;

    &--pending {
      visibility: hidden;
    }
  }

  &__notice {
    margin: -16px 0 24px;
    color: var(--color-text-muted);
    font-size: 14px;
  }
}
</style>
