// middleware/auth.global.ts
export default defineNuxtRouteMiddleware(async (to) => {
  // hanya protect route /admin/**
  if (!to.path.startsWith('/admin')) return

  // allow /admin/login tanpa auth
  if (to.path === '/admin/login') return

  const { $auth } = useNuxtApp()
  // tunggu siap (di client saja)
  if (process.client) {
    const user = await getCurrentUser();
    if (!user && to.name !== '/admin/login') {
      return navigateTo('/admin/login')
    }
  }
})
