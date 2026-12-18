<script setup lang="ts">
const title = 'MCTL Platform — Run Apps on Kubernetes'
const description =
  'Build, preview and deploy apps in a team Kubernetes workspace with MCTL. Platform access is by invitation.'
useSeoMeta({
  title,
  ogTitle: title,
  twitterTitle: title,
  description,
  ogDescription: description,
  twitterDescription: description,
})
</script>
<template>
  <div class="platform-page">
    <div class="wrap scope platform">
      <div class="kicker">MCTL Platform · For developers</div>
      <h1>Run your app on MCTL<span class="period">.</span></h1>
      <p class="lead">
        Connect a GitHub repository to your team’s Kubernetes workspace. Build your app,
        test a preview and approve the release before it goes live.
      </p>
      <p class="lead">
        <strong>Access is by invitation.</strong> If you already have a workspace,
        <a class="inline" href="https://docs.mctl.ai/mcp/connecting">connect your AI assistant</a>
        to manage your services.
      </p>
      <div class="platform-foot">
        <div class="links">
          <a href="/approach/">Try the release demo</a>
          <a href="https://docs.mctl.ai/platform/overview">Platform documentation</a>
        </div>
      </div>
    </div>
  </div>
</template>
