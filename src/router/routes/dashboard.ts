export const dashboard = [
  {
    name: 'dashboard',
    path: '/dashboard',
    component: () => import('@/layouts/default.vue'),
    meta: {
      middleware: 'dashboard',
    },
    children: [
      {
        name: 'dashboard_home',
        path: 'home',
        component: () => import('@/pages/dashboard/DashboardPage.vue'),
      },
      {
        name: 'projects',
        path: 'projects',
        component: () => import('@/pages/dashboard/projects/index.vue'),
      },

    ],
  },

]
