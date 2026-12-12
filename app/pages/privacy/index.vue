<script setup lang="ts">
import { useEventListener, useMediaQuery } from '@vueuse/core'

const contents = useTemplateRef<HTMLDetailsElement>('contents')
const wide = useMediaQuery('(min-width: 981px)')
function syncContents() {
  if (contents.value) contents.value.open = wide.value
}
watch(wide, syncContents)
onMounted(syncContents)

function updateChapter() {
  const links = contents.value?.querySelectorAll('a')
  if (!links?.length) return
  let current = links[0]
  const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1
  for (const link of links) {
    const top = document.getElementById(link.hash.slice(1))?.getBoundingClientRect().top
    if (top !== undefined && (top <= 126 || bottom)) current = link
    if (bottom && link.hash === location.hash && top !== undefined && top >= 0) break
  }
  for (const link of links) {
    if (current === link) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}
useEventListener('scroll', updateChapter, { passive: true })
useEventListener('hashchange', updateChapter)
onMounted(updateChapter)

useHead({
  title: 'Privacy Policy — MCTL',
  meta: [
    { name: 'robots', content: 'noindex, follow' },
    {
      name: 'description',
      content:
        'Privacy Policy for the MCTL platform. Learn what data we collect, how we use it, and how to request deletion.',
    },
    { property: 'og:title', content: 'Privacy Policy — MCTL' },
    { property: 'og:url', content: 'https://mctl.ai/privacy/' },
  ],
})
</script>

<template>
  <div class="privacy-page">
    <div class="ecosystem-field policy-banner">
      <div class="base-container mctl-site-container policy-width">
        <p class="mctl-site-hero__eyebrow">MCTL · Legal</p>
        <h1>Privacy Policy</h1>
        <div class="policy-date">
          <p>Effective date: October 19, 2026</p>
          <p>Sign-in details clarified on December 12, 2026</p>
        </div>
      </div>
    </div>
    <div class="base-container mctl-site-container policy-width policy-layout">
      <details ref="contents" class="contents" open>
        <summary>On this page</summary>
        <nav aria-label="Privacy policy sections" @click.exact="syncContents">
          <ol>
            <li><a href="#overview">Overview</a></li>
            <li><a href="#data-we-collect">Data We Collect</a></li>
            <li><a href="#how-we-use-your-data">How We Use Your Data</a></li>
            <li><a href="#data-retention">Data Retention</a></li>
            <li><a href="#third-party-services">Third-Party Services</a></li>
            <li><a href="#security">Security</a></li>
            <li><a href="#your-rights">Your Rights</a></li>
            <li><a href="#changes-to-this-policy">Changes to This Policy</a></li>
            <li><a href="#contact">Contact</a></li>
          </ol>
        </nav>
      </details>
      <article class="mctl-site-prose policy-text" aria-label="MCTL privacy policy">
        <h2 id="overview" tabindex="-1">1. Overview</h2>
        <p>
          MCTL ("we", "our", "us") operates the mctl.ai platform (the "Service"). This policy explains what data
          we collect, why we collect it, how we use and protect it, and your rights over it. By using the
          Service you agree to this policy.
        </p>
        <p>Questions or data requests: <a href="mailto:privacy@mctl.ai">privacy@mctl.ai</a></p>

        <h2 id="data-we-collect" tabindex="-1">2. Data We Collect</h2>

        <h3>2.1 Account Sign-In</h3>
        <p>
          You can request an invitation without signing in (section 2.4). Invited users sign in with GitHub
          through ZITADEL, the identity service we host at auth.mctl.ai. The website receives your account ID,
          GitHub username and user ID, verified email address and display name, if supplied.
        </p>
        <p>
          <strong>Direct GitHub OAuth.</strong> If you use the older sign-in flow, MCTL requests
          <code>read:user</code> and <code>user:email</code> to read your GitHub profile (username, user ID,
          display name and avatar URL) and email addresses. Sign-in requires a verified primary email address.
          If GitHub does not return one, sign-in stops. A public profile email cannot substitute for it.
        </p>
        <p>
          Signing in does not grant access to your code. Deploying from GitHub requires a separate step to
          <a href="https://docs.mctl.ai/guides/deploy-first-app">authorize repository access</a>.
        </p>

        <h3>2.2 Platform Activity</h3>
        <p>While you use the Service we record:</p>
        <ul>
          <li>Operations triggered through the API or MCP connector (deploy, scale, rollback, etc.)</li>
          <li>Workflow execution results and status</li>
          <li>API request timestamps and HTTP status codes (for security and debugging)</li>
        </ul>
        <p>We do not record the content of your source code or environment variable values.</p>

        <h3>2.3 Sessions and Tokens</h3>
        <p>
          For ZITADEL sign-in on mctl.ai, we store your identity and ID token on the server. An HttpOnly cookie
          in your browser identifies your session. The session ends when the ID token expires or after eight
          hours, whichever comes first. The developer portal at app.mctl.ai also uses a cookie to identify a
          server-side session.
        </p>
        <p>
          Your browser can remember your theme and sign-in method in <code>localStorage</code>. The direct
          GitHub flow stores a signed profile there, including your username, user ID, name, email and avatar
          URL. That profile is valid for up to eight hours to complete a workspace request.
        </p>
        <p>
          Your MCP client or the <code>mctl</code> CLI stores the API tokens it receives. Section 4 lists the
          token lifetimes.
        </p>

        <h3>2.4 Invitation Requests</h3>
        <p>
          When you request an invitation, we save your name, contact email, optional GitHub username and project
          description to review your request and reply to you. These details are provided by you, not verified
          through GitHub. A request does not create an account or workspace and does not grant access.
        </p>
        <p>
          Saved requests expire from our request store after 90 days. A copy is sent to our private Telegram
          review channel; those messages follow the channel's retention settings and are not automatically
          removed by expiry in the request store. Contact privacy@mctl.ai to request removal of your request and
          its notification copy.
        </p>

        <h3>2.5 Website Analytics</h3>
        <p>
          To learn how many people visit mctl.ai and the documentation at docs.mctl.ai, and where they come
          from, both websites load Umami, an open-source analytics tool that we host ourselves at stats.mctl.ai.
          No analytics data is sent to a third party. Umami sets no cookies. For each page view it records the
          page address (including campaign parameters such as
          <code>utm_source</code>), the referring site, browser, operating system, device type, screen size,
          language, and country, region and city derived from your IP address. Your IP address and user agent
          are used to compute an anonymous visitor identifier; the IP address itself is not stored.
        </p>

        <h2 id="how-we-use-your-data" tabindex="-1">3. How We Use Your Data</h2>
        <ul>
          <li><strong>Authentication</strong> — verifying your identity on every API request</li>
          <li>
            <strong>Authorization</strong> — resolving your team memberships and scoping access to the correct
            Kubernetes namespaces
          </li>
          <li>
            <strong>Audit logging</strong> — maintaining an immutable record of platform operations for security
            and compliance
          </li>
          <li><strong>Debugging</strong> — diagnosing failures in workflows and deployments</li>
        </ul>
        <p>We do not sell your data to third parties. We do not use your data for advertising.</p>

        <h2 id="data-retention" tabindex="-1">4. Data Retention</h2>
        <ul>
          <li><strong>Access tokens</strong> — 1 hour by default; not stored server-side after validation</li>
          <li>
            <strong>Refresh tokens</strong> — up to 30 days; stored server-side as a hash until they expire or
            are revoked
          </li>
          <li><strong>Audit logs</strong> — retained for 90 days, then automatically purged</li>
          <li>
            <strong>Website analytics</strong> — page-view records without IP addresses; deleted automatically
            after 2 years
          </li>
          <li>
            <strong>Profile data</strong> (username, email) — retained while your account is active; deleted
            within 30 days of an account deletion request
          </li>
        </ul>

        <h2 id="third-party-services" tabindex="-1">5. Third-Party Services</h2>
        <p>
          We host ZITADEL ourselves. It handles account sign-in for the website, portal and API. Section 2.1
          describes the separate direct GitHub OAuth flow. We also rely on the following providers to operate
          the Service.
        </p>

        <ul>
          <li>
            <strong>GitHub</strong> — OAuth identity provider, git hosting, and GitHub Actions. Your use of
            GitHub is governed by
            <a
              href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
              target="_blank"
              rel="noopener noreferrer"
              >GitHub's Privacy Statement</a
            >.
          </li>
          <li>
            <strong>Hetzner Cloud</strong> — compute, volumes, and network in Frankfurt. Platform and tenant
            workloads at rest run here. See
            <a href="https://www.hetzner.com/legal/privacy-policy/" target="_blank" rel="noopener noreferrer"
              >Hetzner's Privacy Policy</a
            >.
          </li>
          <li>
            <strong>Cloudflare</strong> — DNS, CDN, Workers (authentication and forms), Turnstile (automated
            abuse checks on forms) and R2 object storage (backups, logs, Terraform state). Cloudflare may log IP
            addresses and request metadata. See
            <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer"
              >Cloudflare's Privacy Policy</a
            >.
          </li>
          <li>
            <strong>Anthropic Claude</strong> — when you connect the mctl MCP connector in Claude.ai,
            Anthropic's platform processes your tool invocations. See
            <a href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener noreferrer"
              >Anthropic's Privacy Policy</a
            >.
          </li>
          <li>
            <strong>Let's Encrypt</strong> — public TLS certificates for platform hostnames via cert-manager.
            See
            <a href="https://letsencrypt.org/privacy/" target="_blank" rel="noopener noreferrer"
              >Let's Encrypt Privacy Policy</a
            >.
          </li>
          <li>
            <strong>Resend</strong> — transactional welcome email after a tenant workspace is provisioned (name,
            email, team). See
            <a href="https://resend.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer"
              >Resend's Privacy Policy</a
            >.
          </li>
          <li>
            <strong>Telegram</strong> — operator incident paging, and landing-form notifications for invitations
            (section 2.4), workspace requests (GitHub identity, email, team, use case) and contact-form messages
            (name, email, message). See
            <a href="https://telegram.org/privacy" target="_blank" rel="noopener noreferrer"
              >Telegram's Privacy Policy</a
            >.
          </li>
        </ul>

        <h2 id="security" tabindex="-1">6. Security</h2>
        <p>
          All data in transit is encrypted with TLS 1.2+. OAuth tokens are validated server-side on every
          request and are never logged. Kubernetes secrets are managed by HashiCorp Vault with audit logging
          enabled. Access is restricted by Kubernetes RBAC and network policies to the team's own namespace.
        </p>

        <h2 id="your-rights" tabindex="-1">7. Your Rights</h2>
        <p>You may at any time:</p>
        <ul>
          <li><strong>Access</strong> — request a copy of your stored profile data</li>
          <li><strong>Correction</strong> — request correction of inaccurate data</li>
          <li><strong>Deletion</strong> — request deletion of your account and associated data</li>
          <li>
            <strong>Revocation</strong> — for direct GitHub sign-in, revoke the OAuth grant at any time via
            GitHub &rarr; Settings &rarr; Applications &rarr; Authorized OAuth Apps &rarr; Revoke
          </li>
        </ul>
        <p>
          Send requests to <a href="mailto:privacy@mctl.ai">privacy@mctl.ai</a>. We will respond within 30 days.
        </p>

        <h2 id="changes-to-this-policy" tabindex="-1">8. Changes to This Policy</h2>
        <p>
          We may update this policy from time to time. Material changes will be announced via the platform
          changelog. Continued use of the Service after changes take effect constitutes acceptance of the
          updated policy.
        </p>

        <h2 id="contact" tabindex="-1">9. Contact</h2>
        <p>For privacy-related inquiries: <a href="mailto:privacy@mctl.ai">privacy@mctl.ai</a></p>
      </article>
    </div>
  </div>
</template>
