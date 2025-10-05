<script lang="ts" setup>
import SvgIcon from '../app/SvgIcon.vue'

const items = [
  {
    title: 'Select date',
    icon: 'calendar',
  },
  {
    title: 'Export',
    icon: 'export',
  },
]

const overviewData = [
  {
    title: 'Total Missions',
    count: 3257,
    change: -7.3,
    trend: [100, 120, 180, 90, 160, 140, 170],
    unit: '$',
  },
  {
    title: 'Critical Alerts',
    count: 562195,
    change: 15.3,
    trend: [400000, 450000, 490000, 500000, 530000, 560000, 562195],
  },
  {
    title: 'Total Missions',
    count: 4846,
    change: -7.3,
    trend: [4800, 4700, 4600, 4500, 4700, 4800, 4846],
  },
  {
    title: 'Success Rate',
    count: 959562,
    change: 15.3,
    trend: [920000, 940000, 950000, 952000, 958000, 959000, 959562],
  },
  {
    title: 'Total Missions',
    count: 3257,
    change: -7.3,
    trend: [100, 120, 180, 90, 160, 140, 170],
    unit: '$',
  },
  {
    title: 'Success Rate',
    count: 959562,
    change: 15.3,
    trend: [920000, 940000, 950000, 952000, 958000, 959000, 959562],
  },
  {
    title: 'Success Rate',
    count: 959562,
    change: 15.3,
    trend: [920000, 940000, 950000, 952000, 958000, 959000, 959562],
  },
]

const tab = ref(1)

const datasetTabs = [
  {
    name: 'Uploads',
    value: 1,
  },
  {
    name: 'Processing Queue',
    value: 2,
  },
  {
    name: 'Detections',
    value: 3,
  },
  {
    name: 'Reports',
    value: 4,
  },
]

const headers = [
  { title: 'Name', key: 'name' },
  { title: 'Email', key: 'email' },
  { title: 'Role', key: 'role' },
]

const parsers = [
  { name: 'Parser 1', email: 'parser1@example.com', role: 'Admin' },
  { name: 'Parser 2', email: 'parser2@example.com', role: 'User' },
  { name: 'Parser 3', email: 'parser3@example.com', role: 'Admin' },
]

const meta = {
  per_page: 10,
}

const search = ref('')
</script>

<template>
  <VContainer fluid class="pa-0 d-flex flex-column ga-5">
    <section class="d-flex align-center gap-2 justify-space-between">
      <h3 class="text-24 font-500" v-text="'Overview'" />

      <section class="d-flex align-center ga-2">
        <VCard v-for="item in items" :key="item.title" variant="outlined" rounded="md" class=" border-sm bg-white pa-3 d-flex align-center justify-space-between ga-8">
          <div class="d-flex align-center ga-2">
            <SvgIcon :name="item.icon" />
            <p class="text-neutral-500 font-300">
              {{ item.title }}
            </p>
          </div>
          <SvgIcon name="arrow-down-02" />
        </VCard>
      </section>
    </section>

    <section class="d-flex align-center ga-4 flex-wrap">
      <VCard v-for="(item, index) in overviewData" :key="item.title" rounded="lg" class="flex-grow-1 pa-4 bg-white border-0" :width="index > 3 ? '30%' : '20%'">
        <p class="text-16 text-neutral-400 font-500 mb-2">
          {{ item.title }}
        </p>
        <section class="d-flex align-center justify-space-between ga-8">
          <div class="d-flex align-center ga-1 flex-column pa-0 mx-0">
            <span class="font-600 text-20 " v-text="item.count" />
            <div class="d-flex align-center ga-2 ">
              <SvgIcon :name="item.change > 0 ? 'trend-up' : 'trend-down'" />
              <span class="font-600 text-14" :class="item.change > 0 ? 'text-success' : 'text-error'" v-text="`${item.change}%`" />
            </div>
          </div>
          <SvgIcon name="Chart Line Round" />
        </section>
      </VCard>
    </section>

    <section>
      <v-tabs
        v-model="tab"
        class="pa-2  text-neutral-500 rounded-md"
        selected-class="text-white"
        height="56"
      >
        <v-tab
          v-for="item in datasetTabs"
          :key="item.value"
          :text="item.name"
          :value="item.value"
          height="40"
          class="rounded-md"
          selected-class="border-0 bg-brand-500 rounded font-600 text-capitalize rounded-md"
        />
      </v-tabs>
      <v-window v-model="tab">
        <v-window-item :value="1">
          <VCard variant="outlined" rounded="lg" class="flex-grow-1 pa-4 bg-white border-0">
            <div class="d-flex align-center ga-2 justify-space-between">
              <div class="w-25">
                <VTextField
                  v-model="search"
                  label=""
                  placeholder="Search..."
                  color="primary"
                  density="compact"
                  variant="outlined"
                  class="w-100 "
                  hide-details
                  single-line
                >
                  <template #prepend-inner>
                    <SvgIcon name="search-normal" class="me-2" />
                  </template>
                </VTextField>
              </div>
              <VBtn variant="outlined" color="neutral-200 rounded-md " height="45">
                <SvgIcon name="setting-4" class="me-2" />
                <span class="font-400 text-14 text-neutral-400 text-capitalize">
                  Filter
                </span>
              </VBtn>
            </div>
            <VDataTable
              color="primary"
              item-value="id"
              fixed-header
              :headers="headers"
              :items="parsers"
              :items-per-page="meta.per_page"
              class="group-data-table mt-4"
              style="height: 70vh"
              show-select
            />
          </VCard>
        </v-window-item>
        <v-window-item :value="2">
          <v-card flat>
            <v-card-text>
              <p>Content 2</p>
            </v-card-text>
          </v-card>
        </v-window-item>
        <v-window-item :value="3">
          <v-card flat>
            <v-card-text>
              <p>Content 3</p>
            </v-card-text>
          </v-card>
        </v-window-item>
      </v-window>
    </section>
  </VContainer>
</template>
