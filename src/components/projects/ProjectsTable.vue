<script lang="ts" setup>
import type { VDataTable } from 'vuetify/components'
import { useProjectsOrechstrator } from '@/composables/projects/useProjectsOrechstrator'
import AppBagination from '../app/AppBagination.vue'
import SvgIcon from '../app/SvgIcon.vue'

const { toggleDrawer } = useProjectsOrechstrator()

const search = ref('')
const currentPage = ref(1)
const itemsPerPage = ref(10)
const headers: VDataTable['$props']['headers'] = [
  { key: 'areaName', title: 'Area East' },
  { key: 'geotag', title: 'Geotag' },
  { key: 'sensorType', title: 'Sensor Type' },
  { key: 'status', title: 'Status' },
  { key: 'timeInfo', title: 'Time Info' },
  { key: 'actions', title: '' },
]

const projects: VDataTable['$props']['items'] = [
  {
    areaName: 'Area_East',
    geotag: '(32,7767,36.50)',
    sensorType: 'Hyperspectral',
    status: 'Processing',
    timeInfo: '00:03:25',
  },
  {
    areaName: 'Site_North',
    geotag: '(32,7768,37.70)',
    sensorType: 'Hyperspectral',
    status: 'Ready to Pre-Process',
    timeInfo: '00:03:26',
  },
  {
    areaName: 'Mission_02',
    geotag: '(32,7769,38.90)',
    sensorType: 'Hyperspectral',
    status: 'Finished',
    timeInfo: '00:03:27',
  },
  {
    areaName: 'Mission_02',
    geotag: '(32,7770,40.10)',
    sensorType: 'Hyperspectral',
    status: 'Ready to Pre-Process',
    timeInfo: '00:03:28',
  },
  {
    areaName: 'Mission_02',
    geotag: '(32,7771,41.30)',
    sensorType: 'Hyperspectral',
    status: 'Processing',
    timeInfo: '00:03:29',
  },
  {
    areaName: 'Mission_02',
    geotag: '(32,7772,42.50)',
    sensorType: 'Hyperspectral',
    status: 'Ready to Pre-Process',
    timeInfo: '00:03:30',
  },
  {
    areaName: 'Mission_02',
    geotag: '(32,7773,43.70)',
    sensorType: 'Hyperspectral',
    status: 'Processing',
    timeInfo: '00:03:31',
  },
  {
    areaName: 'Mission_02',
    geotag: '(32,7774,44.90)',
    sensorType: 'Hyperspectral',
    status: 'Ready to Pre-Process',
    timeInfo: '00:03:32',
  },
  {
    areaName: 'Mission_02',
    geotag: '(32,7775,46.10)',
    sensorType: 'Hyperspectral',
    status: 'Finished',
    timeInfo: '00:03:33',
  },
  {
    areaName: 'Mission_02',
    geotag: '(32,7776,47.30)',
    sensorType: 'Hyperspectral',
    status: 'Ready to Pre-Process',
    timeInfo: '00:03:34',
  },
  {
    areaName: 'Mission_02',
    geotag: '(32,7777,48.50)',
    sensorType: 'Hyperspectral',
    status: 'Processing',
    timeInfo: '00:03:35',
  },
  {
    areaName: 'Mission_02',
    geotag: '(32,7778,49.70)',
    sensorType: 'Hyperspectral',
    status: 'Processing',
    timeInfo: '00:03:36',
  },
]

const statusColors: { [key: string]: { bg: string, text: string } } = {
  'Processing': {
    bg: 'warning-100',
    text: 'warning-600',
  },
  'Ready to Pre-Process': {
    bg: 'neutral-50',
    text: 'neutral-700',
  },
  'Finished': {
    bg: 'brand-50',
    text: 'brand-600',
  },
}

function getStatusColor(status: string): { bg: string, text: string } {
  return statusColors[status]!
}

const filteredProjects = computed(() => {
  if (!search.value)
    return projects

  return projects.filter(project =>
    Object.values(project).some(value =>
      String(value).toLowerCase().includes(search.value.toLowerCase()),
    ),
  )
})

const paginatedProjects = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return filteredProjects.value.slice(start, end)
})

const totalItems = computed(() => filteredProjects.value.length)

watch(search, () => {
  currentPage.value = 1
})
</script>

<template>
  <VCard
    v-if="projects.length" variant="outlined" rounded="lg"
    class="flex-grow-1 pa-4 bg-white border-0 mt-4"
  >
    <div class="d-flex align-center ga-2 justify-space-between">
      <div class="w-25">
        <VTextField
          v-model="search"
          label=""
          placeholder="Search..."
          color="primary"
          density="compact"
          variant="outlined"
          class="w-100 "
          hide-details
          single-line
        >
          <template #prepend-inner>
            <SvgIcon name="search-normal" class="me-2" />
          </template>
        </VTextField>
      </div>
    </div>
    <VDataTable
      color="primary"
      item-value="id"
      fixed-header
      :headers="headers"
      :items-per-page="itemsPerPage"
      :items="paginatedProjects"
      class="group-data-table mt-4"
      style="height: 70vh"
      show-select
    >
      <template #[`item.status`]="{ item }">
        <span :class="`bg-${getStatusColor(item.status).bg} text-${getStatusColor(item.status).text}`" class="font-500 pa-1 px-2 rounded-md" v-text="item.status" />
      </template>
      <template #[`item.actions`]>
        <VBtn icon variant="text" color="primary">
          <SvgIcon name="more" />
        </VBtn>
      </template>
      <template #bottom>
        <AppBagination
          v-model:current-page="currentPage"
          v-model:items-per-page="itemsPerPage"
          :total-items="totalItems"
        />
      </template>
    </VDataTable>
  </VCard>
  <div v-else class="d-flex flex-column align-center justify-center h-100 ga-2">
    <div>
      <img src="/empty-projects.png" alt="">
    </div>
    <p class="text-black text-20 font-600">
      No Project added yet
    </p>
    <p class="text-neutral-400 text-12 font-400 w-25 text-center">
      Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy
    </p>

    <VBtn variant="elevated" flat rounded="md" color="brand-400" height="40" @click="toggleDrawer">
      <div class="d-flex align-center ga-2">
        <VIcon icon="mdi-plus" />
        <p class="text-capitalize font-600">
          Add Project
        </p>
      </div>
    </VBtn>
  </div>
</template>
