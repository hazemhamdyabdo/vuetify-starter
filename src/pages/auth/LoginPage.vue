<script setup lang="ts">
import AppAuthHeading from '@/components/auth/Heading.vue'

const router = useRouter()

const form = reactive({
  email: 'test@example.com',
  password: 'password',
})

async function login(e: Event) {
  e.preventDefault()
  router.push('/dashboard/home')
}
</script>

<template>
  <AuthLayout>
    <v-sheet width="360" rounded class="position-relative mx-auto pa-8 rounded-lg">
      <AppAuthHeading
        title="Sign in"
        description="Login to your account - enjoy exclusive features and much more..."
      />

      <VForm
        as="form" @submit="login"
      >
        <VTextField
          v-model="form.email"

          name="email"
          placeholder="Your Username"
          hint="Username or email you used to login with"
          persistent-hint
          required
          class="mb-5"
        />

        <VTextField
          v-model="form.password"
          type="password"
          name="password"
          placeholder="Your Password"
          hint="If you forgot your password you can reset it"
          persistent-hint
          required
          class="mb-5"
        />

        <VBtn
          type="submit"
          color="primary"
          block
          elevation="0"
          class="py-5"
        >
          Sign in
        </VBtn>

        <div class="text-grey text-center mt-5">
          OR
        </div>

        <VBtn
          type="submit"
          color="primary"
          class="text-white font-weight-normal py-5 mt-5"
          elevation="0"
          block
        >
          Create an account
        </VBtn>

        <p class="text-center text-grey mt-5">
          Forgot your password?
          <router-link to="/forgot-password" class="text-decoration-none text-primary">
            reset it
          </router-link>
        </p>
      </VForm>
    </v-sheet>
  </AuthLayout>
</template>
