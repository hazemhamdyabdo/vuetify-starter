<script setup lang="ts">
import { useRouter } from 'vue-router'
import OverviewFilter from '@/components/home/OverviewFilter.vue'

const router = useRouter()

function handleLogout() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('authToken')
  }

  router.push({ name: 'login' })
}
</script>

<template>
  <section>
    <OverviewFilter />
  </section>
</template>
