<script lang="ts" setup>
import MissionListPanel from '@/components/missions/MissionListPanel.vue'
import MissionMapPanel from '@/components/missions/MissionMapPanel.vue'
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
