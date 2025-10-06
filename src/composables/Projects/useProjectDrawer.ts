export function useProjectDrawer() {
  const drawer = ref(false)

  const toggleDrawer = () => {
    drawer.value = !drawer.value
  }

  return {
    drawer,
    toggleDrawer,
  }
}
