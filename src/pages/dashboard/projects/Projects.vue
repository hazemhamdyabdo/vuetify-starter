<script lang="ts" setup>
import AddProjectDrawer from '@/components/projects/AddProjectDrawer.vue'
import ProjectFilter from '@/components/projects/ProjectFilter.vue'
import ProjectGrid from '@/components/projects/ProjectGrid.vue'
import ProjectsTable from '@/components/projects/ProjectsTable.vue'
import { useProjectsOrechstrator } from '@/composables/projects/useProjectsOrechstrator'

const { layoutSelection } = useProjectsOrechstrator()
</script>

<template>
  <ProjectFilter />
  <Transition name="fade-scale" mode="out-in">
    <component
      :is="layoutSelection === 'list' ? ProjectsTable : ProjectGrid"
      :key="layoutSelection"
    />
  </Transition>
  <AddProjectDrawer />
</template>

<style scoped>
.fade-scale-enter-active,
.fade-scale-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}

.fade-scale-enter-from {
  opacity: 0;
  transform: scale(0.98);
}

.fade-scale-leave-to {
  opacity: 0;
  transform: scale(1.02);
}
</style>
