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
const phone = ref('')
const specialty = ref('')
const preferredDate = ref('')
const loading = ref(false)

async function handleSubmit(): Promise<void> {
  if (!fullName.value || !phone.value || !specialty.value) {
    toastStore.warning('لطفاً فیلدهای ضروری را تکمیل کنید.')
    return
  }

  loading.value = true
  await new Promise((resolve) => setTimeout(resolve, 700))
  loading.value = false

  toastStore.success(t('booking.success'))
  fullName.value = ''
  phone.value = ''
  specialty.value = ''
  preferredDate.value = ''
}
</script>

<template>
  <AppLayout>
    <div class="mx-auto max-w-lg px-4 py-16 sm:px-6">
      <AppCard padding="lg">
        <div class="mb-6 space-y-2">
          <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
            {{ t('booking.title') }}
          </h1>
          <p class="text-sm text-gray-600 dark:text-gray-300">
            {{ t('booking.subtitle') }}
          </p>
        </div>

        <form
          class="space-y-4"
          @submit.prevent="handleSubmit"
        >
          <AppInput
            v-model="fullName"
            :label="t('booking.fullName')"
            required
          />
          <AppInput
            v-model="phone"
            type="tel"
            :label="t('booking.phone')"
            required
          />
          <AppInput
            v-model="specialty"
            :label="t('booking.specialty')"
            :placeholder="t('booking.specialtyPlaceholder')"
            required
          />
          <AppInput
            v-model="preferredDate"
            type="date"
            :label="t('booking.date')"
          />

          <div class="flex flex-wrap gap-3 pt-2">
            <AppButton
              type="submit"
              :loading="loading"
            >
              {{ t('booking.submit') }}
            </AppButton>
            <AppButton
              variant="outline"
              to="/"
            >
              {{ t('notFound.backHome') }}
            </AppButton>
          </div>
        </form>
      </AppCard>
    </div>
  </AppLayout>
</template>
