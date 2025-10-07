<script lang="ts" setup>
interface Props {
  totalItems?: number
  currentPage?: number
  itemsPerPage?: number
  showInfo?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  totalItems: 0,
  showInfo: true,
})

const currentPage = defineModel('current-page', {
  type: Number,
  default: 1,
})
const itemsPerPage = defineModel('items-per-page', {
  default: 10,
  type: Number,
})

const totalPages = computed(() => Math.ceil(props.totalItems / itemsPerPage.value))

const startItem = computed(() => {
  if (props.totalItems === 0)
    return 0
  return (currentPage.value - 1) * itemsPerPage.value + 1
})

const endItem = computed(() => {
  const end = currentPage.value * itemsPerPage.value
  return Math.min(end, props.totalItems)
})

const visiblePages = computed(() => {
  const pages = []
  const maxVisible = 5
  let start = Math.max(1, currentPage.value - Math.floor(maxVisible / 2))
  const end = Math.min(totalPages.value, start + maxVisible - 1)

  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1)
  }

  for (let i = start; i <= end; i++) {
    pages.push(i)
  }

  return pages
})

function goToPage(page: number) {
  if (page >= 1 && page <= totalPages.value && page !== currentPage.value) {
    currentPage.value = page
  }
}

function goToPrevious() {
  if (currentPage.value > 1) {
    goToPage(currentPage.value - 1)
  }
}

function goToNext() {
  if (currentPage.value < totalPages.value) {
    goToPage(currentPage.value + 1)
  }
}

const itemsPerPageOptions = [10, 25, 50, 100]

function updateItemsPerPage(newItemsPerPage: number) {
  itemsPerPage.value = newItemsPerPage
  // Reset to first page when changing items per page
  if (currentPage.value > 1) {
    currentPage.value = 1
  }
}
</script>

<template>
  <section class="d-flex align-center justify-space-between pa-4">
    <!-- Items info -->
    <div v-if="showInfo" class="d-flex ga-1 align-center">
      <VIcon icon="mdi-information-outline" color="neutral-400" size="16" />
      <p class="text-neutral-400 text-14 font-400">
        {{ totalItems > 0 ? `${startItem}-${endItem} of ${totalItems.toLocaleString()}` : '0 items' }}
      </p>
    </div>

    <div class="d-flex align-center ga-2">
      <div class="d-flex align-center ga-2">
        <VSelect
          :model-value="itemsPerPage"
          :items="itemsPerPageOptions"
          variant="outlined"
          density="compact"
          hide-details
          class="items-per-page-select"
          style="width: 80px;"
          @update:model-value="updateItemsPerPage"
        />
      </div>

      <div v-if="totalPages > 1" class="d-flex align-center ga-1">
        <VBtn
          icon
          variant="text"
          size="small"
          :disabled="currentPage <= 1"
          @click="goToPrevious"
        >
          <VIcon icon="mdi-chevron-left" />
        </VBtn>

        <VBtn
          v-if="visiblePages[0]! > 1"
          variant="text"
          size="small"
          @click="goToPage(1)"
        >
          1
        </VBtn>

        <span v-if="visiblePages[0]! > 2" class="text-neutral-400 px-2">...</span>

        <VBtn
          v-for="page in visiblePages"
          :key="page"
          :variant="page === currentPage ? 'elevated' : 'text'"
          :color="page === currentPage ? 'brand-50' : 'neutral-400'"
          flat
          rounded="full"
          min-width="40"
          @click="goToPage(page) "
        >
          {{ page }}
        </VBtn>

        <span v-if="visiblePages[visiblePages.length - 1]! < totalPages - 1" class="text-neutral-400 px-2">...</span>

        <VBtn
          v-if="visiblePages[visiblePages.length - 1]! < totalPages"
          variant="text"
          size="small"
          @click="goToPage(totalPages)"
        >
          {{ totalPages }}
        </VBtn>

        <!-- Next button -->
        <VBtn
          icon
          variant="text"
          size="small"
          :disabled="currentPage >= totalPages"
          @click="goToNext"
        >
          <VIcon icon="mdi-chevron-right" />
        </VBtn>
      </div>
    </div>
  </section>
</template>

<style scoped>
.items-per-page-select :deep(.v-field) {
  font-size: 14px;
}

.items-per-page-select :deep(.v-field__input) {
  min-height: 32px;
  padding: 4px 8px;
}
</style>
