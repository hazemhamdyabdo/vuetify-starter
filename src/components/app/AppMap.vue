<script lang="ts" setup>
import type { MapProps } from './types'
import { Map as GoogleMap } from '@vue-deckgl-suite/google-maps'
import { Map as MapLibre } from '@vue-deckgl-suite/maplibre'

const props = withDefaults(defineProps<MapProps>(), {
  provider: 'maplibre',
  mapStyle: 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
  height: '100%',
  width: '100%',
})

const Map = computed<any>(() => {
  if (props.provider === 'google-maps') {
    return GoogleMap
  }
  return MapLibre
})
const mapRef = ref<any>(null)

defineExpose({
  map: mapRef,
})
</script>

<template>
  <Map ref="mapRef" v-bind="props" :style="mapStyle" />
</template>
