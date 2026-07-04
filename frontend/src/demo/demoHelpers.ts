import type { ApiResponse } from '@/types'
import { t } from '@/i18n'

const delay = (ms = 300): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms))

export async function demoGet<T>(data: T, message = t('api.success')): Promise<ApiResponse<T>> {
  await delay()
  return { success: true, message, data }
}

export async function demoPost<T>(
  data: T,
  message = t('api.created'),
): Promise<ApiResponse<T>> {
  await delay(400)
  return { success: true, message, data }
}
