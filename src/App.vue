<script setup lang="ts">
const count = ref(0)
const router = useRouter()
console.log(router)
</script>

<template>
  <h1>You did it!</h1>
  <p>
    Visit <a href="https://vuejs.org/" target="_blank" rel="noopener">vuejs.org</a> to read the
    documentation
  </p>
  <VBtn @click="count++">Button</VBtn>
  <p>{{ count }}</p>
</template>

<style scoped></style>
