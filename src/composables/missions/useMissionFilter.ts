export function useMissionFilter() {
  const layoutSelection = ref<'grid' | 'list'>('grid')

  return {
    layoutSelection,
  }
}
