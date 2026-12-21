import axios from 'axios'
import { appConfig } from '../config/appConfig'
import { normalizeApiError, ServiceError } from './apiErrors'

// Centralized Axios client configured strictly via environment variables.
// No backend URL is hardcoded in source code.
const apiClient = axios.create({
  baseURL: appConfig.apiBaseUrl || undefined,
  timeout: appConfig.apiTimeoutMs,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Guardrail: prevent accidental network calls while running in mock mode.
apiClient.interceptors.request.use(
  (config) => {
    if (appConfig.isMockMode) {
      return Promise.reject(
        new ServiceError(
          'Blocked outgoing API request because the frontend is running in mock mode (VITE_APP_MODE=mock).',
          { code: 'MOCK_MODE_GUARD' },
        ),
      )
    }

    if (!appConfig.isBaseUrlConfigured) {
      return Promise.reject(
        new ServiceError(
          'VITE_API_BASE_URL is not configured. Set it in frontend/.env before enabling backend mode.',
          { code: 'MISSING_BASE_URL' },
        ),
      )
    }

    // Future authentication headers (e.g., Bearer token / IAM-backed session)
    // should be attached here once Member 2 confirms the auth strategy.
    return config
  },
  (error) => Promise.reject(normalizeApiError(error)),
)

apiClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(normalizeApiError(error)),
)

/**
 * Helper for future multipart/form-data document upload requests.
 * Leaves Content-Type unset so Axios/browser adds the multipart boundary automatically.
 */
export function createMultipartConfig(onUploadProgress) {
  return {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress,
  }
}

export default apiClient
