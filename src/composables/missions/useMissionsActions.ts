export function useMissionsActions() {
  const createMissionDrawer = ref(false)

  const uploadDataDrawer = ref(false)

  return {
    createMissionDrawer,
    uploadDataDrawer,
  }
}
