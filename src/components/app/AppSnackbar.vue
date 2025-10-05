<script setup lang="ts">
import { computed } from 'vue'
import SvgIcon from '@/components/app/SvgIcon.vue'
import { useAppStore } from '@/stores/app/index'

const appStore = useAppStore()
const options = computed(() => appStore.snackbar)
const iconMap = {
  success: 'done',
  error: 'error',
  warning: 'warning',
  info: 'info',
}
const icon = computed(() => {
  if (options.value.icon)
    return options.value.icon
  return iconMap[options.value.type as keyof typeof iconMap] ?? ''
})
</script>

<template>
  <v-snackbar
    v-model="options.show"
    :color="options.color"
    :timeout="options.timeout"
    :location="options.location as any"
  >
    <div class="d-flex flex-column ga-1">
      <div class="d-flex align-start ga-2">
        <SvgIcon :name="icon" />
        <div class="d-flex flex-column">
          <span>{{ options.message }}</span>
          <p v-if="options.description" class="text-caption mt-1 text-neutral-300 text-opacity-80">
            {{ options.description }}
          </p>
        </div>
      </div>
    </div>
    <template #actions>
      <v-btn
        v-if="options.undo"
        color="white"
        variant="text"
        rounded
        @click="appStore.snackbar.undo"
      >
        <span class="font-bold">{{ options.actionText || 'Undo' }}</span>
      </v-btn>
      <v-btn v-else color="white" variant="text" rounded @click="appStore.snackbar.show = false">
        <SvgIcon name="close-icon" color="white" />
      </v-btn>
    </template>
  </v-snackbar>
</template>
