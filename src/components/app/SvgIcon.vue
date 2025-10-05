<script setup lang="ts">
import { computed, defineAsyncComponent, nextTick, ref, watch } from 'vue'

const props = defineProps<{
  name: string
  color?: string
  fill?: string
  hoverColor?: string
  size?: string | number
}>()

const hovering = ref(false)
const svgContainer = ref<HTMLElement | null>(null)

const svgSize = computed(() => {
  if (!props.size)
    return undefined
  return typeof props.size === 'number' ? `${props.size}px` : props.size
})
const dynamicComponent = defineAsyncComponent(
  () => import(`../../assets/icons/${props.name}.svg?component`),
)

function getCurrentColor() {
  return hovering.value ? props.hoverColor || props.color : props.color
}

async function applyColor(times = 50) {
  await nextTick()
  if (!svgContainer.value)
    return

  const svg = svgContainer.value.querySelector('svg')

  if (!svg) {
    if (times > 0) {
      setTimeout(() => applyColor(times - 1), 50)
    }
    return
  }

  const color = getCurrentColor()

  if (color) {
    svg.style.color = color
    svg.style.transition = 'color 0.2s ease'
    svg.style.cursor = 'pointer'
    const fillTargets = svg.querySelectorAll('path, circle, rect, polygon, line, ellipse')
    fillTargets.forEach((el) => {
      el.setAttribute('fill', 'currentColor')
    })
  }

  if (props.fill) {
    svg.style.fill = props.fill
  }

  if (props.size) {
    svg.style.width = svgSize.value
    svg.style.height = svgSize.value
  }
}

watch(
  [hovering, () => props.color, () => props.hoverColor],
  () => {
    applyColor()
  },
  { immediate: true },
)
</script>

<template>
  <div
    ref="svgContainer"
    :style="{
      display: 'inline-flex',
    }"
    @mouseover="hovering = true"
    @mouseleave="hovering = false"
  >
    <component :is="dynamicComponent" />
  </div>
</template>
