<script setup>
import { LineLayer } from '@vue-deckgl-suite/layers'
import { DeckGL, Map } from '@vue-deckgl-suite/maplibre'

const style = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json'
</script>

<template>
  <DeckGL :get-tooltip="({ object }) => object && `height: ${object.value * 5000}m`">
    <Map
      height="100%"
      :style
      :center="[-122.4, 37.74]"
      :zoom="11"
      :max-zoom="20"
      :pitch="30"
      :bearing="0"
      :attribution-control="false"
    />
    <LineLayer
      id="LineLayer"
      data="https://raw.githubusercontent.com/visgl/deck.gl-data/master/website/bart-segments.json"
      :get-source-position="(d) => d.from.coordinates"
      :get-target-position="(d) => d.to.coordinates"
      :get-color="[255, 140, 0]"
      :get-width="12"
      :pickable="true"
    />
  </DeckGL>
</template>
