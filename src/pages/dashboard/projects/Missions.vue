<script lang="ts" setup>
import AddMissionDrawer from '@/components/missions/AddMissionDrawer.vue'
import MissionsFilter from '@/components/missions/MissionsFilter.vue'
import MissionsGrid from '@/components/missions/MissionsGrid.vue'
import MissionsTable from '@/components/missions/MissionsTable.vue'
import UploadDataDrawer from '@/components/missions/UploadDataDrawer.vue'
import useNavActions from '@/composables/shared/useNavActions'

const navActions = useNavActions()

navActions.setActions([
  {
    label: 'Create Mission',
    icon: 'add',
    color: 'brand-400',
    variant: 'elevated',
    onClick: () => {
      console.error('cliked two')
    },
  },
  {
    label: 'Upload Data',
    icon: 'export-circle-01',
    color: 'neutral-200',
    textColor: 'neutral-900',
    variant: 'outlined',
    onClick: () => {
      console.error('clicked')
    },
  },

])

const layoutSelection = ref<'grid' | 'list'>('grid')
</script>

<template>
  <MissionsFilter v-model="layoutSelection" />
  <MissionsTable v-if="layoutSelection === 'list'" />
  <MissionsGrid v-else />
  <AddMissionDrawer />
  <UploadDataDrawer />
</template>
