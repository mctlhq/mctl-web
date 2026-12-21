import catalog from './public/agents.json'
import { stories } from './app/lib/day/stories'
import svgLoader from 'vite-svg-loader';

// Preview builds can serve their own card before the production rollout.
const previewHost = process.env.MCTL_PREVIEW_HOST
if (previewHost && !/^mctl-web-[a-z0-9-]+\.mctl\.ai$/.test(previewHost)) {
  throw new Error('Invalid MCTL_PREVIEW_HOST')
}
// Pinned like the other sheets below. MCTL_UI_BASE shows a design-system
// release that is not published yet.
const publicSite = process.env.MCTL_UI_BASE || 'https://ui.mctl.ai/0.27.0'
const card = `https://${previewHost || 'mctl.ai'}/img/mctl-room-v2.jpg`
const cardAlt = 'MCTL — Your world, connected. MCP apps for your AI assistant.'
const description = 'Connect your AI assistant to Telegram, Alice, Job Feed and Academy through MCP. Catch up on chats, control the lights, find jobs and study.'

// Existing setup links now point to the corresponding row on the homepage.
const setupLinks = Object.fromEntries([
  ['/connect', { redirect: '/#apps' }],
  ...stories.map(({ id }) => [`/connect/${id}`, { redirect: `/#connect-${id}` }]),
])

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: true,
  appConfig: { catalog },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/privacy', '/contact', ...Object.keys(setupLinks)],
    },
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  app: {
    head: {
      title: 'MCTL — MCP apps for your AI assistant',
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'robots', content: previewHost ? 'noindex, follow' : 'max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
        { name: 'description', content: description },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'MCTL — MCP apps for your AI assistant' },
        { property: 'og:description', content: description },
        { property: 'og:image', content: card },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:type', content: 'image/jpeg' },
        { property: 'og:image:alt', content: cardAlt },
        { name: 'twitter:image:alt', content: cardAlt },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'MCTL — MCP apps for your AI assistant' },
        { name: 'twitter:description', content: description },
        { name: 'twitter:image', content: card },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: 'https://ui.mctl.ai/brand/favicon.svg?v=2' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico?v=2' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png?v=2' },
        { rel: 'preload', href: `${publicSite}/syne-latin-wght-normal.woff2`, as: 'font', type: 'font/woff2', crossorigin: 'anonymous' },
        { rel:'alternate',href:'/agents.json',type:'application/json',title:'MCTL connections and access' },
        { rel:'alternate',href:'/llms.txt',type:'text/plain',title:'MCTL site index' },
        { rel:'help',href:'/#apps' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'preconnect', href: 'https://ui.mctl.ai' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Onest:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap',
        },
        // Pinned: the unversioned URL is a moving target, so a design-system
        // release could restyle the site without a change here. Bump on purpose,
        // and bump all three together: global.css and site.css read the tokens
        // mctl.css defines, so mixing versions is pinned in name only.
        // site.css is the shared public-site shell (.mctl-site-*) that
        // mctl.ai, docs.mctl.ai and tg.mctl.ai lay out with.
        { rel: 'stylesheet', href: 'https://ui.mctl.ai/0.23.0/mctl.css' },
        { rel: 'stylesheet', href: 'https://ui.mctl.ai/0.23.0/global.css' },
        { rel: 'stylesheet', href: 'https://ui.mctl.ai/0.23.0/site.css' },
        // The header, palette and fonts shared with the product sites.
        { rel: 'stylesheet', href: `${publicSite}/ecosystem.css` },
      ],
      noscript: [{ innerHTML: '<link rel="stylesheet" href="/nojs.css">' }],
      script: [
        // Follow the OS theme before paint. The image build hashes this
        // static script into the enforced CSP alongside the Nuxt bootstrap.
        {
          innerHTML:
            "(function(){var d=document.documentElement,m=window.matchMedia('(prefers-color-scheme:dark)');function s(){d.dataset.theme=m.matches?'dark':'light'}s();m.addEventListener('change',s)})()",
        },
        // Schema.org / JSON-LD ecosystem graph
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Organization',
                '@id': 'https://mctl.ai/#organization',
                name: 'MCTL',
                alternateName: ['mctl', 'MCTL Platform'],
                url: 'https://mctl.ai',
                logo: 'https://ui.mctl.ai/brand/favicon.svg',
                sameAs: [
                  'https://github.com/mctlhq',
                  'https://alice.mctl.ai',
                  'https://tg.mctl.ai',
                  'https://academy.mctl.ai',
                  'https://jf.mctl.ai',
                ],
              },
              {
                '@type': 'WebSite',
                '@id': 'https://mctl.ai/#website',
                url: 'https://mctl.ai',
                name: 'MCTL',
                alternateName: ['mctl', 'MCTL Platform'],
                publisher: { '@id': 'https://mctl.ai/#organization' },
              },
            ],
          }),
        },
        // Self-hosted Umami (stats.mctl.ai). data-domains keeps previews and
        // local builds out of the numbers; the website ID is public by design.
        {
          src: 'https://stats.mctl.ai/insights.js',
          defer: true,
          'data-website-id': '3735c207-d9bb-4968-8394-7a51c13a58d2',
          'data-domains': 'mctl.ai',
        },
      ],
    },
  },
  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],
  router: {
    options: {
      scrollBehaviorType: 'smooth',
    },
  },
  routeRules: {
    ...setupLinks,
    '/api/**': { prerender: false },
    '/docs': { redirect: { to: 'https://docs.mctl.ai/', statusCode: 301 } },
    '/docs/**': { redirect: { to: 'https://docs.mctl.ai/', statusCode: 301 } },
  },
  vite: {
    plugins: [svgLoader()],
  },
  runtimeConfig: {
    // Private keys are only available on the server
    apiSecret: process.env.NUXT_API_SECRET || '',

    // Public keys that are exposed to the client
    public: {
      baseUrlFront: import.meta.env.NUXT_PUBLIC_FRONT_BASE || '',
      // Base URL of the Worker routes (`/api/*`). A dev server must never post
      // real forms to production: that creates real tenant requests and real
      // Telegram/email notifications. So the default follows the environment,
      // like the Turnstile key below: production builds use mctl.ai, anything
      // else uses a local `wrangler dev` (port 8787). An explicit
      // NUXT_PUBLIC_API_BASE (a mock or a preview Worker) wins over both.
      apiBase:
        import.meta.env.NUXT_PUBLIC_API_BASE
        || (process.env.NODE_ENV === 'production'
          ? 'https://mctl.ai/api'
          : 'http://localhost:8787/api'),
      // The production sitekey's hostname allowlist excludes localhost, so a
      // single hardcoded fallback makes both gated forms unusable for anyone
      // running `npm run dev` or the Docker workflow without an env file —
      // and the failure looks like a broken form, not a missing key. Default
      // by environment instead: Cloudflare's always-passes test key for dev,
      // the real key for builds. An explicit env var still wins over both.
      turnstileSiteKey:
        import.meta.env.NUXT_PUBLIC_TURNSTILE_SITE_KEY
        || (process.env.NODE_ENV === 'production'
          ? '0x4AAAAAAEjFjEMuTRSzlzQc'
          : '1x00000000000000000000AA'),
      // Which sign-in the request-access form shows by default: `legacy`
      // (GitHub OAuth in the Worker, identity in localStorage) or `zitadel`
      // (MCTL account, session held by the Worker). `?auth_flow=zitadel`
      // switches one tab for testing. The switch is UI only: the Worker's
      // AUTH_FLOW_PUBLIC / AUTH_FLOW_TEST_GITHUB_IDS decide who may act.
      authFlow: import.meta.env.NUXT_PUBLIC_AUTH_FLOW || 'legacy',
    },
  },
});
