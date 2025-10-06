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
  <Transition name="fade-scale" mode="out-in">
    <component
      :is="layoutSelection === 'list' ? MissionsTable : MissionsGrid"
      :key="layoutSelection"
    />
  </Transition>
  <AddMissionDrawer />
  <UploadDataDrawer />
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
