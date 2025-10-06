export function useProjectDrawer() {
  const drawer = ref(true)

  const toggleDrawer = () => {
    drawer.value = !drawer.value
  }

  return {
    drawer,
    toggleDrawer,
  }
}
