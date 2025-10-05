<script setup lang="ts">
import { useRouter } from 'vue-router'
import FigmaDesignExample from '@/components/FigmaDesignExample.vue'

const router = useRouter()

function handleLogout() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('authToken')
  }

  router.push({ name: 'login' })
}
</script>

<template>
  <VContainer class="py-10">
    <VRow>
      <FigmaDesignExample />
    </VRow>
  </VContainer>
</template>
