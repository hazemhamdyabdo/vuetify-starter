<script lang="ts" setup>
import GPRImg from '@/assets/imgs/GPR.png'
import HyperspectralImg from '@/assets/imgs/Hyperspectral.png'
import LIDARImg from '@/assets/imgs/LIDAR.png'
import MagnetometerImg from '@/assets/imgs/Magnetometer.png'
import FileUpload from '@/components/common/FileUpload.vue'
import { useMissionsOrchestrator } from '@/composables/missions/useMissionsOrchestrator'

const { uploadDataDrawer } = useMissionsOrchestrator()

const imageMap: Record<string, string> = {
  LIDAR: LIDARImg,
  Hyperspectral: HyperspectralImg,
  GPR: GPRImg,
  Magnetometer: MagnetometerImg,
}

const sensorTypes = ref([
  {
    id: 1,
    name: 'LIDAR',
    checked: false,
  },
  {
    id: 2,
    name: 'Hyperspectral',
    checked: false,
  },
  {
    id: 3,
    name: 'GPR',
    checked: false,
  },
  {
    id: 4,
    name: 'Magnetometer',
    checked: false,
  },
])

const selectedSensorTypes = computed(() => {
  return sensorTypes.value.filter(sensor => sensor.checked)
})

const uploadedFilesData = ref<Record<string, any[]>>({})

function onFilesUploaded(sensorType: string, files: any[]) {
  uploadedFilesData.value[sensorType] = files
}
</script>

<template>
  <v-navigation-drawer
    v-model="uploadDataDrawer"
    temporary
    location="right"
    width="500"
    elevation="0"
    style="height: calc(100% - 60px); top:30px "
    :class="` ${uploadDataDrawer ? 'me-6' : 'me-0'} rounded-lg `"
  >
    <div class="d-flex align-center justify-space-between pa-4">
      <h3 class="text-16">
        Upload Data
      </h3>
      <VBtn icon variant="outlined" color="neutral-200" rounded="md" max-height="30" width="30" @click="uploadDataDrawer = false">
        <VIcon icon="mdi-close" color="neutral-700" size="16" />
      </VBtn>
    </div>

    <v-divider />

    <section class=" d-flex flex-column" style="height: 92%;">
      <div class="flex-grow-1 overflow-y-auto overflow-x-hidden" style="max-height: calc(100% - 100px);">
        <VRow class="pa-4 flex-grow-1">
          <VCol cols="12">
            <label for="upload_name" class="text-neutral-700 text-14 font-500">
              Upload Name
            </label>
            <VTextField
              id="upload_name"
              placeholder="Enter name of uploads"
              color="primary"
              density="compact"
              variant="outlined"
              class="w-100 mt-1"
              hide-details
              single-line
            />
          </VCol>
          <VCol cols="12">
            <label for="sensor_type" class="text-neutral-700 text-14 font-500">
              Select Sensor Type
            </label>
            <VRow dense>
              <VCol v-for="sensorType in sensorTypes" :key="sensorType.id" cols="6">
                <VCard class="w-100 mt-1 pa-2 px-1 bg-white w-100" :class="`shadow-${sensorType.checked ? 'sm' : ''} ${sensorType.checked ? 'bg-brand-50' : ''}`" variant="outlined" flat color="neutral-50" rounded="lg">
                  <VCheckbox
                    v-model="sensorType.checked"
                    :label="sensorType.name"
                    color="brand-400"
                    hide-details
                    density="compact"
                    class="mt-1"
                  >
                    <template #label>
                      <img :src="imageMap[sensorType.name]" alt="" width="40">
                      <p class="text-neutral-600 text-14 font-600" v-text="sensorType.name" />
                    </template>
                  </VCheckbox>
                </VCard>
              </VCol>
            </VRow>
          </VCol>

          <!-- Upload Sections for Selected Sensor Types -->
          <VCol v-if="selectedSensorTypes.length > 0" cols="12" class="mt-4">
            <div v-for="sensorType in selectedSensorTypes" :key="sensorType.id" class="mb-6">
              <h4 class="text-neutral-700 text-14 font-500 mb-3">
                Upload {{ sensorType.name }} Sensor Files
              </h4>
              <FileUpload
                :sensor-type="sensorType.name"
                accept="image/jpeg, image/png, image/jpg, application/pdf"
                @files-uploaded="(files) => onFilesUploaded(sensorType.name, files)"
              />
            </div>
          </VCol>
        </VRow>
      </div>

      <section class="d-flex flex-column ga-4 ">
        <v-divider />
        <div class="pa-4 d-flex justify-space-between">
          <VBtn
            color="neutral-200"
            flat
            width="100"
            @click="uploadDataDrawer = false"
          >
            <div class="d-flex align-center ga-2">
              <p class="text-capitalize text-neutral-600 font-600">
                Cancel
              </p>
            </div>
          </VBtn>
          <VBtn
            color="brand-400"
            variant="elevated"
            flat
            width="100"
            @click="uploadDataDrawer = false"
          >
            <div class="d-flex align-center ga-2">
              <p class="text-capitalize text-white font-600">
                Add
              </p>
            </div>
          </VBtn>
        </div>
      </section>
    </section>
  </v-navigation-drawer>
</template>
