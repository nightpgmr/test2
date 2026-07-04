import { isDemoMode } from '@/config/app'
import apiClient from '@/api/client'
import { t } from '@/i18n'
import type { ApiResponse } from '@/types'
import type { HomepageData } from '@/types/homepage'

async function fetchDemoHomepage(): Promise<ApiResponse<HomepageData>> {
  const base = import.meta.env.BASE_URL
  const response = await fetch(`${base}data/homepage.json`, {
    headers: { Accept: 'application/json' },
  })

  if (!response.ok) {
    throw new Error(t('home.loadError'))
  }

  const data = (await response.json()) as HomepageData

  return {
    success: true,
    message: t('api.success'),
    data,
  }
}

export async function fetchHomepage(): Promise<ApiResponse<HomepageData>> {
  if (isDemoMode()) {
    return fetchDemoHomepage()
  }

  const { data } = await apiClient.get<ApiResponse<HomepageData>>('/homepage')
  return data
}
