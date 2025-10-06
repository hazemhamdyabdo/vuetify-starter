<script setup>
import { useDisplay } from 'vuetify'
import useNavActions from '@/composables/shared/useNavActions'
import SvgIcon from '../app/SvgIcon.vue'

defineEmits(['railSwitch'])

const breadcrumbs = [
  { to: '/', title: 'Home', icon: 'home' },
  { to: '/dashboard', title: 'Dashboard', icon: 'home' },
]

const { lgAndUp } = useDisplay()
const { actions } = useNavActions()
</script>

<template>
  <v-app-bar :style="{ position: 'static', width: 'calc(100% )', borderRadius: '10px 10px 0 0', left: '89px' }" elevation="0" prominent class="px-6">
    <VBtn variant="outlined" rounded="md" color="neutral-200" class="pa-0 ma-0" min-width="41">
      <VIcon color="neutral-700" icon="mdi-chevron-left" size="28" />
    </VBtn>

    <v-breadcrumbs :items="breadcrumbs" class="ms-1">
      <template #item="{ item, index }">
        <span v-if="index === 0 && item.to !== '/dashboard'" class="mt-2">
          <SvgIcon :name="item.icon" />
        </span>
        <span
          v-else-if="index === breadcrumbs.length - 1 && item.to !== '/'"
          class=" text-neutral-900 font-400 mt-1 "
        >
          {{ item.title }}
        </span>
        <router-link v-else :to="item.to" class="text-decoration-none text-neutral-300 mt-1">
          {{ item.title }}
        </router-link>
      </template>
      <template #divider>
        <SvgIcon name="slash-divider" class="mt-2" />
      </template>
    </v-breadcrumbs>
    <v-spacer />

    <template #append>
      <template v-if="lgAndUp">
        <VBtn variant="outlined" rounded="md" color="neutral-200" class="pa-0 ma-0" min-width="45">
          <SvgIcon name="search-normal" />
        </VBtn>
      </template>
      <VBtn
        v-for="action in actions.slice(1)"
        v-show="action.visible !== false"
        :key="action.label"
        :color="action.color"
        :variant="action.variant"
        flat
        rounded="md"
        height="40"
        class="ms-3"
        @click="action.onClick"
      >
        <div class="d-flex align-center ga-2">
          <SvgIcon :name="action.icon" />
          <p class="text-capitalize font-600 " :class="action.textColor ? `text-${action.textColor}` : ''">
            {{ action.label }}
          </p>
        </div>
      </VBtn>

      <v-divider class="mx-2 my-auto" style="height: 28px " vertical :thickness="2" />
      <VBtn
        v-for="action in actions.slice(0, 1)"
        v-show="action.visible !== false"
        :key="action.label"
        :color="action.color"
        :variant="action.variant"
        flat
        rounded="md"
        height="40"
        @click="action.onClick"
      >
        <div class="d-flex align-center ga-2">
          <SvgIcon :name="action.icon" />
          <p class="text-capitalize font-600" :class="action.textColor ? `text-${action.textColor}` : ''">
            {{ action.label }}
          </p>
        </div>
      </VBtn>
    </template>
  </v-app-bar>
</template>
