<script lang="ts" setup>
import { useProjectsOrechstrator } from '@/composables/projects/useProjectsOrechstrator'

const { drawer } = useProjectsOrechstrator()
</script>

<template>
  <v-navigation-drawer
    v-model="drawer"
    temporary
    location="right"
    width="400"
    elevation="0"
    style="height: calc(100% - 60px); top:30px "
    :class="` ${drawer ? 'me-6' : 'me-0'} rounded-lg`"
  >
    <div class="d-flex align-center justify-space-between pa-4">
      <h3 class="text-16">
        Add Project
      </h3>
      <VBtn icon variant="outlined" color="neutral-200" rounded="md" max-height="30" width="30" @click="drawer = false">
        <VIcon icon="mdi-close" color="neutral-700" size="16" />
      </VBtn>
    </div>

    <v-divider />

    <section class=" d-flex flex-column" style="height: 92%;">
      <div class="flex-grow-1">
        <VRow class="pa-4 flex-grow-1">
          <VCol cols="12">
            <label for="project_id" class="text-neutral-700 text-14 font-500">
              Project ID
            </label>
            <VTextField
              id="project_id"
              placeholder="Enter ID of project"
              color="primary"
              density="compact"
              variant="outlined"
              class="w-100 mt-1"
              hide-details
              single-line
            />
          </VCol>
          <VCol cols="12">
            <label for="project_name" class="text-neutral-700 text-14 font-500">
              Project Name
            </label>
            <VTextField
              id="project_name"
              placeholder="Enter name of project"
              color="primary"
              density="compact"
              variant="outlined"
              class="w-100 mt-1"
              hide-details
              single-line
            />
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
            @click="drawer = false"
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
            @click="drawer = false"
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
