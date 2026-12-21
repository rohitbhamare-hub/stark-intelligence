import { appConfig } from '../config/appConfig'
import { INITIAL_DOCUMENTS } from '../data/mockDocumentsData'
import { IntegrationPendingError } from './apiErrors'

/**
 * Documents & Multipart Upload service interface.
 *
 * PENDING CONFIRMATION FROM MEMBER 2 (Backend):
 * - List / detail endpoint URLs and HTTP methods
 * - Upload endpoint URL & multipart/form-data field names
 * - S3 storage / async processing status contract
 * - Maximum file size and server-side validation error format
 * - Download / preview signed URL strategy (if applicable)
 */

/**
 * Prepares a FormData payload for future multipart/form-data integration.
 * NOTE: Exact field keys ('files', 'case_id', 'document_category') are
 * provisional placeholders and MUST be confirmed with Member 2 before use.
 */
export function buildDocumentUploadFormData(files, metadata = {}) {
  const formData = new FormData()

  files.forEach((file) => {
    formData.append('files', file)
  })

  if (metadata.caseId) {
    formData.append('case_id', metadata.caseId)
  }

  if (metadata.category) {
    formData.append('document_category', metadata.category)
  }

  return formData
}

export async function listDocuments() {
  if (appConfig.isMockMode) {
    return {
      source: 'mock',
      items: INITIAL_DOCUMENTS,
    }
  }

  throw new IntegrationPendingError('Documents', 'Member 2 (Backend)')
}

export async function getDocumentById(documentId) {
  if (appConfig.isMockMode) {
    const match =
      INITIAL_DOCUMENTS.find((doc) => doc.document_id === documentId) || null
    return {
      source: 'mock',
      item: match,
    }
  }

  throw new IntegrationPendingError('Documents', 'Member 2 (Backend)')
}

/**
 * Upload interface supporting future progress callbacks via Axios onUploadProgress.
 * In mock mode, returns a local placeholder result — never claims AWS/AI processing.
 */
export async function uploadDocuments({ files, metadata = {}, onUploadProgress } = {}) {
  if (appConfig.isMockMode) {
    if (typeof onUploadProgress === 'function') {
      onUploadProgress({ loaded: 1, total: 1, percent: 100 })
    }
    return {
      source: 'mock',
      queuedCount: Array.isArray(files) ? files.length : 0,
      metadata,
    }
  }

  // When Member 2 confirms the endpoint, pass buildDocumentUploadFormData(files, metadata)
  // and createMultipartConfig(onUploadProgress) to apiClient.post(...).
  throw new IntegrationPendingError('Document Upload', 'Member 2 (Backend)')
}
