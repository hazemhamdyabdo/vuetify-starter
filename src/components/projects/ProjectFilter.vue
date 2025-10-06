<script lang="ts" setup>
import SvgIcon from '@/components/app/SvgIcon.vue'
import { useProjectsOrechstrator } from '@/composables/projects/useProjectsOrechstrator'
import SegmentToggle from '../app/SegmentToggle.vue'

const { layoutSelection } = useProjectsOrechstrator()
</script>

<template>
  <section class="d-flex align-center ga-2 justify-space-between mb-4">
    <h3 class="page-title" v-text="'All Projects'" />
    <div class="d-flex align-center ga-2 ">
      <VBtn variant="outlined" color="neutral-200 rounded-md bg-white" height="40">
        <SvgIcon name="setting-4" class="me-2" />
        <span class="font-400 text-14 text-neutral-400 text-capitalize" v-text="'Filter'" />
      </VBtn>
      <VCard
        variant="outlined" rounded="md"
        class=" border-sm bg-white pa-2 d-flex align-center justify-space-between ga-3"
      >
        <div class="d-flex align-center ga-2">
          <SvgIcon name="export" />
          <p class="text-neutral-500 font-300" v-text="'Export'" />
        </div>
        <SvgIcon name="arrow-down-02" />
      </VCard>
      <VDivider vertical />
      <SegmentToggle v-model="layoutSelection" />
    </div>
  </section>
</template>
