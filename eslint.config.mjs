// Lint config for the Nuxt site (app/ and nuxt.config.ts). The Cloudflare
// Worker and the build scripts are covered by their own test workflows.
import { createConfigForNuxt } from '@nuxt/eslint-config/flat'

export default createConfigForNuxt()
  .append({
    ignores: ['.output/**', '.nuxt/**', 'node_modules/**', 'public/**', 'cloudflare-worker/**', 'scripts/**', 'docs/**', '.claude/**'],
  })
  .append({
    files: ['**/*.vue'],
    rules: {
      // Vue 3 components may have several root nodes.
      'vue/no-multiple-template-root': 'off',
    },
  })
