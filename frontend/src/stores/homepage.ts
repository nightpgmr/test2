import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { fetchHomepage } from '@/api/homepage'
import { t } from '@/i18n'
import type { HomepageData } from '@/types/homepage'

export const useHomepageStore = defineStore('homepage', () => {
  const content = ref<HomepageData | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const hero = computed(() => content.value?.hero ?? null)
  const stats = computed(() => content.value?.stats ?? [])
  const features = computed(() => content.value?.features ?? null)
  const steps = computed(() => content.value?.steps ?? null)
  const cta = computed(() => content.value?.cta ?? null)
  const isReady = computed(() => content.value !== null)

  async function load(force = false): Promise<void> {
    if (content.value && !force) {
      return
    }

    loading.value = true
    error.value = null

    try {
      const response = await fetchHomepage()
      content.value = response.data
    } catch (err) {
      error.value =
        err instanceof Error
          ? err.message
          : typeof err === 'object' && err !== null && 'message' in err
            ? String((err as { message: string }).message)
            : t('home.loadError')
    } finally {
      loading.value = false
    }
  }

  function reset(): void {
    content.value = null
    error.value = null
    loading.value = false
  }

  return {
    content,
    loading,
    error,
    hero,
    stats,
    features,
    steps,
    cta,
    isReady,
    load,
    reset,
  }
})
