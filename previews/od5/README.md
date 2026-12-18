# OD-5 · MCTL ecosystem preview

This is a temporary, English-only design review for [OD-5](https://github.com/mctlhq/.github/issues/349#issuecomment-7650986839).
The normal Nuxt build, website routes, release workflow and Cloudflare Worker stay unchanged.
The preview serves static files only. Product and documentation links open real public sites.

Run from this directory with Node 22.16+ or Node 26.

```sh
node build.mjs
node --test build.test.mjs
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Open `/` or `/en/` for dark mode and `/en-light/` for light mode. Each has a `privacy/` route.
Edit the two page fragments and shared layout here. Generated files under `dist/` are ignored.

For an ephemeral MCTL preview, build the reviewed commit from the repository root with
`previews/od5/Dockerfile`. It serves port 8080 with indexing disabled. Treat the URL as public.
The preview runs without sign-in, API calls, external scripts or analytics.

## Review boundaries

- The owner still needs to approve the concept, product statuses and any production migration.
- Privacy is a proposed revision of the [published policy](https://mctl.ai/privacy/).
  The invitation and authentication wording follows the Worker and its identity, ZITADEL
  and invitation tests. Confirm retention and deletion commitments with the operator
  before adopting the policy. No new effective date is proposed.
- The layout uses the pinned [MCTL design system](https://github.com/mctlhq/mctl-design/tree/e88c408)
  styles from [ui.mctl.ai](https://ui.mctl.ai/0.20.2/mctl.css) and scoped button and card
  styles from this repository. The three upstream CSS digests are checked at build time.
  Onest, JetBrains Mono and Syne are served locally. Licenses are included under `assets/`.
