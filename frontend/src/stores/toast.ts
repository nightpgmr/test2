import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { ToastMessage } from '@/types'

export const useToastStore = defineStore('toast', () => {
  const toasts = ref<ToastMessage[]>([])

  const remove = (id: string): void => {
    toasts.value = toasts.value.filter((toast) => toast.id !== id)
  }

  const show = (
    message: string,
    type: ToastMessage['type'] = 'info',
    duration = 4000,
  ): void => {
    const id = crypto.randomUUID()
    toasts.value.push({ id, message, type })

    window.setTimeout(() => remove(id), duration)
  }

  const success = (message: string): void => show(message, 'success')
  const error = (message: string): void => show(message, 'error')
  const info = (message: string): void => show(message, 'info')
  const warning = (message: string): void => show(message, 'warning')

  return { toasts, show, remove, success, error, info, warning }
})
