<script setup lang="ts">
import { computed, ref } from 'vue'

// Reactive data
const selectedFilter = ref('All Missions')
const currentPage = ref(1)
const itemsPerPage = ref(10)

// Sample data
const filterOptions = ['All Missions', 'Active', 'Completed', 'Failed']

const sampleMissions = [
  { id: 'M-001', status: 'Active', location: 'Site Alpha', date: '15 AUG, 2025 - 09:45 AM' },
  { id: 'M-002', status: 'Completed', location: 'Site Beta', date: '22 AUG, 2025 - 11:30 AM' },
  { id: 'M-003', status: 'Failed', location: 'Site Gamma', date: '29 AUG, 2025 - 04:12 PM' },
  { id: 'M-004', status: 'Active', location: 'Site Delta', date: '05 SEP, 2025 - 01:20 PM' },
  { id: 'M-005', status: 'Completed', location: 'Site Echo', date: '12 SEP, 2025 - 10:05 AM' },
]

// Computed properties
const totalPages = computed(() => Math.ceil(sampleMissions.length / itemsPerPage.value))

// Methods
function getStatusColor(status: string) {
  switch (status) {
    case 'Active':
      return 'brand-500'
    case 'Completed':
      return 'success'
    case 'Failed':
      return 'error'
    default:
      return 'neutrals-400'
  }
}
</script>

<template>
  <div class="figma-design-example ">
    <!-- Dashboard Header -->
    <div
      class="bg-neutrals-white px-3xl py-xl border-neutrals-100"
      style="border-bottom: 1px solid"
    >
      <h1 class="heading-sm-medium color-neutrals-900">
        Drone Mining Dashboard
      </h1>
      <p class="body-text-md-book color-neutrals-600 my-s">
        Monitor your mining operations with real-time data
      </p>
    </div>

    <!-- Metrics Cards -->
    <div class="bg-neutrals-25 p-3xl">
      <div class="metrics-grid gap-xl">
        <!-- Total Missions Card -->
        <v-card class="bg-neutrals-white rounded-s" elevation="0">
          <v-card-text class="p-xl">
            <div class="d-flex align-center gap-s mb-m">
              <v-icon color="brand-500" size="20">
                mdi-rocket-launch
              </v-icon>
              <span class="body-text-md-medium color-neutrals-600">Total Missions</span>
            </div>
            <div class="d-flex align-center justify-space-between">
              <div>
                <h2 class="heading-sm-medium color-neutrals-900">
                  $3,257
                </h2>
                <div class="d-flex align-center gap-s mt-s">
                  <v-icon color="success" size="16">
                    mdi-arrow-up
                  </v-icon>
                  <span class="body-text-sm-book color-success">7.3%</span>
                </div>
              </div>
              <div class="chart-placeholder bg-brand-50 rounded-s" />
            </div>
          </v-card-text>
        </v-card>

        <!-- Critical Alerts Card -->
        <v-card class="bg-neutrals-white rounded-s" elevation="0">
          <v-card-text class="p-xl">
            <div class="d-flex align-center gap-s mb-m">
              <v-icon color="error" size="20">
                mdi-alert-circle
              </v-icon>
              <span class="body-text-md-medium color-neutrals-600">Critical Alerts</span>
            </div>
            <div class="d-flex align-center justify-space-between">
              <div>
                <h2 class="heading-sm-medium color-neutrals-900">
                  562,195
                </h2>
                <div class="d-flex align-center gap-s mt-s">
                  <v-icon color="error" size="16">
                    mdi-arrow-up
                  </v-icon>
                  <span class="body-text-sm-book color-error">15.3%</span>
                </div>
              </div>
              <div class="chart-placeholder bg-brand-50 rounded-s" />
            </div>
          </v-card-text>
        </v-card>

        <!-- Success Rate Card -->
        <v-card class="bg-neutrals-white rounded-s" elevation="0">
          <v-card-text class="p-xl">
            <div class="d-flex align-center gap-s mb-m">
              <v-icon color="success" size="20">
                mdi-check-circle
              </v-icon>
              <span class="body-text-md-medium color-neutrals-600">Success Rate</span>
            </div>
            <div class="d-flex align-center justify-space-between">
              <div>
                <h2 class="heading-sm-medium color-neutrals-900">
                  959,562
                </h2>
                <div class="d-flex align-center gap-s mt-s">
                  <v-icon color="success" size="16">
                    mdi-arrow-up
                  </v-icon>
                  <span class="body-text-sm-book color-success">15.3%</span>
                </div>
              </div>
              <div class="chart-placeholder bg-brand-50 rounded-s" />
            </div>
          </v-card-text>
        </v-card>
      </div>
    </div>

    <!-- Data Table Section -->
    <div class="bg-neutrals-white p-3xl">
      <div class="d-flex align-center justify-space-between mb-xl">
        <h2 class="heading-sm-medium color-neutrals-900">
          Recent Missions
        </h2>
        <div class="d-flex align-center gap-m">
          <v-btn
            variant="outlined"
            color="neutrals-400"
            class="body-text-md-medium"
            prepend-icon="mdi-filter"
          >
            Filter
          </v-btn>
          <v-select
            v-model="selectedFilter"
            :items="filterOptions"
            variant="outlined"
            density="compact"
            class="filter-select"
            hide-details
          />
        </div>
      </div>

      <!-- Sample Table -->
      <v-table class="rounded-s border-neutrals-100" style="border: 1px solid">
        <thead class="bg-neutrals-25">
          <tr>
            <th class="body-text-md-medium color-neutrals-600 px-xl py-m">
              Mission ID
            </th>
            <th class="body-text-md-medium color-neutrals-600 px-xl py-m">
              Status
            </th>
            <th class="body-text-md-medium color-neutrals-600 px-xl py-m">
              Location
            </th>
            <th class="body-text-md-medium color-neutrals-600 px-xl py-m">
              Date
            </th>
            <th class="body-text-md-medium color-neutrals-600 px-xl py-m">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="mission in sampleMissions" :key="mission.id">
            <td class="body-text-md-book color-neutrals-900 px-xl py-m">
              {{ mission.id }}
            </td>
            <td class="px-xl py-m">
              <v-chip
                :color="getStatusColor(mission.status)"
                size="small"
                class="body-text-sm-medium"
              >
                {{ mission.status }}
              </v-chip>
            </td>
            <td class="body-text-md-book color-neutrals-600 px-xl py-m">
              {{ mission.location }}
            </td>
            <td class="body-text-md-book color-neutrals-600 px-xl py-m">
              {{ mission.date }}
            </td>
            <td class="px-xl py-m">
              <v-btn icon="mdi-dots-horizontal" variant="text" size="small" color="neutrals-400" />
            </td>
          </tr>
        </tbody>
      </v-table>

      <!-- Pagination -->
      <div class="d-flex align-center justify-space-between mt-xl">
        <div class="d-flex align-center gap-s">
          <v-icon color="neutrals-400" size="14">
            mdi-information
          </v-icon>
          <span class="body-text-md-book color-neutrals-500">30,365 in total</span>
        </div>
        <div class="d-flex align-center gap-3xl">
          <v-select
            v-model="itemsPerPage"
            :items="[10, 25, 50, 100]"
            variant="outlined"
            density="compact"
            prefix="Show"
            class="items-per-page-select"
            hide-details
          />
          <v-pagination
            v-model="currentPage"
            :length="totalPages"
            :total-visible="5"
            color="brand-500"
            class="figma-pagination"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.figma-design-example {
  min-height: 100vh;
  background-color: var(--color-neutrals-50);
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--spacing-xl);
}

