<script setup lang="ts">
import { appName } from '@/config/app'
import { t } from '@/i18n'
import ThemeToggle from '@/components/ui/ThemeToggle.vue'
import AppButton from '@/components/ui/AppButton.vue'
import { RouterLink } from 'vue-router'
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-gray-200 bg-white/90 backdrop-blur dark:border-gray-800 dark:bg-gray-950/90">
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
      <div class="flex items-center gap-6 md:gap-8">
        <RouterLink
          to="/"
          class="flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white"
        >
          <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600 text-white">
            <svg
              class="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="10"
                y="4"
                width="4"
                height="16"
                rx="1"
                fill="currentColor"
              />
              <rect
                x="4"
                y="10"
                width="16"
                height="4"
                rx="1"
                fill="currentColor"
              />
            </svg>
          </span>
          <span>{{ appName() }}</span>
        </RouterLink>

        <nav class="hidden items-center gap-6 md:flex">
          <RouterLink
            to="/appointments/book"
            class="text-sm font-medium text-gray-600 transition hover:text-primary-600 dark:text-gray-300 dark:hover:text-primary-400"
            active-class="!text-primary-600 dark:!text-primary-400"
          >
            {{ t('nav.bookAppointment') }}
          </RouterLink>
        </nav>
      </div>

      <div class="flex items-center gap-2">
        <ThemeToggle />
        <AppButton
          variant="outline"
          size="sm"
          class="hidden sm:inline-flex"
          to="/login"
        >
          {{ t('nav.doctorLogin') }}
        </AppButton>
        <AppButton
          size="sm"
          class="md:hidden"
          to="/appointments/book"
        >
          {{ t('nav.bookAppointment') }}
        </AppButton>
      </div>
    </div>
  </header>
</template>
