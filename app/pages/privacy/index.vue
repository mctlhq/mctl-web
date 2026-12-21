<script setup lang="ts">
const title = 'Privacy Policy — MCTL'
const description = 'Learn what data MCTL collects, how we use it, and how to request deletion.'
useSeoMeta({
  title,
  ogTitle: title,
  twitterTitle: title,
  description,
  ogDescription: description,
  twitterDescription: description,
  robots: 'noindex, follow',
})
</script>

<template>
  <article class="mx-doc doc-page">
    <h1>Privacy Policy</h1>
    <p class="mx-updated">
      Effective <time datetime="2026-10-19">October 19, 2026</time>.
      Sign-in details clarified <time datetime="2026-12-12">December 12, 2026</time>.
    </p>
    <nav class="mx-toc" aria-label="On this page">
      <a href="#overview">At a glance</a>
      <a href="#data-we-collect">What we collect</a>
      <a href="#how-we-use-your-data">How we use data</a>
      <a href="#data-retention">How long we keep it</a>
      <a href="#third-party-services">Service providers</a>
      <a href="#security">Security</a>
      <a href="#your-rights">Your rights</a>
      <a href="#contact">Privacy requests</a>
      <a href="#changes-to-this-policy">Policy changes</a>
    </nav>

    <h2 id="overview" tabindex="-1">At a glance</h2>
    <p>
      MCTL operates mctl.ai. By using the service you agree to this policy.
      We never sell your data or use it for advertising.
      <a href="#contact">Ask about your data or request deletion</a>.
    </p>

    <h2 id="data-we-collect" tabindex="-1">What we collect</h2>
    <p>
      <strong>Contact form.</strong> The form sends your name, email, message, selected app (if any)
      and submission time to our team via Telegram. We reply by email. Cloudflare Turnstile uses
      your IP address to check for abuse.
    </p>
    <p>
      <strong>Room hint.</strong> Your browser uses <code>localStorage</code> to hide the tip
      once you’ve explored the room.
    </p>
    <p>
      <strong>Analytics.</strong> We measure visits and referrals on mctl.ai and docs.mctl.ai with
      Umami, an open-source tool we host at stats.mctl.ai. It uses no cookies and shares no analytics with third parties.
    </p>
    <p>
      Each page view records the URL (including campaign parameters like <code>utm_source</code>),
      referrer, browser, operating system, device type, screen size and language. Umami derives your
      country, region and city from your IP address. It uses your IP address and user agent to
      create an anonymous visitor ID without storing the IP address.
    </p>

    <h3>Invitations and sign-in</h3>
    <p>
      <strong>Invitations.</strong> You can apply without signing in. We use your name, contact email,
      optional GitHub username and project description to review and answer your request. GitHub
      does not verify these details. Applying creates no account or workspace and grants no access.
    </p>
    <p>
      <strong>Invited users</strong> sign in with GitHub through ZITADEL, which we host at auth.mctl.ai
      for the website, portal and API. We receive your account ID, GitHub username and user ID,
      verified email and display name if provided.
    </p>
    <p>
      <strong>Legacy GitHub OAuth</strong> uses <code>read:user</code> and <code>user:email</code>
      to read your username, user ID, display name, avatar URL and email addresses. Sign-in stops
      without a verified primary email, even if your profile lists a public email.
    </p>
    <p>Sign-in grants no code access. Deploying from GitHub requires separate repository authorization.</p>

    <h3>Sessions and tokens</h3>
    <p>
      On mctl.ai, an HttpOnly cookie identifies your ZITADEL session. The server holds your
      identity and ID token. The session ends at token expiry or after 8 hours, whichever comes first.
      A separate cookie identifies your server session on app.mctl.ai.
    </p>
    <p>
      Your browser may remember your sign-in method in <code>localStorage</code>. Direct GitHub
      sign-in also saves a signed profile there (username, user ID, name, email and avatar URL),
      valid for up to 8 hours to complete a workspace request.
      Your MCP client or <code>mctl</code> CLI stores its API tokens.
    </p>

    <h2 id="how-we-use-your-data" tabindex="-1">How we use data</h2>
    <p>
      We verify your identity and team membership on each API request to limit access
      to your team’s Kubernetes namespaces.
    </p>
    <p>
      For security, compliance and debugging, we keep an immutable audit of API and MCP operations
      such as deployments, scaling and rollbacks. We record workflow results and status, API request
      times and HTTP status codes. We never record source code or environment variable values.
    </p>

    <h2 id="data-retention" tabindex="-1">How long we keep it</h2>
    <div class="mx-table" role="region" aria-labelledby="data-retention" tabindex="0">
      <table>
        <thead><tr><th scope="col">Data</th><th scope="col">How long</th></tr></thead>
        <tbody>
          <tr>
            <th scope="row">Access tokens</th>
            <td>Valid for 1 hour by default. No server copy after validation.</td>
          </tr>
          <tr>
            <th scope="row">Refresh tokens</th>
            <td>Up to 30 days. We keep a server-side hash until expiry or revocation.</td>
          </tr>
          <tr>
            <th scope="row">Audit logs</th>
            <td>Automatically deleted after 90 days.</td>
          </tr>
          <tr>
            <th scope="row">Invitation requests</th>
            <td>Our database deletes requests after 90 days. The copy in our private Telegram review channel follows that channel’s separate retention rules. <a href="#contact">Request deletion of both copies</a>.</td>
          </tr>
          <tr>
            <th scope="row">Analytics</th>
            <td>We automatically delete page views after 2 years.</td>
          </tr>
          <tr>
            <th scope="row">Profile</th>
            <td>We keep profile data (username, email) while your account is active and delete it within 30 days of your account deletion request.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2 id="third-party-services" tabindex="-1">Service providers</h2>
    <p>Each provider’s name links to its privacy policy.</p>
    <ul>
      <li>
        <a
          href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
          target="_blank"
          rel="noopener noreferrer"
        >GitHub</a>
        provides OAuth identity, Git hosting and GitHub Actions. Its policy governs your use of GitHub.
      </li>
      <li>
        <a href="https://www.hetzner.com/legal/privacy-policy/" target="_blank" rel="noopener noreferrer">Hetzner Cloud</a>
        hosts platform and tenant workloads, including data at rest, on compute, storage volumes and networks in Frankfurt.
      </li>
      <li>
        <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">Cloudflare</a>
        provides DNS, CDN, Workers for authentication and forms, Turnstile and R2 storage for backups,
        logs and Terraform state. It may log IP addresses and request metadata.
      </li>
      <li>
        <a href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener noreferrer">Anthropic</a>
        processes tool calls when you connect MCTL via MCP in Claude.ai.
      </li>
      <li>
        <a href="https://letsencrypt.org/privacy/" target="_blank" rel="noopener noreferrer">Let’s Encrypt</a>
        issues public TLS certificates for platform hostnames through cert-manager.
      </li>
      <li>
        <a href="https://resend.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Resend</a>
        uses your name, email and team to send a welcome email when we accept a workspace request.
      </li>
      <li>
        <a href="https://telegram.org/privacy" target="_blank" rel="noopener noreferrer">Telegram</a>
        delivers incident alerts to operators, contact messages, invitation requests and workspace
        requests (GitHub identity, email, team and use case).
      </li>
    </ul>

    <h2 id="security" tabindex="-1">Security</h2>
    <p>
      TLS 1.2 or later encrypts all data in transit. We validate OAuth tokens on the server with
      every request and never log them. HashiCorp Vault manages Kubernetes secrets with audit logging.
      Kubernetes role-based access control and network policies restrict each team to its namespace.
    </p>

    <h2 id="your-rights" tabindex="-1">Your rights</h2>
    <p>
      You can ask us at any time for a copy of your stored profile, a correction to inaccurate data
      or deletion of your account and associated data.
    </p>
    <p>
      To revoke direct GitHub sign-in, go to GitHub → Settings → Applications → Authorized OAuth Apps → Revoke.
    </p>

    <h2 id="contact" tabindex="-1">Privacy requests</h2>
    <p>
      Email <a href="mailto:privacy@mctl.ai">privacy@mctl.ai</a> with questions or to exercise your rights.
      We respond to data requests within 30 days.
    </p>

    <h2 id="changes-to-this-policy" tabindex="-1">Policy changes</h2>
    <p>
      We announce material updates in the platform changelog. Continuing to use the service
      after changes take effect means you accept the updated policy.
    </p>
  </article>
</template>
