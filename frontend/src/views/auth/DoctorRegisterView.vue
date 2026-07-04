<script setup lang="ts">
import { ref } from 'vue'
import AppLayout from '@/components/layout/AppLayout.vue'
import AppCard from '@/components/ui/AppCard.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppInput from '@/components/ui/AppInput.vue'
import { useToastStore } from '@/stores/toast'
import { t } from '@/i18n'

const toastStore = useToastStore()

const fullName = ref('')
const email = ref('')
const phone = ref('')
const specialty = ref('')
const license = ref('')
const loading = ref(false)

async function handleSubmit(): Promise<void> {
  if (!fullName.value || !email.value || !phone.value || !specialty.value || !license.value) {
    toastStore.warning('لطفاً همه فیلدها را تکمیل کنید.')
    return
  }

  loading.value = true
  await new Promise((resolve) => setTimeout(resolve, 700))
  loading.value = false

  toastStore.success(t('doctorRegister.success'))
  fullName.value = ''
  email.value = ''
  phone.value = ''
  specialty.value = ''
  license.value = ''
}
</script>

<template>
  <AppLayout>
    <div class="mx-auto max-w-lg px-4 py-16 sm:px-6">
      <AppCard padding="lg">
        <div class="mb-6 space-y-2">
          <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
            {{ t('doctorRegister.title') }}
          </h1>
          <p class="text-sm text-gray-600 dark:text-gray-300">
            {{ t('doctorRegister.subtitle') }}
          </p>
        </div>

        <form
          class="space-y-4"
          @submit.prevent="handleSubmit"
        >
          <AppInput
            v-model="fullName"
            :label="t('doctorRegister.fullName')"
            required
          />
          <AppInput
            v-model="email"
            type="email"
            :label="t('doctorRegister.email')"
            required
          />
          <AppInput
            v-model="phone"
            type="tel"
            :label="t('doctorRegister.phone')"
            required
          />
          <AppInput
            v-model="specialty"
            :label="t('doctorRegister.specialty')"
            required
          />
          <AppInput
            v-model="license"
            :label="t('doctorRegister.license')"
            required
          />

          <div class="flex flex-wrap gap-3 pt-2">
            <AppButton
              type="submit"
              :loading="loading"
            >
              {{ t('doctorRegister.submit') }}
            </AppButton>
            <AppButton
              variant="outline"
              to="/login"
            >
              {{ t('nav.signIn') }}
            </AppButton>
          </div>
        </form>
      </AppCard>
    </div>
  </AppLayout>
</template>
