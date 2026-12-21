FROM node:26-alpine AS builder
WORKDIR /app
ENV NODE_OPTIONS="--max-old-space-size=2048"
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
# Baked in at generate time: the site is statically generated, so setting this
# on `docker run` is too late to affect the bundle. Left unset it falls back to
# the production sitekey (see nuxt.config.ts); pass Cloudflare's
# localhost-friendly test key `1x00000000000000000000AA` to build an image
# whose forms work on localhost.
#
# Passed through only when non-empty, and deliberately NOT via `ENV`. Nuxt
# applies any *defined* NUXT_PUBLIC_* variable over runtimeConfig, and a
# defined-but-empty one wins over the fallback in nuxt.config.ts — so an
# unconditional `ENV` would hand every argument-less build (including
# build.yml's, which passes none) an empty sitekey. `render()` then returns
# at `if (!sitekey)`, the widget never appears, and both gated forms reject
# every submission with no way for the user to proceed.
# Docker always uses the runtime nginx host map for social cards.
ARG NUXT_PUBLIC_TURNSTILE_SITE_KEY
RUN if [ -z "$NUXT_PUBLIC_TURNSTILE_SITE_KEY" ]; then \
      unset NUXT_PUBLIC_TURNSTILE_SITE_KEY; \
    fi; \
    npm run generate
# Markdown copies of the pages for AI agents (index.md beside each
# index.html); nginx serves them for .md URLs and Accept: text/markdown.
RUN node scripts/markdown-pages.mjs
RUN node scripts/verify-site.mjs
# Hash every inline executable script in the built HTML and write the two CSP
# includes: security-headers.conf with the enforced script-src carrying those
# hashes instead of 'unsafe-inline', and the Report-Only header. `verify` then
# re-reads both files and fails the build if any inline script is not
# covered, so a template change that adds or edits an inline script cannot
# ship a stale policy (the enforced one would block it). Unit tests for both
# live in scripts/*.test.mjs.
RUN mkdir -p /app/.output/snippets \
 && node scripts/csp-report-only.mjs generate .output/public nginx/security-headers.conf .output/snippets/csp-report-only.conf .output/snippets/security-headers.conf \
 && node scripts/csp-report-only.mjs verify .output/public .output/snippets/csp-report-only.conf .output/snippets/security-headers.conf

FROM nginx/nginx-unprivileged:1.31.11-alpine-slim@sha256:bbe2a77dfa00129a3a321f4589d1c2c21d5ffb4be1d7912cca6a596e9357c957
# Alpine 3.24 fixes CVE-2026-140044 in the BusyBox package family at r32.
USER root
RUN apk add --no-cache 'busybox>=1.37.0-r32' 'busybox-binsh>=1.37.0-r32' 'ssl_client>=1.37.0-r32'
USER 101:101
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/.output/snippets/security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY --from=builder /app/.output/snippets/csp-report-only.conf /etc/nginx/snippets/csp-report-only.conf
COPY --from=builder /app/.output/public/ /usr/share/nginx/html/
# Fail the build on a broken config. The test writes nginx's temp directories
# into /tmp; the rm keeps the image's /tmp empty (see portfolio 0.1.46).
RUN nginx -t && rm -rf /tmp/*
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s CMD wget -q --spider http://127.0.0.1:8080/healthz || exit 1
CMD ["nginx", "-g", "daemon off;"]
