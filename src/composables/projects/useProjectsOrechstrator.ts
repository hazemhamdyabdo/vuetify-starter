import { injectLocal, provideLocal } from '@vueuse/core'
import useNavActions from '../shared/useNavActions'
import { useProjectDrawer } from './useProjectDrawer'

const PROJECT_ORCHESTRATOR = Symbol('PROJECT_ORCHESTRATOR')

export function useProjectsOrechstrator() {
  const prevCtx = injectLocal<typeof ctx>(PROJECT_ORCHESTRATOR)
  if (prevCtx)
    return prevCtx

  const navActions = useNavActions()
  const projectDrawer = useProjectDrawer()

  navActions.setActions([
    {
      label: 'Add Project',
      icon: 'add',
      color: 'brand-400',
      variant: 'elevated',
      onClick: () => projectDrawer.toggleDrawer(),
    },
  ])
  const ctx = {
    drawer: projectDrawer.drawer,
    toggleDrawer: projectDrawer.toggleDrawer,
  }
  provideLocal(PROJECT_ORCHESTRATOR, ctx)

  return ctx
}
