export const isDemoMode = (): boolean => import.meta.env.VITE_DEMO_MODE === 'true'

export const appName = (): string => import.meta.env.VITE_APP_NAME || 'دکترپلاس'

export const apiBaseUrl = (): string => {
  if (isDemoMode()) {
    return '/demo'
  }

  return import.meta.env.VITE_API_URL
    ? `${import.meta.env.VITE_API_URL}/api/v1`
    : '/api/v1'
}
