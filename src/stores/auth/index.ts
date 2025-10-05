import { useLocalStorage } from '@vueuse/core'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../app'

export const useAuthStore = defineStore('auth', () => {
  // const { login, logout } = useAuthApi()

  const router = useRouter()
  const { notify } = useAppStore()

  const _isLoggedIn = ref(false)
  const isLoading = ref(false)
  const user = ref({})
  const permissions = ref({})
  const _token = ref(null)
  const token = computed(() => _token.value || useLocalStorage('token', null).value)
  const isLoggedIn = computed(() => _isLoggedIn.value || token.value)

  const loading = () => {
    isLoading.value = true
  }
  const loaded = () => {
    isLoading.value = false
  }

  const login = async (form: any) => {
    console.log(form)
  }

  const logout = async () => {
    console.log('logout')
  }

  const signin = async (form: any) => {
    loading()

    try {
      login(form)

      notify({
        message: 'Logged in successfully',
        type: 'success',
      })
      router.push('/dashboard/home')
    }
    catch (error) {
      loaded()
      console.error('Login error:', error)
      notify({
        message: 'Login failed. Please try again.',
        type: 'error',
      })
    }
  }

  const signout = async () => {
    loading()

    try {
      await logout()

      // Clear local state
      user.value = {}
      _token.value = null
      _isLoggedIn.value = false
      useLocalStorage('token', null)

      notify({
        message: 'Logged out successfully',
        type: 'success',
      })

      router.push('/auth/login')
    }
    catch (error) {
      // Even if logout fails on server, clear local state
      console.error('Logout error:', error)
      user.value = {}
      _token.value = null
      _isLoggedIn.value = false
      useLocalStorage('token', null)

      router.push('/auth/login')
    }
    finally {
      loaded()
    }
  }

  // const flush = (fn) => {
  //
  // }

  return {
    isLoggedIn,
    isLoading,
    user,
    permissions,
    token,
    loading,
    loaded,
    signin,
    signout,
  }
})
