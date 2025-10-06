<script lang="ts" setup>
import SvgIcon from '../app/SvgIcon.vue'

const router = useRouter()

const folders = [
  {
    name: 'TerraScan',
    coordinate: '32.7767, -96.50',
    lastUpdated: '15 Oct, 2025',
    files: 30,
  },
  {
    name: 'TerraScan',
    coordinate: '32.7767, -96.50',
    lastUpdated: '15 Oct, 2025',
    files: 30,
  },
  {
    name: 'TerraScan',
    coordinate: '32.7767, -96.50',
    lastUpdated: '15 Oct, 2025',
    files: 30,
  },
  {
    name: 'TerraScan',
    coordinate: '32.7767, -96.50',
    lastUpdated: '15 Oct, 2025',
    files: 30,
  },
  {
    name: 'TerraScan',
    coordinate: '32.7767, -96.50',
    lastUpdated: '15 Oct, 2025',
    files: 30,
  },
  {
    name: 'TerraScan',
    coordinate: '32.7767, -96.50',
    lastUpdated: '15 Oct, 2025',
    files: 30,
  },
  {
    name: 'TerraScan',
    coordinate: '32.7767, -96.50',
    lastUpdated: '15 Oct, 2025',
    files: 30,
  },
  {
    name: 'TerraScan',
    coordinate: '32.7767, -96.50',
    lastUpdated: '15 Oct, 2025',
    files: 30,
  },
  {
    name: 'TerraScan',
    coordinate: '32.7767, -96.50',
    lastUpdated: '15 Oct, 2025',
    files: 30,
  },
  {
    name: 'TerraScan',
    coordinate: '32.7767, -96.50',
    lastUpdated: '15 Oct, 2025',
    files: 30,
  },
  {
    name: 'TerraScan',
    coordinate: '32.7767, -96.50',
    lastUpdated: '15 Oct, 2025',
    files: 30,
  },
  {
    name: 'TerraScan',
    coordinate: '32.7767, -96.50',
    lastUpdated: '15 Oct, 2025',
    files: 30,
  },
  {
    name: 'TerraScan',
    coordinate: '32.7767, -96.50',
    lastUpdated: '15 Oct, 2025',
    files: 30,
  },
  {
    name: 'TerraScan',
    coordinate: '32.7767, -96.50',
    lastUpdated: '15 Oct, 2025',
    files: 30,
  },
].map((folder, index) => ({
  ...folder,
  id: index + 1,
}))

function goToMissonsPage(id: number) {
  router.push({ name: 'missions', params: { projectId: id } })
}
</script>

<template>
  <VRow>
    <VHover
      v-for="folder in folders"
      :key="folder.name"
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
            @click="goToMissonsPage(folder.id)"
          >
            <section class="d-flex flex-column ga-6">
              <div class="d-flex justify-space-between">
                <section class="d-flex align-center ga-2 ">
                  <SvgIcon name="project-icon" />
                  <div>
                    <p class="text-neutral-900 font-600" v-text="folder.name" />
                    <p class="text-neutral-600 text-10 font-400" v-text="folder.coordinate" />
                  </div>
                </section>
                <VIcon icon="mdi-dots-vertical" color="neutral-300" class="cursor-pointer" />
              </div>
              <div class="d-flex flex-column ga-2">
                <div class="d-flex align-center ga-2">
                  <SvgIcon name="calendar" color="#94A3B8" />
                  <p class="text-neutral-500 text-12 font-400" v-text="'Last updated:'" />
                  <VSpacer />

                  <p class="font-500 text-14" v-text="folder.lastUpdated" />
                </div>
                <div class="d-flex align-center ga-2">
                  <SvgIcon name="document-text" color="#94A3B8" />
                  <p class="text-neutral-500 text-12 font-400" v-text="'Files:'" />
                  <VSpacer />

                  <p class="font-500 text-14" v-text="folder.files" />
                </div>
              </div>
            </section>
          </VCard>
        </VCol>
      </template>
    </VHover>
  </VRow>
</template>
