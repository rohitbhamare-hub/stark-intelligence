import { appConfig } from '../config/appConfig'
import { TIMELINE_EVENTS } from '../data/mockIntelligenceData'
import { IntegrationPendingError } from './apiErrors'

/**
 * Evidence Timeline service interface.
 *
 * PENDING CONFIRMATION FROM MEMBERS 1 & 2 (AI + Backend):
 * - Endpoint URL & filter/sort query parameters (case, category, date order)
 * - Event timestamp format (timezone handling) and confidence scale
 * - Event schema including source document, page citation, and conflict link
 */
export async function listTimelineEvents({ caseId } = {}) {
  if (appConfig.isMockMode) {
    const items = caseId
      ? TIMELINE_EVENTS.filter((event) => event.case_id === caseId)
      : TIMELINE_EVENTS
    return {
      source: 'mock',
      items,
    }
  }

  throw new IntegrationPendingError(
    'Evidence Timeline',
    'Members 1 & 2 (AI + Backend)',
  )
}
