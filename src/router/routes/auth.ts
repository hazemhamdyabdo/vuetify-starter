export const auth = [
  {
    name: 'login',
    path: '/login',
    component: () => import('@/pages/auth/LoginPage.vue'),
  },

].map(route => ({
  ...route,
  meta: { middleware: 'dashboard:guest' },
}))
