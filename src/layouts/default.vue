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
  <v-layout>
    <!-- snackbar -->
    <AppSnackbar />
    <!-- end snackbar -->

    <!-- sidebar -->
    <Drawer v-model="isNavDrawerActive" :rail="rail" />
    <!-- end sidebar -->

    <!-- navbar -->
    <Bar @rail:switch="navigationDrawer" />
    <!-- end navbar -->

    <!-- content -->
    <v-main>
      <div class="pa-4 pa-lg-6">
        <router-view />
      </div>
    </v-main>
    <!-- end content -->
  </v-layout>
</template>
