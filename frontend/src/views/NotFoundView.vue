<script setup lang="ts">
import AppLayout from '@/components/layout/AppLayout.vue'
import AppButton from '@/components/ui/AppButton.vue'
import { t } from '@/i18n'
</script>

<template>
  <AppLayout>
    <div class="mx-auto flex min-h-[50vh] max-w-7xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-8">
      <p class="text-sm font-semibold text-primary-600 dark:text-primary-400">
        {{ t('notFound.code') }}
      </p>
      <h1 class="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
        {{ t('notFound.title') }}
      </h1>
      <p class="mt-3 max-w-md leading-7 text-gray-600 dark:text-gray-300">
        {{ t('notFound.message') }}
      </p>
      <AppButton
        class="mt-6"
        @click="$router.push('/')"
      >
        {{ t('notFound.backHome') }}
      </AppButton>
    </div>
  </AppLayout>
</template>
