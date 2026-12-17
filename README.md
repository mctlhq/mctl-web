# mctl-web

MCTL connects Telegram, Alice, Job Feed and Academy to AI assistants through MCP.

## Public routes

The homepage shows sample conversations and a desk scene with a static fallback. Glovo is in development. Setup instructions at `/#apps` use the same directory as the read-only WebMCP tool and `/agents.json`. The contact form lives at `/contact/`. The platform and walkthrough pages are excluded from this build.

## Social preview

For dynamic mctl-web preview IDs, nginx selects the card host from the validated hostname and sets X-Robots-Tag to noindex. For a static preview outside nginx set `MCTL_PREVIEW_HOST` to the preview hostname without a scheme, e.g. `mctl-web-d5fd53.mctl.ai`. Export it before static generation and verification only. Docker images always use the runtime hostname. This selects the local card and marks preview pages noindex. Production builds omit the variable. Canonical URLs always point to mctl.ai.

Run `npm run generate` and `node scripts/verify-site.mjs`. When replacing the room card, version its filename and update the corresponding check. Verify the image URL returns the new image before sharing a fresh link.

## Architecture

```
                        ┌─────────────────────────────────┐
                        │      Nuxt SSG Layer (nginx)      │
                        │                                  │
  Browser ─(HTTPS)────► │  /           → SSG (index.html)  │
                        │  /contact/   → Contact form       │
                        │  /_nuxt/*    → immutable assets   │
                        │  /healthz    → 200 OK            │
                        └─────────────────────────────────┘

                        ┌─────────────────────────────────┐
                        │     Worker Layer (Cloudflare)    │
                        │                                  │
  Browser ─(HTTPS)────► │  /api/github/login    → OAuth    │
                        │  /api/github/callback → redirect │
                        │  /api/submit          → Telegram │
                        │  /api/contact         → Resend   │
                        │  /api/github/check-team → proxy  │
                        └─────────────────────────────────┘
```

## Tech Stack

| Category   | Details                                                        |
| ---------- | -------------------------------------------------------------- |
| Frontend   | Nuxt 4 SPA (Vue 3, `<script setup>`, TypeScript)              |
| Styling    | SCSS partials, CSS variables, dark theme, JetBrains Mono      |
| i18n       | Custom composable (`useI18n`) — en/ru, domain-aware           |
| Worker     | Cloudflare Worker (Node.js runtime via wrangler)               |
| Server     | nginx Alpine (prerendered routes, real 404, security headers)  |
| Container  | Docker multi-stage: node:22-alpine builder → nginx:alpine      |
| CI/CD      | GitHub Actions → GHCR → ArgoCD (site), wrangler (worker)      |
| Registry   | ghcr.io/mctlhq/mctl-web                                       |

## Project Structure

```
mctl-web/
├── app/
│   ├── assets/scss/
│   │   ├── base.scss               # CSS variables, resets, @use imports
│   │   ├── _layout.scss            # navbar, footer, container, responsive
│   │   ├── _components.scss        # buttons, forms, modals, code blocks
│   │   ├── _sections.scss          # hero, features, pricing, how-it-works
│   │   └── _utilities.scss         # reveal animation, focus-visible
│   ├── composables/
│   │   ├── useI18n.ts              # en/ru translations, locale switching
│   │   ├── useAuth.ts              # GitHub OAuth state, localStorage (8h TTL)
│   │   ├── useTeamValidation.ts    # team name regex + debounced availability check
│   │   └── useApi.ts               # submit/contact form wrappers
│   ├── plugins/
│   │   └── directives.ts           # v-reveal (IntersectionObserver → .visible)
│   ├── components/
│   │   ├── AppHeader.vue           # fixed navbar, burger menu, scroll lock
│   │   ├── AppHeaderNav.vue        # nav links with active state, GitHub icon
│   │   ├── AppFooter.vue           # footer with links
│   │   └── main/
│   │       ├── HeroBlock.vue
│   │       ├── RequestAccessForm.vue
│   │       ├── SuccessModal.vue
│   │       ├── WhySection.vue
│   │       ├── OrchestrationDiagram.vue
│   │       ├── FeaturesSection.vue
│   │       ├── AudienceSection.vue
│   │       ├── TechStackSection.vue
│   │       ├── HowItWorksSection.vue
│   │       ├── PricingSection.vue
│   │       └── ContactSection.vue
│   ├── layouts/
│   │   └── default.vue             # AppHeader + slot + AppFooter
│   └── pages/
│       ├── index.vue               # landing page (assembles all sections)
│       ├── docs/index.vue          # platform documentation
│       └── contact/index.vue       # public contact form
├── public/
│   └── img/                        # SVG icons, og-image, favicon
├── cloudflare-worker/
│   ├── index.js                    # Worker logic (OAuth, forms, proxy)
│   ├── wrangler.toml               # Routes, env vars
│   └── README.md                   # Worker setup guide
├── nuxt.config.ts                  # ssr:true, prerender crawlLinks, head meta
├── Dockerfile                      # multi-stage: node builder → nginx:alpine
├── nginx.conf                      # Prerendered routes, 404 page, /_nuxt/ cache, headers
├── .env.example
└── .github/workflows/
    ├── build.yml                   # Docker build on semver tags/PRs
    └── deploy.yml                  # CF Worker deploy on main
```

