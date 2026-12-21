import { appConfig } from '../config/appConfig'
import { INITIAL_INVESTIGATIONS } from '../data/mockDashboardData'
import { IntegrationPendingError } from './apiErrors'

/**
 * Investigations / Cases service interface.
 *
 * PENDING CONFIRMATION FROM MEMBER 2 (Backend):
 * - Endpoint URLs & HTTP methods (list, get by ID, create, update)
 * - Request & response JSON schemas
 * - Pagination / filtering query parameter names
 * - Authentication requirements
 */
export async function listInvestigations() {
  if (appConfig.isMockMode) {
    return {
      source: 'mock',
      items: INITIAL_INVESTIGATIONS,
    }
  }

  throw new IntegrationPendingError('Investigations', 'Member 2 (Backend)')
}

export async function createInvestigation(payload) {
  if (appConfig.isMockMode) {
    return {
      source: 'mock',
      item: payload,
    }
  }

  throw new IntegrationPendingError('Investigations', 'Member 2 (Backend)')
}
