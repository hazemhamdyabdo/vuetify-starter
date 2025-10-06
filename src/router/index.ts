import { createRouter, createWebHistory } from 'vue-router'
import useNavActions from '@/composables/shared/useNavActions'
import routes from './routes'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})
router.afterEach(() => {
  // reset nav actions
  const navActions = useNavActions()
  navActions.clearActions()
})

export default router
