import { injectLocal, provideLocal } from '@vueuse/core'
import useNavActions from '../shared/useNavActions'
import { useProjectDrawer } from './useProjectDrawer'
import { usePorjectFilter } from './useProjectFilter'

const PROJECT_ORCHESTRATOR = Symbol('PROJECT_ORCHESTRATOR')

export function useProjectsOrechstrator() {
  const prevCtx = injectLocal<typeof ctx>(PROJECT_ORCHESTRATOR)
  if (prevCtx)
    return prevCtx

  const navActions = useNavActions()
  const projectDrawer = useProjectDrawer()
  const projectFilter = usePorjectFilter()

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

    layoutSelection: projectFilter.layoutSelection,
  }
  provideLocal(PROJECT_ORCHESTRATOR, ctx)

  return ctx
}
