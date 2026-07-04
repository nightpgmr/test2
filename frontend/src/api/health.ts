import { isDemoMode } from '@/config/app'
import apiClient from '@/api/client'
import { fetchHealth as fetchDemoHealth } from '@/demo/demoApi'
import type { ApiResponse } from '@/types'
import type { HealthData } from '@/demo/demoApi'

export async function fetchHealth(): Promise<ApiResponse<HealthData>> {
  if (isDemoMode()) {
    return fetchDemoHealth()
  }

  const { data } = await apiClient.get<ApiResponse<HealthData>>('/health')
  return data
}
