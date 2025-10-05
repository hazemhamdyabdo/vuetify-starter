import type { SnackbarOptions } from '@/types'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const isLoading = ref(false)
  const mode = ref('light')
  const auth = {
    homeURL: '/dashboard',
  }
  const locale = ref({
    default: 'ar',
    current: 'ar',
  })
  const snackbar = ref<SnackbarOptions>({
    message: '',
    show: false,
  })
  const defaultSnackbarOptions: Partial<SnackbarOptions> = {
    color: 'neutral-700',
    timeout: 2000,
    location: 'bottom',
  }

  const init = () => {
    console.log('init app store')
  }

  const notify = (options: SnackbarOptions | string) => {
    if (typeof options === 'string') {
      snackbar.value = {
        ...defaultSnackbarOptions,
        message: options,
        type: 'success',
        show: true,
      }
      return
    }

    snackbar.value = {
      ...defaultSnackbarOptions,
      ...options,
      show: true,
    }
  }

  const setLocale = (newLocal: string) => {
    locale.value.current = newLocal || locale.value.default
  }

  const setMode = (newMode: string) => {
    mode.value = newMode || mode.value
  }

  const loading = () => {
    isLoading.value = true
  }

  const loaded = () => {
    isLoading.value = false
  }

  interface Path {
    path?: string
  }

  interface Breadcrumb {
    text: string
    to: Path
  }
  const breadcrumb = ref<Breadcrumb[]>([])
  const setBreadcrumb = (payload: Breadcrumb[]) => {
    if (!payload.length) {
      breadcrumb.value = []
    }
    breadcrumb.value = payload
  }

  return {
    isLoading,
    mode,
    auth,
    locale,
    snackbar,
    breadcrumb,
    setBreadcrumb,
    init,
    notify,
    setLocale,
    setMode,
    loading,
    loaded,
  }
})
