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
  <ProjectsTable v-if="layoutSelection === 'list'" />
  <ProjectGrid v-else />
  <AddProjectDrawer />
</template>
