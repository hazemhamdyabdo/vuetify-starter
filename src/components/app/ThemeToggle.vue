<script setup lang="ts">
import { useTheme } from 'vuetify'

const { global } = useTheme()
const icon = computed(() =>
  global.name.value === 'dark' ? 'mdi-weather-night' : 'mdi-weather-sunny',
)

function switchTheme() {
  global.name.value = global.name.value === 'dark' ? 'light' : 'dark'
}
</script>

<template>
  <v-btn
    variant="text"
    color="medium-emphasis"
    icon
    class="text-capitalize px-3"
    @click="switchTheme"
  >
    <v-icon :icon="icon" size="24" />
  </v-btn>
</template>
