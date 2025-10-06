<script lang="ts" setup>
import MissionsFilter from '@/components/missions/MissionsFilter.vue'
import MissionsGrid from '@/components/missions/MissionsGrid.vue'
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
</script>

<template>
  <MissionsFilter />
  <MissionsGrid />
</template>
