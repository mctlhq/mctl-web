import { defineNuxtPlugin } from '#app'
import { nextTick } from 'vue'

// Optional browser interface. Never expose forms, identities or preview input.
export default defineNuxtPlugin((nuxtApp) => {
  const registry = document.modelContext ?? navigator.modelContext
  if (typeof registry?.registerTool !== 'function') return
  let lifecycle
  function setup() {
    // Mount and page:finish can both run on the first page.
    if (lifecycle && !lifecycle.signal.aborted) return
    lifecycle?.abort()
    lifecycle = new AbortController()
    const add = async (name, description, properties, execute) => {
      try {
        await registry.registerTool(
          {
            name,
            description,
            inputSchema: { type: 'object', properties, additionalProperties: false },
            annotations: { readOnlyHint: true },
            execute(input = {}) {
              if (
                !input ||
                typeof input !== 'object' ||
                Array.isArray(input) ||
                Object.keys(input).some((k) => !Object.hasOwn(properties, k))
              )
                throw new TypeError('Invalid parameters')
              return execute(input)
            },
          },
          { signal: lifecycle.signal },
        )
      } catch {
        /* Optional feature. The same information is available in HTML. */
      }
    }
    void add(
      'list_mctl_connections',
      'Find MCP addresses, setup links and access requirements. No accounts are connected.',
      { service: { type: 'string', enum: ['telegram', 'alice', 'job-feed', 'academy'] } },
      async ({ service }) => {
        const { connections, docs } = await $fetch('/agents.json')
        const matches = connections.filter((entry) => service === undefined || entry.service === service)
        if (!matches.length) throw new TypeError('Unknown service')
        return { docs, connections: matches }
      },
    )
  }
  nuxtApp.hook('app:mounted', setup)
  nuxtApp.hook('page:finish', () => nextTick(setup))
  window.addEventListener('pagehide', () => lifecycle?.abort())
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) setup()
  })
})
