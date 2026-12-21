const rawMode = (import.meta.env.VITE_APP_MODE || 'mock').trim().toLowerCase()
const validModes = ['mock', 'backend']
const hasInvalidMode = !validModes.includes(rawMode)
const mode = hasInvalidMode ? 'mock' : rawMode

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || '').trim()

const parsedTimeout = Number.parseInt(
  import.meta.env.VITE_API_TIMEOUT_MS || '15000',
  10,
)
const apiTimeoutMs =
  Number.isFinite(parsedTimeout) && parsedTimeout > 0 ? parsedTimeout : 15000

export const appConfig = Object.freeze({
  mode,
  rawMode,
  hasInvalidMode,
  isMockMode: mode === 'mock',
  isBackendMode: mode === 'backend',
  apiBaseUrl,
  isBaseUrlConfigured: Boolean(apiBaseUrl),
  apiTimeoutMs,
  // Endpoint paths and request/response schemas are awaiting confirmation
  // from Member 1 (AI/ML) and Member 2 (FastAPI backend).
  contractsConfirmed: false,
})

export const INTEGRATION_MODULES = [
  {
    key: 'investigations',
    name: 'Investigations / Cases',
    serviceFile: 'src/services/investigationsService.js',
    owner: 'Member 2 (Backend)',
    contractStatus: 'pending',
    notes: 'List and create case endpoints, request body, and response schema pending.',
  },
  {
    key: 'documents',
    name: 'Documents & Multipart Upload',
    serviceFile: 'src/services/documentsService.js',
    owner: 'Member 2 (Backend)',
    contractStatus: 'pending',
    notes: 'Multipart form field names, storage confirmation, and retrieval endpoints pending.',
  },
  {
    key: 'ai-chat',
    name: 'AI Investigation Chat / RAG',
    serviceFile: 'src/services/aiChatService.js',
    owner: 'Members 1 & 2 (AI + Backend)',
    contractStatus: 'pending',
    notes: 'Question payload, answer structure, and citation schema pending.',
  },
  {
    key: 'claims',
    name: 'Claims & Document Summaries',
    serviceFile: 'src/services/claimsService.js',
    owner: 'Members 1 & 2 (AI + Backend)',
    contractStatus: 'pending',
    notes: 'Claim extraction format, confidence scale, and summary endpoint pending.',
  },
  {
    key: 'contradictions',
    name: 'Contradiction Detection',
    serviceFile: 'src/services/contradictionsService.js',
    owner: 'Members 1 & 2 (AI + Backend)',
    contractStatus: 'pending',
    notes: 'Conflict comparison structure, severity enum, and review-status mutation pending.',
  },
  {
    key: 'timeline',
    name: 'Evidence Timeline',
    serviceFile: 'src/services/timelineService.js',
    owner: 'Members 1 & 2 (AI + Backend)',
    contractStatus: 'pending',
    notes: 'Chronological event schema, timestamp format, and filtering params pending.',
  },
]
