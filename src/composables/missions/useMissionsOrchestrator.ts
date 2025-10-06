import { injectLocal, provideLocal } from '@vueuse/core'
import useNavActions from '../shared/useNavActions'
import { useMissionFilter } from './useMissionFilter'
import { useMissionsActions } from './useMissionsActions'

const MISSIONS_ORCHESTRATOR = Symbol('missions_orchestrator')

export function useMissionsOrchestrator() {
  const prevCtx = injectLocal<typeof ctx>(MISSIONS_ORCHESTRATOR)
  if (prevCtx)
    return prevCtx

  const actions = useMissionsActions()
  const filter = useMissionFilter()

  const navActions = useNavActions()

  navActions.setActions([
    {
      label: 'Create Mission',
      icon: 'add',
      color: 'brand-400',
      variant: 'elevated',
      onClick: () => {
        actions.createMissionDrawer.value = true
      },
    },
    {
      label: 'Upload Data',
      icon: 'export-circle-01',
      color: 'neutral-200',
      textColor: 'neutral-900',
      variant: 'outlined',
      onClick: () => {
        actions.uploadDataDrawer.value = true
      },
    },

  ])

  const ctx = {
    createMissionDrawer: actions.createMissionDrawer,
    uploadDataDrawer: actions.uploadDataDrawer,
    layoutSelection: filter.layoutSelection,
  }

  provideLocal(MISSIONS_ORCHESTRATOR, ctx)

  return ctx
}
