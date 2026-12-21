export class ServiceError extends Error {
  constructor(message, { code = 'SERVICE_ERROR', status = null, cause = null } = {}) {
    super(message)
    this.name = 'ServiceError'
    this.code = code
    this.status = status
    this.cause = cause
  }
}

export class IntegrationPendingError extends ServiceError {
  constructor(moduleName, owner = 'Members 1 & 2') {
    super(
      `${moduleName} backend integration is pending confirmation of API endpoints and schemas from ${owner}.`,
      { code: 'INTEGRATION_PENDING' },
    )
    this.name = 'IntegrationPendingError'
    this.moduleName = moduleName
    this.owner = owner
  }
}

export function normalizeApiError(error) {
  if (error instanceof ServiceError) {
    return error
  }

  if (error?.code === 'ECONNABORTED') {
    return new ServiceError('The backend request timed out. Please try again.', {
      code: 'TIMEOUT',
      cause: error,
    })
  }

  if (error?.response) {
    const status = error.response.status
    const detail = error.response.data?.detail
    const message =
      typeof detail === 'string' && detail.trim()
        ? detail
        : `Backend request failed with HTTP ${status}.`

    return new ServiceError(message, {
      code: 'HTTP_ERROR',
      status,
      cause: error,
    })
  }

  if (error?.request) {
    return new ServiceError(
      'Unable to reach the configured backend service. Verify VITE_API_BASE_URL and server availability.',
      { code: 'NETWORK_ERROR', cause: error },
    )
  }

  return new ServiceError(error?.message || 'An unexpected service error occurred.', {
    code: 'UNKNOWN_ERROR',
    cause: error,
  })
}
