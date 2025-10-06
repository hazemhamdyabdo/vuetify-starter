import { injectLocal, provideLocal } from '@vueuse/core'
import { useProjectDrawer } from './useProjectDrawer'

const PROJECT_ORCHESTRATOR = Symbol('PROJECT_ORCHESTRATOR')

export function useProjectsOrechstrator() {
  const prevCtx = injectLocal<typeof ctx>(PROJECT_ORCHESTRATOR)
  if (prevCtx)
    return prevCtx

  const projectDrawer = useProjectDrawer()

  const ctx = {
    drawer: projectDrawer.drawer,
    toggleDrawer: projectDrawer.toggleDrawer,
  }
  provideLocal(PROJECT_ORCHESTRATOR, ctx)

  return ctx
}