.chart-placeholder {
  width: 133px;
  height: 56px;
  background: linear-gradient(135deg, var(--color-brand-50) 0%, var(--color-brand-500) 100%);
  opacity: 0.1;
}

.filter-select {
  min-width: 150px;
}

.items-per-page-select {
  min-width: 120px;
}

// Custom Vuetify component styling using Figma variables
:deep(.v-card) {
  border: 1px solid var(--color-neutrals-100);
}

:deep(.v-table) {
  .v-table__wrapper > table > thead > tr > th {
    background-color: var(--color-neutrals-25);
    border-bottom: 1px solid var(--color-neutrals-100);
  }

  .v-table__wrapper > table > tbody > tr > td {
    border-bottom: 1px solid var(--color-neutrals-100);
  }
}

:deep(.v-btn) {
  font-family: var(--font-family-body);
  font-weight: var(--font-weights-medium);
  border-radius: var(--border-radius-s);
}

:deep(.v-select) {
  font-family: var(--font-family-body);

  .v-field {
    border-radius: var(--border-radius-s);
  }
}

:deep(.v-chip) {
  border-radius: var(--border-radius-pill);
}

:deep(.figma-pagination) {
  .v-pagination__item {
    border-radius: var(--border-radius-pill);
    font-family: var(--font-family-body);
    font-weight: var(--font-weights-medium);
  }
}
</style>
