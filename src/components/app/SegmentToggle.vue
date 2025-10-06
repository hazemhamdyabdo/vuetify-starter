<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import SvgIcon from './SvgIcon.vue'

type ToggleValue = 'grid' | 'list'

const props = withDefaults(defineProps<{
  modelValue: ToggleValue
  disabled?: boolean
  /** Width/height of a single segment (px). Keeps layout crisp */
  size?: number
}>(), {
  disabled: false,
  size: 36,
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: ToggleValue): void
  (e: 'change', value: ToggleValue): void
}>()

const options: Array<{ value: ToggleValue, label: string, icon: 'grid' | 'list' }> = [
  { value: 'grid', label: 'Grid view', icon: 'grid' },
  { value: 'list', label: 'List view', icon: 'list' },
]

const activeIndex = computed(() => options.findIndex(o => o.value === props.modelValue))

function setValue(v: ToggleValue) {
  if (props.disabled || v === props.modelValue)
    return
  emit('update:modelValue', v)
  emit('change', v)
}

function onKeydown(e: KeyboardEvent) {
  if (props.disabled)
    return
  if (['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) {
    e.preventDefault()
  }
  if (e.key === 'ArrowRight') {
    const next = options[(activeIndex.value + 1) % options.length]
    setValue(next!.value)
  }
  else if (e.key === 'ArrowLeft') {
    const prev = options[(activeIndex.value - 1 + options.length) % options.length]
    setValue(prev!.value)
  }
  else if (e.key === 'Home') {
    setValue(options[0]!.value)
  }
  else if (e.key === 'End') {
    setValue(options![options.length - 1]!.value)
  }
}

const root = ref<HTMLElement>()
onMounted(() => {
  // Ensure proper focus ring behavior when tabbing
  root.value?.addEventListener('mousedown', () => root.value?.classList.add('is-mouse'))
  window.addEventListener('keydown', () => root.value?.classList.remove('is-mouse'))
})
</script>

<template>
  <div
    ref="root"
    class="seg-toggle"
    :class="{ 'is-disabled': disabled }"
    role="tablist"
    aria-label="View toggle"
    tabindex="0"
    :style="{ '--seg-size': `${size}px`, 'background': '#E2E8F0' }"
    @keydown="onKeydown"
  >
    <!-- sliding indicator -->
    <div
      class="seg-toggle__indicator"
      :style="{ transform: `translateX(${activeIndex * 100}%)` }"
      aria-hidden="true"
    />

    <button
      v-for="(opt) in options"
      :key="opt.value"
      class="seg-toggle__btn"
      :class="{ 'is-active': modelValue === opt.value }"
      role="tab"
      :aria-selected="modelValue === opt.value"
      :tabindex="modelValue === opt.value ? 0 : -1"
      :disabled="disabled"
      @click="setValue(opt.value)"
    >
      <SvgIcon v-if="opt.icon === 'grid'" name="folder-open" />
      <SvgIcon v-else name="row-vertical" />
      <span class="sr-only">{{ opt.label }}</span>
    </button>
  </div>
</template>

<style scoped lang="scss">
.seg-toggle {
  // tokens
  --seg-bg: #f3f6f9;
  --seg-ring: #dce3ea;
  --seg-active-bg: #fff;
  --seg-hover: #eef3f8;
  --seg-stroke: #1f2937;
  --seg-active-stroke: #1e88e5;
  --seg-radius: 12px;
  --seg-gap: 6px;
  --seg-size: 36px; // overridden by prop
  --seg-padding: 4px;

  position: relative;
  display: inline-grid;
  grid-auto-flow: column;
  align-items: center;
  gap: var(--seg-gap);
  background: var(--seg-bg);
  padding: var(--seg-padding);
  border-radius: var(--seg-radius);
  box-shadow: inset 0 0 0 1px var(--seg-ring);
  outline: none;

  &:focus-visible:not(.is-mouse) {
    box-shadow:
      0 0 0 2px rgba(30, 136, 229, 0.15),
      inset 0 0 0 1px var(--seg-active-stroke);
  }

  &.is-disabled {
    opacity: 0.6;
    pointer-events: none;
  }
}

.seg-toggle__indicator {
  position: absolute;
  top: var(--seg-padding);
  left: 5px;
  width: calc(var(--seg-size) + var(--seg-gap)); // btn width incl. gap
  height: calc(var(--seg-size));
  background: var(--seg-active-bg);
  border-radius: calc(var(--seg-radius) - 2px);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.06);
  transition: transform 200ms ease;
  z-index: 0;
  // tighten width so indicator aligns when gap present
  width: 40px;
}

.seg-toggle__btn {
  position: relative;
  z-index: 1;
  width: var(--seg-size);
  height: var(--seg-size);
  border: 0;
  background: transparent;
  border-radius: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  transition: background-color 160ms ease;

  &:hover {
    background: var(--seg-hover);
  }

  &.is-active {
    background: transparent; // indicator sits behind
  }

  .icon {
    width: 20px;
    height: 20px;
    fill: none;
    stroke: var(--seg-stroke);
    transition: stroke 160ms ease;
  }

  &.is-active .icon {
    stroke: var(--seg-active-stroke);
  }
}

/* A11y helpers */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
</style>
