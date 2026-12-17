// Discard fragments from old sign-in bookmarks without starting a session.
export default defineNuxtPlugin(() => {
  const router = useRouter()
  onNuxtReady(() => {
    const { path, query, hash } = router.currentRoute.value
    const callback = /^#auth(_error)?=/.test(hash)
    if (!callback && !('auth' in query) && !('auth_error' in query) && !('auth_flow' in query)) return
    const { auth: _a, auth_error: _e, auth_flow: _f, ...rest } = query
    void router.replace({ path, query: rest, hash: callback ? '' : hash })
  })
})
