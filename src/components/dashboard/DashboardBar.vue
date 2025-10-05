<script setup>
import { useDisplay } from 'vuetify'
import AppThemeToggle from '@/components/app/ThemeToggle.vue'
import SvgIcon from '../app/SvgIcon.vue'

defineEmits(['railSwitch'])

const breadcrumbs = [
  { to: '/', title: 'Home', icon: 'home' },
  { to: '/dashboard', title: 'Dashboard', icon: 'home' },
]

const { lgAndUp } = useDisplay()
</script>

<template>
  <v-app-bar :style="{ position: 'fixed', width: 'calc(100% - 85px)', borderRadius: '0px 10px 0 0' }" elevation="0" prominent class="px-6 ">
    <VBtn variant="outlined" rounded="md" color="neutral-200" class="pa-0 ma-0" min-width="41">
      <VIcon color="neutral-700" icon="mdi-chevron-left" size="28" />
    </VBtn>

    <v-breadcrumbs :items="breadcrumbs" class="ms-2">
      <template #item="{ item, index }">
        <span v-if="index === 0 && item.to !== '/dashboard'" class="mt-2">
          <SvgIcon :name="item.icon" :size="28" />
        </span>
        <span
          v-else-if="index === breadcrumbs.length - 1 && item.to !== '/'"
          class=" text-neutral-900 font-400"
        >
          {{ item.title }}
        </span>
        <router-link v-else :to="item.to" class="text-decoration-none text-neutral-300 mt-2">
          {{ item.title }}
        </router-link>
      </template>
      <template #divider>
        <SvgIcon name="slash-divider" class="mt-2" />
      </template>
    </v-breadcrumbs>
    <v-spacer />

    <template #append>
      <template v-if="lgAndUp">
        <VBtn variant="outlined" rounded="md" color="neutral-200" class="pa-0 ma-0" min-width="45">
          <SvgIcon name="search-normal" />
        </VBtn>
      </template>

      <v-divider class="mx-2 my-auto" style="height: 28px " vertical :thickness="2" />
      <VBtn variant="elevated" flat rounded="md" color="brand-400" height="40">
        <div class="d-flex align-center ga-2">
          <SvgIcon name="export (1)" />
          <p class="text-capitalize font-600">
            Upload Data
          </p>
        </div>
      </VBtn>
    </template>
  </v-app-bar>
</template>
