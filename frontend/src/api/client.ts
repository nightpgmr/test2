import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { apiBaseUrl } from '@/config/app'
import { t } from '@/i18n'
import type { ApiErrorResponse } from '@/types'

const TOKEN_KEY = 'doctorplus_token'

export const getStoredToken = (): string | null => localStorage.getItem(TOKEN_KEY)

export const setStoredToken = (token: string | null): void => {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token)
  } else {
    localStorage.removeItem(TOKEN_KEY)
  }
}

const apiClient = axios.create({
  baseURL: apiBaseUrl(),
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
  timeout: 15000,
})

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getStoredToken()

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorResponse>) => {
    if (error.response?.status === 401) {
      setStoredToken(null)
    }

    const message =
      error.response?.data?.message ||
      error.message ||
      t('api.unexpectedError')

    return Promise.reject({
      status: error.response?.status ?? 500,
      message,
      errors: error.response?.data?.errors ?? {},
    })
  },
)

export default apiClient
