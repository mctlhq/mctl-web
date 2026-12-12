# Build from the repository root. Production continues to use /Dockerfile.
FROM node:26-alpine AS builder
WORKDIR /preview
COPY previews/od5/assets/ assets/
COPY previews/od5/*.html previews/od5/*.mjs previews/od5/robots.txt ./
RUN node build.mjs && node --test build.test.mjs

FROM nginx/nginx-unprivileged:1.31.11-alpine-slim@sha256:bbe2a77dfa00129a3a321f4589d1c2c21d5ffb4be1d7912cca6a596e9357c957
COPY previews/od5/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /preview/dist/ /srv/od5/
USER 101:101
RUN nginx -t && rm -rf /tmp/*
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s CMD wget -q --spider http://127.0.0.1:8080/healthz || exit 1
CMD ["nginx", "-g", "daemon off;"]
