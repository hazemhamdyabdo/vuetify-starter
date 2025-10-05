<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useDisplay } from 'vuetify'
import AppSnackbar from '@/components/app/AppSnackbar.vue'
import Bar from '@/components/dashboard/DashboardBar.vue'
import Drawer from '@/components/dashboard/DashboardDrawer.vue'

const rail = ref(false)
const isNavDrawerActive = ref(true)
const { lgAndUp, mdAndDown } = useDisplay()

onMounted(() => {
  navigationDrawer(true)
})

function navigationDrawer(isMounted: boolean) {
  if (lgAndUp.value) {
    rail.value = isMounted ? false : !rail.value
  }

  if (mdAndDown.value) {
    isNavDrawerActive.value = isMounted ? false : !isNavDrawerActive.value
  }
}
</script>

<template>
  <v-layout class="bg-neutral-900 h-100">
    <AppSnackbar />

    <Drawer v-model="isNavDrawerActive" :rail="rail" />

    <section class="w-100 ma-3  bg-white" style="border-radius: 15px; height: calc(100% - 90px)">
      <Bar class="mt-0" @rail:switch="navigationDrawer" />

      <v-main class="bg-neutral-50  h-100 overflow-y-auto pa-0" style="border-radius: 15px; ;  border: 1px solid #E2E8F0">
        <VContainer fluid class="rounded-lg h-100">
          <router-view />
        </VContainer>
      </v-main>
    </section>
  </v-layout>
</template>
