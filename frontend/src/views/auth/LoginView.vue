<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AppLayout from '@/components/layout/AppLayout.vue'
import AppCard from '@/components/ui/AppCard.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppInput from '@/components/ui/AppInput.vue'
import { useToastStore } from '@/stores/toast'
import { t } from '@/i18n'

const router = useRouter()
const toastStore = useToastStore()

const email = ref('')
const password = ref('')
const loading = ref(false)

async function handleSubmit(): Promise<void> {
  if (!email.value || !password.value) {
    toastStore.warning('لطفاً ایمیل و رمز عبور را وارد کنید.')
    return
  }

  loading.value = true

  await new Promise((resolve) => setTimeout(resolve, 600))

  loading.value = false
  toastStore.success(`خوش آمدید! ورود به‌زودی به API متصل می‌شود.`)
  router.push('/appointments/book')
}
</script>

<template>
  <AppLayout>
    <div class="mx-auto max-w-md px-4 py-16 sm:px-6">
      <AppCard padding="lg">
        <div class="mb-6 space-y-2 text-center">
          <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
            {{ t('login.title') }}
          </h1>
          <p class="text-sm text-gray-600 dark:text-gray-300">
            {{ t('login.subtitle') }}
          </p>
        </div>

        <form
          class="space-y-4"
          @submit.prevent="handleSubmit"
        >
          <AppInput
            v-model="email"
            type="email"
            :label="t('login.email')"
            required
          />
          <AppInput
            v-model="password"
            type="password"
            :label="t('login.password')"
            required
          />

          <AppButton
            type="submit"
            block
            :loading="loading"
          >
            {{ t('login.submit') }}
          </AppButton>
        </form>

        <p class="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
          {{ t('login.patientHint') }}
        </p>

        <div class="mt-6 flex justify-center">
          <AppButton
            variant="ghost"
            to="/register/doctor"
          >
            {{ t('login.doctorRegister') }}
          </AppButton>
        </div>
      </AppCard>
    </div>
  </AppLayout>
</template>
