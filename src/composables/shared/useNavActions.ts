import { createSharedComposable } from '@vueuse/core'

interface NavAction {
  label: string
  icon?: string
  color?: string
  textColor?: string
  variant?: 'elevated' | 'outlined' | 'flat'
  visible?: boolean
  onClick?: () => void
}
function useNavActions() {
  const actions = ref<NavAction[]>([])

  function setActions(newActions: NavAction[]) {
    actions.value = newActions
  }

  function clearActions() {
    actions.value = []
  }

  return {
    actions: computed(() => actions.value),
    setActions,
    clearActions,
  }
}

export default createSharedComposable(useNavActions)
