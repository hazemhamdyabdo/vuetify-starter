<script setup lang="ts">
import { useDisplay } from 'vuetify'
import AppThemeToggle from '@/components/app/ThemeToggle.vue'

defineEmits(['railSwitch'])

const { lgAndUp } = useDisplay()
</script>

<template>
  <v-app-bar :style="{ position: 'fixed', width: 'calc(100% - 85px)', borderRadius: '0px 10px 0 0' }" elevation="0" prominent>
    <v-app-bar-nav-icon
      variant="text"
      color="grey-darken-1"
      :ripple="false"
      @click.stop="$emit('railSwitch')"
    />

    <v-toolbar-title text="Brand" class="text-uppercase text-medium-emphasis" />

    <v-spacer />

    <template #append>
      <template v-if="lgAndUp">
        <v-btn variant="text">
          Home
        </v-btn>

        <v-btn variant="text">
          Blog
        </v-btn>
      </template>

      <v-divider class="mx-2 my-auto" style="height: 16px" inset vertical />

      <AppThemeToggle />
    </template>
  </v-app-bar>
</template>
