<script setup lang="ts">
import SvgIcon from '../app/SvgIcon.vue'

// prettier-ignore

const mainLinks = [
  { to: '/dashboard/home', icon: 'menu-btn', title: 'Home' },
  { to: '/dashboard/activities', icon: 'activity', title: 'Activities' },
  { to: '/dashboard/settings/info', icon: 'map', title: 'Settings' },
]

const dataLinks = [
  { to: '/dashboard/projects', icon: 'document-upload', title: 'Projects' },
  { to: '/dashboard/settings/info', icon: 'Union', title: 'Settings' },
  { to: '/dashboard/settings/info', icon: 'chart', title: 'Settings' },
  { to: '/dashboard/settings/info', icon: 'note', title: 'Settings' },
]

const generalLinks = [
  { to: '/logout', icon: 'notifications', title: 'Logout' },
  { to: '/logout', icon: 'settings-icon', title: 'Settings' },
  { to: '/logout', icon: 'profile-icon', title: 'Profile' },
]
</script>

<template>
  <v-navigation-drawer elevation="0" color="neutral-900" :style="{ position: 'static' }" :border="0" :width="70">
    <template #prepend>
      <v-list-item lines="two" density="default" class="text-center">
        <v-img src="/DM-logo.png" width="120" class="mx-auto" />
      </v-list-item>
    </template>

    <v-list
      density="compact"
      nav

      class="d-flex justify-center align-center flex-column mt-10 ga-0 drawer"
    >
      <div>
        <p class="text-12 text-neutral-300 text-center">
          Main
        </p>
        <router-link v-for="link in mainLinks" :key="link.to" :to="link.to">
          <v-list-item base-color="white" :active="link.to === $route.path">
            <v-tooltip bottom>
              <template #activator="{ props }">
                <div v-bind="props">
                  <SvgIcon :name="link.icon" />
                </div>
              </template>
              <span>{{ link.title }}</span>
            </v-tooltip>
          </v-list-item>
        </router-link>
      </div>

      <div class="mt-2">
        <p class="text-12 text-neutral-300 text-center">
          Data
        </p>
        <router-link v-for="link in dataLinks" :key="link.to" :to="link.to">
          <v-list-item base-color="white" :active="link.to === $route.path">
            <v-tooltip bottom>
              <template #activator="{ props }">
                <div v-bind="props">
                  <SvgIcon :name="link.icon" />
                </div>
              </template>
              <span>{{ link.title }}</span>
            </v-tooltip>
          </v-list-item>
        </router-link>
      </div>
    </v-list>
    <template #append>
      <v-list
        density="compact"
        nav
        class="d-flex justify-center align-center ga-0 flex-column mt-0 drawer"
      >
        <RouterLink v-for="link in generalLinks" :key="link.to" :to="link.to">
          <v-list-item>
            <v-tooltip bottom>
              <template #activator="{ props }">
                <div v-bind="props">
                  <SvgIcon :name="link.icon" />
                </div>
              </template>
              <span>{{ link.title }}</span>
            </v-tooltip>
          </v-list-item>
        </RouterLink>
      </v-list>
    </template>
  </v-navigation-drawer>
</template>

<style>
.v-list-item--density-comfortable:not(.v-list-item--nav).v-list-item--one-line:not(.v-list-item--active) {
  color: #303040 !important;
}
</style>