## Getting Started

### Prerequisites

- Node.js 22+
- Docker
- [wrangler](https://developers.cloudflare.com/workers/wrangler/) (for worker development)

### Local Development

```bash
npm install
npm run dev          # Nuxt dev server at http://localhost:3000
npm run lint         # eslint (app/ and nuxt.config.ts)
npm run typecheck    # vue-tsc via nuxt typecheck
```

### Build and Preview

```bash
npm run generate     # static export to .output/public/
npx serve .output/public
```

`npm run generate` builds in production mode, so it bakes in the **production**
Turnstile sitekey — whose hostname allowlist excludes localhost. The contact
and request-access forms will therefore refuse every submission in a local
preview. Copy `.env.example` to `.env` (it carries Cloudflare's always-passes
test key) before generating, or set it inline:

```bash
NUXT_PUBLIC_TURNSTILE_SITE_KEY=1x00000000000000000000AA npm run generate
```

`npm run dev` needs none of this — it defaults to the test key already.

### Docker

```bash
docker build -t mctl-web .
docker run -p 8080:8080 mctl-web
open http://localhost:8080
```

The image build has the same constraint as `npm run generate` above, and
`.dockerignore` excludes every `.env*` file, so the env var cannot reach it
that way. For a container whose forms work on localhost, pass the test key as
a build arg:

```bash
docker build --build-arg NUXT_PUBLIC_TURNSTILE_SITE_KEY=1x00000000000000000000AA -t mctl-web .
```

Omitting the arg is correct for real builds — it falls back to the production
sitekey.

OAuth callbacks are hardcoded to production, so authentication flows will not work locally.

### Cloudflare Worker Development

```bash
cd cloudflare-worker
wrangler dev          # starts local dev server with hot reload
wrangler deploy       # deploy to production
```

## Configuration

### Environment Variables (Cloudflare Worker)

Secrets (set via `wrangler secret put`):

| Secret                   | Description                            |
| ------------------------ | -------------------------------------- |
| `TELEGRAM_BOT_TOKEN`    | Telegram bot for notifications         |
| `TELEGRAM_CHAT_ID`      | Telegram chat ID                       |
| `GITHUB_CLIENT_ID`      | GitHub OAuth App client ID             |
| `GITHUB_CLIENT_SECRET`  | GitHub OAuth App client secret         |
| `GITHUB_OAUTH_HMAC_KEY` | Random 32+ char string for signing     |
| `BACKSTAGE_API_TOKEN`   | HMAC secret for Backstage JWT          |
| `RESEND_API_KEY`        | Resend.com API key for welcome emails  |

Config vars (in `wrangler.toml`):

| Variable             | Value                  |
| -------------------- | ---------------------- |
| `BASE_DOMAIN`        | `mctl.ai`             |
| `GITHUB_ORG`         | `mctlhq`              |
| `BACKSTAGE_APP_URL`  | `https://app.mctl.ai` |

Worker routes: `mctl.ai/api/*`, `mctl.ai/*`, `*.mctl.ai/*`

GitHub OAuth App settings — Homepage: `https://mctl.ai`, Callback: `https://mctl.ai/api/github/callback`

### nginx Configuration

- No SPA fallback: every route is prerendered, unknown paths get `404` and `404.html`, and `/200.html` itself returns `404`
- `/_nuxt/` assets: immutable 1-year cache
- Security headers: HSTS (1 year), an enforcing CSP that still allows `'unsafe-inline'` scripts (see [Content Security Policy](#content-security-policy)), X-Frame-Options
- Health endpoints: `/healthz`, `/readyz`

## Pages

| Path    | Description                                                                    |
| ------- | ------------------------------------------------------------------------------ |
| `/`     | Landing page — hero, features, pricing, access request form, contact form      |
| `/docs` | Platform documentation — overview, architecture, components, quick start       |

## OAuth Flow

The landing page's "Sign in with GitHub" (team signup) is the only GitHub OAuth flow. The Worker never hands the GitHub `access_token` to the browser: it uses it once to read the profile and verified email, then redirects back with identity only (login, name, email, avatar and an HMAC signature of the login) in the `#auth=` fragment, so it never reaches server logs or Referer headers. The signature lets `/api/github/check-team` and `/api/submit` trust the login.

The `for=docs`, `for=mcp` and `for=tg-mcp` flows, which handed a GitHub token to the docs page and MCP connectors through `POST /api/github/session`, were removed (mctlhq/mctl-api#525): MCP clients sign in through `api.mctl.ai/mcp` directly. A `for` parameter is now ignored.

```
┌──────────┐        ┌──────────────────┐        ┌──────────┐
│  Browser  │        │  CF Worker /api  │        │  GitHub  │
└─────┬─────┘        └────────┬─────────┘        └─────┬────┘
      │  Click "Sign in"      │                        │
      │──────────────────────►│                        │
      │  GET /api/github/     │                        │
      │  login?redirect_to=…  │                        │
      │                       │  HMAC state + origin   │
      │                       │  cookies               │
      │◄──────────────────────│                        │
      │  302 → github.com/    │                        │
      │  login/oauth/authorize│                        │
      │───────────────────────────────────────────────►│
      │                       │                        │
      │◄──────────────────────────────────────────────│
      │  302 → /api/github/callback?code=…&state=…    │
      │──────────────────────►│                        │
      │                       │  verify HMAC state     │
      │                       │  exchange code→token ──────────►│
      │                       │  read profile + email  │
      │                       │◄──────────────────────────────│
      │◄──────────────────────│                        │
      │  302 → mctl.ai/#auth= │                        │
      │  <identity + sig>     │                        │
```

## Security

| Measure          | Implementation                                                       |
| ---------------- | -------------------------------------------------------------------- |
| CSRF             | State param signed with HMAC-SHA256, stored in HttpOnly cookie (5 min TTL) |
| Identity         | GitHub login signed with HMAC — landing `#auth=` fragment cannot be forged |
| Token exposure   | GitHub `access_token` never leaves the Worker; the browser receives signed identity only |
| CORS             | Landing API restricted to `https://mctl.ai`                          |
| CSP              | Enforcing CSP via nginx (allows inline scripts today) plus a stricter Report-Only policy being rolled out; see below |
| HSTS             | Enabled, max-age 1 year                                             |
| Rate limiting    | 5 requests / 5 minutes on `/api/submit`                             |

## Content Security Policy

The enforcing `Content-Security-Policy` allows inline scripts only by hash:
`script-src` carries a `sha256-` hash of each inline script of the built site
(the Nuxt bootstrap and import map) instead of `'unsafe-inline'` (#30). It
still sets no `object-src`, `base-uri`, `form-action` or `frame-ancestors`;
those are in the Report-Only policy first.

Two headers are sent on every response:

| Header | Role |
| ------ | ---- |
| `Content-Security-Policy` | Enforcing. Written in `nginx/security-headers.conf`; at image build time `'unsafe-inline'` in `script-src` is replaced by the hashes. |
| `Content-Security-Policy-Report-Only` | Candidate policy, never blocks. Generated at image build time. |

The candidate policy is the enforcing one with: `script-src 'self'` plus a
`sha256-` hash of every inline executable script in the built HTML and the
existing third-party hosts, **no** `'unsafe-inline'`; `style-src-elem` keeping
`'unsafe-inline'`; `style-src-attr 'none'`; `object-src 'none'`;
`base-uri 'self'`; `form-action 'self'`; `frame-ancestors 'self'` (equal to the
existing `X-Frame-Options: SAMEORIGIN`).

How it is built:

- `scripts/csp-report-only.mjs generate` runs in the Dockerfile builder stage
  after `npm run generate`. It scans `.output/public/**/*.html`, hashes inline
  scripts (`<script>` without `src` whose type is absent, `module`, `importmap`
  or a JavaScript MIME type; `application/json` and `application/ld+json` are
  data and need no hash) and writes two nginx includes: `csp-report-only.conf`
  and the shipped `security-headers.conf` with the hashed `script-src`.
  Hashes are never hardcoded.
- `scripts/csp-report-only.mjs verify` runs right after and fails the image
  build if any inline executable script is missing from either written
  header, or if the enforced `script-src` still has `'unsafe-inline'`.
  An unparsable page or a build output with no HTML is an error, not an empty
  hash set.
- nginx's `add_header` in a location replaces the parent's, so every location
  includes the two snippets; `scripts/nginx-includes.test.mjs` fails when one
  does not.
- Tests: `node --test scripts/*.test.mjs` (CI: `csp-test`).

There is deliberately no `report-uri` / `report-to` endpoint (public repo, no
personal data). Violations are visible only in the browser devtools console
("Content Security Policy of your site blocks ..." / "[Report Only] ...").

Rollout plan:

1. Ship the report-only header (done 2026-11-18).
2. Observe: open `/`, `/privacy` and the form flows (Turnstile, GitHub sign-in)
   in a real browser with devtools and look for `[Report Only]` violations;
   check again after each deploy. Cloudflare Auto Minify and Rocket Loader must
   stay off (they rewrite inline scripts and invalidate hashes, and the
   enforced policy would now block them); Email Obfuscation can inject
   `/cdn-cgi/` scripts into pages.
3. Enforce the hashed `script-src` (done, #30). The other candidate
   directives stay report-only until a later change moves them.

## Testing

Worker OAuth helpers: `node --test cloudflare-worker/oauth.test.mjs`. Manual verification against production OAuth flow for the full GitHub round-trip.

## CI/CD

| Workflow     | Trigger                                     | Action                                            |
| ------------ | ------------------------------------------- | ------------------------------------------------- |
| `release-please.yml` | Merge of Release PR | Generates changelog, tags release, triggers GitOps deployment |
| `deploy.yml` | Push to `main` (cloudflare-worker/** changes) | Deploy CF Worker via `wrangler deploy`            |

## Deployment

The site is served from a Docker image (`nginx:alpine`) published to `ghcr.io/mctlhq/mctl-web`. The Nuxt SPA is generated with `npm run generate` and bundled into the image. The Cloudflare Worker handles all `/api/*` traffic. Domain: `mctl.ai`.

## Release Process

This repository uses **Google release-please** for automated semantic versioning.

1. Merge standard `feat:` or `fix:` commits to `main`.
2. A `release-please` pull request is automatically created.
3. Merge the release pull request.
4. `release-please` automatically tags the release and triggers `mctl-gitops` to deploy via ArgoCD.

Worker changes deploy automatically on push to `main` when `cloudflare-worker/**` files change.


## Related Projects

| Repository | Description |
|------------|-------------|
| [mctl-api](https://github.com/mctlhq/mctl-api) | REST API + MCP server (Go) |
| [mctl-gitops](https://github.com/mctlhq/mctl-gitops) | GitOps source of truth + CLI (Helm, ArgoCD, Go) |
| [mctl-portal](https://github.com/mctlhq/mctl-portal) | Developer portal (TypeScript, Backstage) |
| [mctl-agent](https://github.com/mctlhq/mctl-agent) | Self-healing automation (Go, Claude API) |

## License

Apache 2.0
