<script lang="ts" setup>
import SvgIcon from '../app/SvgIcon.vue'

export interface Mission {
  id: string
  name: string
  sensors: string[]
  geotag: string
  status: 'Finished' | 'ReadyToPreProcess' | 'Processing' | 'Dismissed'
  duration: string
}
const missions: Mission[] = [
  {
    id: '1',
    name: 'Area_East',
    sensors: ['GPR', 'LIDAR'],
    geotag: '32,767,36.50',
    status: 'Finished',
    duration: '00:03:25',
  },
  {
    id: '2',
    name: 'Site_North',
    sensors: ['GPR', 'Hyperspectral'],
    geotag: '32,767,36.50',
    status: 'ReadyToPreProcess',
    duration: '00:03:25',
  },
  {
    id: '3',
    name: 'Mission_02',
    sensors: ['Magnetometer'],
    geotag: '32,767,36.50',
    status: 'ReadyToPreProcess',
    duration: '00:03:25',
  },
  {
    id: '4',
    name: 'Area_East',
    sensors: ['GPR', 'Magnetometer'],
    geotag: '32,767,36.50',
    status: 'Processing',
    duration: '00:03:25',
  },
  {
    id: '5',
    name: 'Mission_01',
    sensors: ['GPR'],
    geotag: '32,767,36.50',
    status: 'Processing',
    duration: '00:03:25',
  },
  {
    id: '6',
    name: 'Mission_01',
    sensors: ['GPR'],
    geotag: '32,767,36.50',
    status: 'Processing',
    duration: '00:03:25',
  },
  {
    id: '7',
    name: 'Mission_01',
    sensors: ['GPR'],
    geotag: '32,767,36.50',
    status: 'Processing',
    duration: '00:03:25',
  },
  {
    id: '8',
    name: 'Mission_01',
    sensors: ['GPR'],
    geotag: '32,767,36.50',
    status: 'Dismissed',
    duration: '00:03:25',
  },
]

const activeFilter = ref<'All' | 'Finished' | 'PreProcessing' | 'Dismissed'>('All')
const filteredMissions = computed(() => {
  if (activeFilter.value === 'All')
    return missions
  if (activeFilter.value === 'PreProcessing')
    return missions.filter(m => m.status === 'ReadyToPreProcess' || m.status === 'Processing')
  return missions.filter(m => m.status === activeFilter.value)
})

const MISSION_STATUS_META = {
  Finished: { label: 'Finished', bg: 'success-100', text: 'success-700' },
  ReadyToPreProcess: { label: 'Ready to Pre-Process', bg: 'brand-50', text: 'brand-600' },
  Processing: { label: 'Processing', bg: 'warning-100', text: 'warning-600' },
  Dismissed: { label: 'Dismissed', bg: 'error-100', text: 'error-600' },
} as const

const missionTabs = [
  {
    name: 'All',
    value: 'All',
  },
  {
    name: 'Finished',
    value: 'Finished',
  },
  {
    name: 'Pre-Processing',
    value: 'PreProcessing',
  },
  {
    name: 'Dismissed',
    value: 'Dismissed',
  },
]
</script>

<template>
  <VCard class="bg-white pa-4" variant="flat" rounded="lg" style="height: calc(100vh - 200px); overflow-y: auto">
    <v-tabs
      v-model="activeFilter"
      class="pa-2  text-neutral-500 rounded-lg mb-2 bg-neutral-25"
      selected-class="text-white"
      height="56"
      grow
    >
      <v-tab
        v-for="item in missionTabs"
        :key="item.value"
        :text="item.name"
        :value="item.value"
        height="40"
        class="rounded-10 text-capitalize"
        selected-class="border-0 bg-brand-500  font-600 text-capitalize "
      />
    </v-tabs>
    <section>
      <VCard
        v-for="mission in filteredMissions"
        :key="mission.id"
        class="mb-2 bg-white flex-grow-1 pa-4 cursor-pointer"
        variant="outlined"
        color="neutral-100"
        rounded="lg"
        height="100%"
      >
        <div class="d-flex justify-space-between">
          <section class="d-flex align-center ga-2 ">
            <SvgIcon name="project-icon" />
            <div>
              <p class="text-neutral-900 font-600" v-text="mission.name" />
              <p class="text-neutral-600 text-10 font-400" v-text="mission.geotag" />
            </div>
          </section>
          <p :class="`bg-${MISSION_STATUS_META[mission.status].bg} text-${MISSION_STATUS_META[mission.status].text}`" class="font-500 pa-1 px-2 rounded-md text-10 h-100" v-text="MISSION_STATUS_META[mission.status].label" />
        </div>
        <div class="d-flex justify-space-between ga-2 mt-3">
          <div class="">
            <div class="d-flex align-center ga-1">
              <SvgIcon name="location" />
              <p class="text-neutral-500 text-12 font-400" v-text="'Geotag'" />
            </div>

            <p class="font-600 text-14 text-black" v-text="mission.geotag" />
          </div>
          <div class="">
            <div class="d-flex align-center ga-1">
              <VIcon icon="mdi-clock-outline" color="neutral-400" size="16" />
              <p class="text-neutral-500 text-12 font-400" v-text="'Time Info'" />
            </div>

            <p class="font-600 text-14 text-black" v-text="mission.duration" />
          </div>
        </div>
      </VCard>
    </section>
  </VCard>
</template>
