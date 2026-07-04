<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useHomepageStore } from '@/stores/homepage'
import AppLayout from '@/components/layout/AppLayout.vue'
import AppCard from '@/components/ui/AppCard.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppSkeleton from '@/components/ui/AppSkeleton.vue'
import FeatureIcon from '@/components/ui/FeatureIcon.vue'
import { t } from '@/i18n'

const homepageStore = useHomepageStore()
const { hero, stats, features, steps, cta, loading, error } = storeToRefs(homepageStore)

onMounted(() => {
  homepageStore.load()
})
</script>

<template>
  <AppLayout>
    <section
      v-if="loading && !hero"
      class="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8"
    >
      <div class="grid gap-12 lg:grid-cols-2">
        <AppSkeleton :lines="5" />
        <AppCard padding="lg">
          <div class="grid grid-cols-2 gap-4">
            <div
              v-for="index in 4"
              :key="index"
              class="h-24 animate-pulse rounded-xl bg-gray-200 dark:bg-gray-800"
            />
          </div>
        </AppCard>
      </div>
    </section>

    <section
      v-else-if="error"
      class="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6"
    >
      <AppCard padding="lg">
        <p class="text-red-600 dark:text-red-400">
          {{ error }}
        </p>
        <AppButton
          class="mt-4"
          @click="homepageStore.load(true)"
        >
          {{ t('home.retry') }}
        </AppButton>
      </AppCard>
    </section>

    <template v-else-if="hero && features && steps && cta">
      <section class="relative overflow-hidden bg-gradient-to-b from-primary-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-950">
        <div class="pointer-events-none absolute -start-24 top-0 h-72 w-72 rounded-full bg-primary-200/40 blur-3xl dark:bg-primary-900/20" />
        <div class="pointer-events-none absolute -end-24 bottom-0 h-72 w-72 rounded-full bg-primary-300/30 blur-3xl dark:bg-primary-800/10" />

        <div class="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div class="grid items-center gap-12 lg:grid-cols-2">
            <div class="space-y-6">
              <span class="inline-flex items-center gap-2 rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-800 dark:bg-primary-950 dark:text-primary-300">
                <span class="h-1.5 w-1.5 rounded-full bg-primary-500" />
                {{ hero.badge }}
              </span>
              <h1 class="text-4xl font-bold leading-tight text-gray-900 sm:text-5xl dark:text-white">
                {{ hero.title }}
              </h1>
              <p class="max-w-xl text-lg leading-8 text-gray-600 dark:text-gray-300">
                {{ hero.subtitle }}
              </p>
              <div class="flex flex-wrap gap-3">
                <AppButton
                  size="lg"
                  to="/appointments/book"
                >
                  {{ hero.primary_button }}
                </AppButton>
                <AppButton
                  variant="outline"
                  size="lg"
                  to="/login"
                >
                  {{ hero.secondary_button }}
                </AppButton>
              </div>
            </div>

            <AppCard
              padding="lg"
              class="relative overflow-hidden"
            >
              <div class="pointer-events-none absolute -end-6 -top-6 h-24 w-24 rounded-full bg-primary-100 dark:bg-primary-950/60" />
              <div class="relative grid grid-cols-2 gap-4">
                <div
                  v-for="stat in stats"
                  :key="stat.key"
                  class="rounded-xl border border-primary-100 bg-primary-50/50 p-4 dark:border-primary-900 dark:bg-primary-950/30"
                >
                  <p class="text-2xl font-bold text-primary-700 dark:text-primary-400">
                    {{ stat.value }}
                  </p>
                  <p class="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    {{ stat.label }}
                  </p>
                </div>
              </div>
            </AppCard>
          </div>
        </div>
      </section>

      <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div class="mb-10 text-center">
          <h2 class="text-3xl font-bold text-gray-900 dark:text-white">
            {{ features.title }}
          </h2>
          <p class="mt-3 text-gray-600 dark:text-gray-300">
            {{ features.subtitle }}
          </p>
        </div>

        <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <AppCard
            v-for="feature in features.items"
            :key="feature.title"
            hoverable
          >
            <div class="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary-100 text-primary-700 dark:bg-primary-950 dark:text-primary-300">
              <FeatureIcon :name="feature.icon" />
            </div>
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
              {{ feature.title }}
            </h3>
            <p class="mt-2 text-sm leading-7 text-gray-600 dark:text-gray-300">
              {{ feature.description }}
            </p>
          </AppCard>
        </div>
      </section>

      <section class="bg-white dark:bg-gray-950">
        <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div class="mb-10 text-center">
            <h2 class="text-3xl font-bold text-gray-900 dark:text-white">
              {{ steps.title }}
            </h2>
            <p class="mt-3 text-gray-600 dark:text-gray-300">
              {{ steps.subtitle }}
            </p>
          </div>

          <div class="grid gap-6 md:grid-cols-3">
            <AppCard
              v-for="item in steps.items"
              :key="item.step"
              padding="md"
              class="text-center"
            >
              <div class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-lg font-bold text-white">
                {{ item.step }}
              </div>
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
                {{ item.title }}
              </h3>
              <p class="mt-2 text-sm leading-7 text-gray-600 dark:text-gray-300">
                {{ item.description }}
              </p>
            </AppCard>
          </div>
        </div>
      </section>

      <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <AppCard
          padding="lg"
          class="bg-gradient-to-l from-primary-600 to-primary-700 text-white dark:from-primary-700 dark:to-primary-800"
        >
          <div class="flex flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-start">
            <div class="max-w-2xl space-y-2">
              <h2 class="text-2xl font-bold sm:text-3xl">
                {{ cta.title }}
              </h2>
              <p class="leading-7 text-primary-100">
                {{ cta.subtitle }}
              </p>
            </div>
            <AppButton
              variant="secondary"
              size="lg"
              class="shrink-0"
              to="/register/doctor"
            >
              {{ cta.button_label }}
            </AppButton>
          </div>
        </AppCard>
      </section>
    </template>
  </AppLayout>
</template>
