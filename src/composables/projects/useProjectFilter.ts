export function usePorjectFilter() {
  const layoutSelection = ref<'grid' | 'list'>('list')

  return {
    layoutSelection,
  }
}
