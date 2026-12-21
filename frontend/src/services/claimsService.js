import { appConfig } from '../config/appConfig'
import {
  DOCUMENT_SUMMARY_NOTES,
  EXTRACTED_CLAIMS,
} from '../data/mockIntelligenceData'
import { IntegrationPendingError } from './apiErrors'

/**
 * Extracted Claims & Document Summaries service interface.
 *
 * PENDING CONFIRMATION FROM MEMBERS 1 & 2 (AI + Backend):
 * - Endpoint URLs & query parameters (case scoping, category, pagination)
 * - Claim object schema, category enum, and confidence score scale (0–1 vs 0–100)
 * - Document summary schema (summary text, key findings, entities)
 */
export async function listClaims({ caseId } = {}) {
  if (appConfig.isMockMode) {
    const items = caseId
      ? EXTRACTED_CLAIMS.filter((claim) => claim.case_id === caseId)
      : EXTRACTED_CLAIMS
    return {
      source: 'mock',
      items,
    }
  }

  throw new IntegrationPendingError(
    'Claims & Document Summaries',
    'Members 1 & 2 (AI + Backend)',
  )
}

export async function listDocumentSummaries({ caseId, documents = [] } = {}) {
  if (appConfig.isMockMode) {
    const filtered = documents.filter((doc) => {
      if (caseId && doc.case_id !== caseId) return false
      return Boolean(DOCUMENT_SUMMARY_NOTES[doc.document_id] || doc.isLocalMock)
    })
    return {
      source: 'mock',
      items: filtered.map((doc) => ({
        document_id: doc.document_id,
        summary:
          DOCUMENT_SUMMARY_NOTES[doc.document_id] ||
          (doc.extracted_preview || '').split('\n')[0],
      })),
    }
  }

  throw new IntegrationPendingError(
    'Document Summaries',
    'Members 1 & 2 (AI + Backend)',
  )
}
