import { defineStore } from 'pinia'
import { usePreferredDark, useStorage } from '@vueuse/core'
import { computed } from 'vue'

type Theme = 'light' | 'dark'

export const useThemeStore = defineStore('theme', () => {
  const prefersDark = usePreferredDark()
  const storedTheme = useStorage<Theme | 'system'>('doctorplus_theme', 'system')

  const resolvedTheme = computed<Theme>(() => {
    if (storedTheme.value === 'system') {
      return prefersDark.value ? 'dark' : 'light'
    }

    return storedTheme.value
  })

  const isDark = computed(() => resolvedTheme.value === 'dark')

  const applyTheme = (): void => {
    document.documentElement.classList.toggle('dark', isDark.value)
  }

  const init = (): void => {
    applyTheme()
  }

  const setTheme = (theme: Theme | 'system'): void => {
    storedTheme.value = theme
    applyTheme()
  }

  const toggleTheme = (): void => {
    setTheme(isDark.value ? 'light' : 'dark')
  }

  return {
    storedTheme,
    resolvedTheme,
    isDark,
    init,
    setTheme,
    toggleTheme,
  }
})
