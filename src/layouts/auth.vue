<script setup lang="ts">
import AppSnackbar from '@/components/app/AppSnackbar.vue'
import AppThemeToggle from '@/components/app/ThemeToggle.vue'
import { useIsDark } from '@/composables/useIsDark'

const isDark = useIsDark()
</script>

<template>
  <!-- snackbar -->
  <AppSnackbar />
  <!-- end snackbar -->

  <!-- theme toggler -->
  <div class="theme-toggler">
    <AppThemeToggle />
  </div>
  <!-- end theme toggler -->

  <!-- wrapper -->
  <v-sheet
    color="background"
    class="h-100 d-flex align-center"
    :class="{ 'auth-dark-wrapper': isDark }"
  >
    <slot />
  </v-sheet>
  <!-- end wrapper -->
</template>
