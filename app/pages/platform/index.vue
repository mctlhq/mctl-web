<script setup lang="ts">
const title = 'MCTL Platform — Run Apps on Kubernetes'
const description =
  'Deploy a GitHub repository to your team Kubernetes workspace on the MCTL platform. Request access by invitation and follow rollouts.'
useSeoMeta({
  title,
  ogTitle: title,
  twitterTitle: title,
  description,
  ogDescription: description,
  twitterDescription: description,
})
const access = ref({ invitationOnly: true, workspace: false })
const accessForm = ref<{ startInvitedWorkspace: () => void } | null>(null)
</script>
<template>
  <div class="platform-page">
    <div class="wrap scope platform">
      <div class="kicker">MCTL Platform<span v-if="access.invitationOnly"> · By invitation</span></div>
      <h1>Run your app on MCTL<span class="period">.</span></h1>
      <p class="lead">
        Bring a GitHub repository. MCTL builds your app and runs it in your team’s Kubernetes workspace.
      </p>
      <div class="platform-board">
        <section class="platform-steps" aria-label="After the invitation">
          <h2>From code to a running service</h2>
          <ol class="steps">
            <li>
              <h3>Set up a workspace</h3>
              <p>
                Follow the
                <a class="inline" href="https://docs.mctl.ai/guides/first-user-checklist">first-user checklist</a>
                once your account is ready.
              </p>
              <p v-if="access.invitationOnly && !access.workspace">
                Already approved?
                <button type="button" class="inline" @click="accessForm?.startInvitedWorkspace()">
                  Sign in with GitHub
                </button>
              </p>
            </li>
            <li>
              <h3>Connect a repository</h3>
              <p>Give MCTL access to your project and choose the release you want to run.</p>
            </li>
            <li>
              <h3>Check the release</h3>
              <p>Follow the build, check the rollout and test the service URL before sharing it.</p>
            </li>
          </ol>
        </section>
        <RequestAccessSection
          ref="accessForm"
          platform-compact
          @entry-change="access = $event"
        />
      </div>
      <div class="platform-foot">
        <div class="links">
          <a href="/approach/">From prompt to release</a>
        </div>
      </div>
    </div>
  </div>
</template>
