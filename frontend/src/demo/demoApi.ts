import { demoGet } from '@/demo/demoHelpers'
import { appName } from '@/config/app'
import type { ApiResponse } from '@/types'

export interface HealthData {
  app: string
  version: string
  mode: 'demo' | 'api'
  status: 'ok'
}

export async function fetchHealth(): Promise<ApiResponse<HealthData>> {
  return demoGet<HealthData>({
    app: appName(),
    version: '1.0.0',
    mode: 'demo',
    status: 'ok',
  })
}
