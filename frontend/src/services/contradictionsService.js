import { appConfig } from '../config/appConfig'
import { INITIAL_CONTRADICTIONS } from '../data/mockIntelligenceData'
import { IntegrationPendingError } from './apiErrors'

/**
 * Contradiction Detection service interface.
 *
 * PENDING CONFIRMATION FROM MEMBERS 1 & 2 (AI + Backend):
 * - Retrieval endpoint URL & filter params (case, severity, review status)
 * - Contradiction object schema (claim A / claim B, citations, explanation)
 * - Severity enum values & review-status update endpoint/method
 */
export async function listContradictions({ caseId } = {}) {
  if (appConfig.isMockMode) {
    const items = caseId
      ? INITIAL_CONTRADICTIONS.filter((item) => item.case_id === caseId)
      : INITIAL_CONTRADICTIONS
    return {
      source: 'mock',
      items,
    }
  }

  throw new IntegrationPendingError(
    'Contradiction Detection',
    'Members 1 & 2 (AI + Backend)',
  )
}

export async function updateContradictionReviewStatus(contradictionId, status) {
  if (appConfig.isMockMode) {
    return {
      source: 'mock',
      contradictionId,
      status,
    }
  }

  throw new IntegrationPendingError(
    'Contradiction Review Update',
    'Member 2 (Backend)',
  )
}
