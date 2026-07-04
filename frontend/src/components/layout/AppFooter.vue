<script setup lang="ts">
import { appName } from '@/config/app'
import { t } from '@/i18n'
</script>

<template>
  <footer class="border-t border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div class="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p class="text-sm text-gray-500 dark:text-gray-400">
          &copy; {{ new Date().getFullYear() }} {{ appName() }}. {{ t('footer.builtWith') }}
        </p>
        <p class="text-sm text-gray-500 dark:text-gray-400">
          {{ t('footer.tagline') }}
        </p>
      </div>
    </div>
  </footer>
</template>
