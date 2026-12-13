import { AUTH_FLOW_PARAM } from '~/lib/zitadelSession'

export default defineNuxtPlugin(() => {
  const { restore, parseOAuth } = useAuth()
  const { resolveFlow, leaveSessionFlow, refresh } = useSession()
  const router = useRouter()
  restore()
  const { error, authenticated } = parseOAuth()
  const { flow, endSession } = resolveFlow()
  if (endSession) void leaveSessionFlow()
  if (flow === 'zitadel') void refresh()

  // The Worker still returns to the old homepage. Move only the landing,
  // never the callback payload. A full reload here would lose auth errors.
  const selectedFlow = new URL(location.href).searchParams.get(AUTH_FLOW_PARAM)
  if (error || authenticated || selectedFlow === 'zitadel' || selectedFlow === 'legacy') {
    onNuxtReady(() => {
      if (router.currentRoute.value.path === '/') {
        void router.replace('/platform/#request-access')
      }
    })
  }
})
