<script lang="ts" setup>
import SvgIcon from '../app/SvgIcon.vue'

const flyMissions = [
  {
    id: 1,
    title: 'FlyMission',
    coordinates: '32,7767,36.50',
    status: 'Ready to Pre-Process',
    dataType: 'LIDAR, GPR',
    timeInfo: '00:00:00',
  },
  {
    id: 2,
    title: 'FlyMission',
    coordinates: '32,7767,36.50',
    status: 'Ready to Pre-Process',
    dataType: 'LIDAR, GPR',
    timeInfo: '00:00:00',
  },
  {
    id: 3,
    title: 'FlyMission',
    coordinates: '32,7767,36.50',
    status: 'Failed',
    dataType: 'LIDAR, GPR',
    timeInfo: '00:00:00',
  },
  {
    id: 4,
    title: 'FlyMission',
    coordinates: '32,7767,36.50',
    status: 'Processing',
    dataType: 'LIDAR, GPR',
    timeInfo: '00:00:00',
  },
  {
    id: 5,
    title: 'FlyMission',
    coordinates: '32,7767,36.50',
    status: 'Failed',
    dataType: 'LIDAR, GPR',
    timeInfo: '00:00:00',
  },
  {
    id: 6,
    title: 'FlyMission',
    coordinates: '32,7767,36.50',
    status: 'Processing',
    dataType: 'LIDAR, GPR',
    timeInfo: '00:00:00',
  },
  {
    id: 7,
    title: 'FlyMission',
    coordinates: '32,7767,36.50',
    status: 'Finished',
    dataType: 'LIDAR, GPR',
    timeInfo: '00:00:00',
  },
  {
    id: 8,
    title: 'FlyMission',
    coordinates: '32,7767,36.50',
    status: 'Failed',
    dataType: 'LIDAR, GPR',
    timeInfo: '00:00:00',
  },
  {
    id: 9,
    title: 'FlyMission',
    coordinates: '32,7767,36.50',
    status: 'Finished',
    dataType: 'LIDAR, GPR',
    timeInfo: '00:00:00',
  },
]

const router = useRouter()
const route = useRoute()
function goToMissonsPage(id: number) {
  router.push({
    name: 'missions_workspace',
    params: {
      projectId: route.params.projectId,
      missionId: id,
    },
  })
}

const statusColors: { [key: string]: { bg: string, text: string } } = {
  'Processing': {
    bg: 'warning-100',
    text: 'warning-600',
  },
  'Ready to Pre-Process': {
    bg: 'brand-50',
    text: 'brand-600',
  },
  'Finished': {
    bg: 'success-50',
    text: 'success-700',
  },
  'Failed': {
    bg: 'error-100',
    text: 'error-600',
  },
}
function getStatusColor(status: string): { bg: string, text: string } {
  return statusColors[status]!
}
</script>

<template>
  <VRow>
    <VHover
      v-for="mission in flyMissions"
      :key="mission.id"
    >
      <template #default="{ props, isHovering }">
        <VCol
          v-bind="props"
          cols="3"
        >
          <VCard
            class="mb-2 bg-white flex-grow-1 pa-4 cursor-pointer"
            :style="{
              scale: isHovering ? 1.02 : 1,
              transform: isHovering ? 'translateY(-5px)' : 'translateY(0)',
              transition: 'all 0.2s ease-in-out',
            }"
            :class="`shadow-${isHovering ? 'md' : 'sm'} ${isHovering ? 'bg-brand-50' : ''}`"
            variant="flat"
            rounded="lg"
            height="100%"
            @click="goToMissonsPage(mission.id)"
          >
            <section class="d-flex flex-column ga-6">
              <div class="d-flex justify-space-between">
                <section class="d-flex align-center ga-2 ">
                  <SvgIcon name="mission-icon" />
                  <div>
                    <p class="text-neutral-900 font-600" v-text="mission.title" />
                    <p class="text-neutral-600 text-10 font-400" v-text="mission.coordinates" />
                  </div>
                </section>
                <p :class="`bg-${getStatusColor(mission.status).bg} text-${getStatusColor(mission.status).text}`" class="font-500 pa-1 px-2 rounded-md text-10 h-100" v-text="mission.status" />
              </div>
              <div class="d-flex flex-column ga-2">
                <div class="d-flex align-center ga-2">
                  <SvgIcon name="layer" color="#94A3B8" />
                  <p class="text-neutral-500 text-12 font-400" v-text="'Data Type:'" />
                  <VSpacer />

                  <p class="font-500 text-14" v-text="mission.dataType" />
                </div>
                <div class="d-flex align-center ga-2">
                  <SvgIcon name="clock" color="#94A3B8" />
                  <p class="text-neutral-500 text-12 font-400" v-text="'Time Info:'" />
                  <VSpacer />

                  <p class="font-500 text-14" v-text="mission.timeInfo" />
                </div>
              </div>
            </section>
          </VCard>
        </VCol>
      </template>
    </VHover>
  </VRow>
</template>
