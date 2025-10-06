<script lang="ts" setup>
import AddProjectDrawer from '@/components/projects/AddProjectDrawer.vue'
import ProjectFilter from '@/components/projects/ProjectFilter.vue'
import ProjectsTable from '@/components/projects/ProjectsTable.vue'
import { useProjectsOrechstrator } from '@/composables/Projects/useProjectsOrechstrator'

useProjectsOrechstrator()
</script>

<template>
  <ProjectFilter />
  <ProjectsTable />
  <AddProjectDrawer />
</template>
