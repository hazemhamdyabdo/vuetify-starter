<script lang="ts" setup>
import AddMissionDrawer from '@/components/missions/AddMissionDrawer.vue'
import MissionsFilter from '@/components/missions/MissionsFilter.vue'
import MissionsGrid from '@/components/missions/MissionsGrid.vue'
import MissionsTable from '@/components/missions/MissionsTable.vue'
import UploadDataDrawer from '@/components/missions/UploadDataDrawer.vue'
import { useMissionsOrchestrator } from '@/composables/missions/useMissionsOrchestrator'

const { layoutSelection } = useMissionsOrchestrator()
</script>

<template>
  <MissionsFilter v-model="layoutSelection" />
  <MissionsTable v-if="layoutSelection === 'list'" />
  <MissionsGrid v-else />
  <AddMissionDrawer />
  <UploadDataDrawer />
</template>
