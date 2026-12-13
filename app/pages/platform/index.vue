<script setup lang="ts">
const title = 'Platform for developers · MCTL'
const description =
  'Run a GitHub project on the MCTL platform. Learn how to request access and verify a deployment.'
useSeoMeta({
  title,
  ogTitle: title,
  twitterTitle: title,
  description,
  ogDescription: description,
  twitterDescription: description,
})
const access = ref({ invitationOnly: true, workspace: false })
</script>
<template>
  <div class="platform-page">
    <div class="wrap scope">
      <div class="intro">
        <div class="kicker">MCTL Platform<span v-if="access.invitationOnly"> · By invitation</span></div>
        <h1>Run your app on MCTL<span class="period">.</span></h1>
        <p class="lead">
          Bring a GitHub repository. MCTL builds your app and runs it in your team’s Kubernetes workspace.
        </p>
      </div>
      <div class="split">
        <section class="reading">
          <h2>From code to a running service</h2>
          <ol class="steps">
            <li>
              <h3>Set up a workspace</h3>
              <p>
                Once your account is ready, follow the
                <a class="inline" href="https://docs.mctl.ai/guides/first-user-checklist"
                  >first-user checklist</a
                >
                to confirm your access.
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
          <div class="links">
            <a href="https://docs.mctl.ai/guides/deploy-first-app">Deployment guide</a
            ><a href="/approach/">From prompt to release</a>
          </div>
        </section>
        <RequestAccessSection @entry-change="access = $event" />
      </div>
    </div>
  </div>
</template>
