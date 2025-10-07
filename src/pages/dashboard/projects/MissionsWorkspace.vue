<script lang="ts" setup>
import MissionListPanel from '@/components/missions/MissionListPanel.vue'
import MissionMapPanel from '@/components/missions/MissionMapPanel.vue'
import useNavActions from '@/composables/shared/useNavActions'

const { setActions } = useNavActions()
setActions([
  {
    icon: 'flash',
    label: 'Pre-Process',
    color: 'brand-400',
    variant: 'elevated',
    onClick: () => {
      console.log('Pre-Process')
    },
  },
  {
    icon: 'export-circle-01',
    label: 'Upload Data',
    color: 'neutral-200',
    textColor: 'neutral-900',
    variant: 'outlined',
    onClick: () => {
      console.log('Upload Data')
    },
  },
])
</script>

<template>
  <h3 class="page-title mb-4" v-text="'FlyMission'" />
  <VRow>
    <VCol cols="4">
      <MissionListPanel />
    </VCol>
    <VCol cols="8">
      <MissionMapPanel />
    </VCol>
  </VRow>
</template>
