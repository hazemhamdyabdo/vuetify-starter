<script setup>
// import { Map } from '@vue-deckgl-suite/google-maps'
import { ColumnLayer } from '@vue-deckgl-suite/layers'
import { DeckGL } from '@vue-deckgl-suite/maplibre'
import MaplibreMap from '@/components/app/MaplibreMap.vue'

const style = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json'
</script>

<template>
  <DeckGL :get-tooltip="({ object }) => object && `height: ${object.value * 5000}m`">
    <MaplibreMap
      height="100vh"
      :map-style="style"
    />
    <ColumnLayer
      id="ColumnLayer"
      data="https://raw.githubusercontent.com/visgl/deck.gl-data/master/website/hexagons.json"
      :disk-resolution="12"
      :extruded="true"
      :radius="250"
      :elevation-scale="5000"
      :get-elevation="(d) => d.value"
      :get-fill-color="(d) => [48, 128, d.value * 255, 255]"
      :get-position="(d) => d.centroid"
      :pickable="true"
    />
  </DeckGL>
</template>
