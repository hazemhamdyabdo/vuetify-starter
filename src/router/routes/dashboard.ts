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
        children: [
          {
            name: 'Projects',
            path: '',
            component: () => import('@/pages/dashboard/projects/Projects.vue'),
          },
          {
            name: 'missions',
            path: ':projectId/missions',
            component: () => import('@/pages/dashboard/projects/Missions.vue'),
          },
          {
            name: 'missions_workspace',
            path: ':projectId/missions/:missionId',
            component: () => import('@/pages/dashboard/projects/MissionsWorkspace.vue'),
          },

        ],
      },

    ],
  },
  {
    name: 'playground',
    path: '/playground',
    component: () => import('@/pages/Playground.vue'),
  },

]
