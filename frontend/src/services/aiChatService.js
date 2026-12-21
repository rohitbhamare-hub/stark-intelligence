import { appConfig } from '../config/appConfig'
import { generateMockAiResponse } from '../utils/mockAiEngine'
import { IntegrationPendingError } from './apiErrors'

/**
 * AI Investigation Chat / RAG service interface.
 *
 * PENDING CONFIRMATION FROM MEMBERS 1 & 2 (AI + Backend):
 * - Endpoint URL & HTTP method for asking case-scoped questions
 * - Request payload shape (question, case scope, optional conversation history)
 * - Answer format (summary, bullets, markdown, streaming vs non-streaming)
 * - Citation structure (document identifier, page number, excerpt, offsets)
 * - Error & rate-limit response formats
 */
export async function askInvestigationQuestion({
  question,
  caseId,
  investigations,
  documents,
  contradictions,
  claims,
  timelineEvents,
}) {
  if (appConfig.isMockMode) {
    const reply = generateMockAiResponse({
      question,
      caseId,
      investigations,
      documents,
      contradictions,
      claims,
      timelineEvents,
    })

    return {
      source: 'mock',
      ...reply,
    }
  }

  throw new IntegrationPendingError(
    'AI Investigation Chat / RAG',
    'Members 1 & 2 (AI + Backend)',
  )
}
