# Stark Intelligence — Frontend API Integration Guide

> **Status:** Integration-ready architecture only. **No live backend, AWS, database, or AI services are connected yet.** All endpoint URLs, request payloads, and response schemas remain **pending confirmation** from Member 1 (AI/ML) and Member 2 (Backend).

---

## 1. Centralized API Architecture

All future network communication is isolated under `frontend/src/config/` and `frontend/src/services/` so UI pages and components do not need to be rewritten when real APIs are ready.

```text
frontend/src/
├── config/
│   └── appConfig.js               # Reads VITE_* env vars & module readiness metadata
└── services/
    ├── api.js                     # Shared Axios client, mock-mode guard, multipart helper
    ├── apiErrors.js               # ServiceError, IntegrationPendingError, normalizeApiError
    ├── investigationsService.js   # Cases / investigations interface
    ├── documentsService.js        # Document retrieval & multipart upload preparation
    ├── aiChatService.js           # AI Investigation Chat / RAG question interface
    ├── claimsService.js           # Extracted claims & document summaries interface
    ├── contradictionsService.js   # Contradiction listing & review-status interface
    ├── timelineService.js         # Evidence timeline event interface
    └── index.js                   # Barrel export for clean imports
```

### Core Safeguards
- **No hardcoded backend URLs:** `src/services/api.js` reads `baseURL` strictly from `import.meta.env.VITE_API_BASE_URL`.
- **Mock-mode network guard:** The Axios request interceptor blocks outgoing HTTP calls whenever `VITE_APP_MODE=mock`.
- **No fabricated responses in backend mode:** Calling any unconfigured service while `VITE_APP_MODE=backend` throws `IntegrationPendingError` rather than inventing endpoints or silently returning mock data.
- **No secrets in frontend env:** Never place AWS credentials, database passwords, or private keys in `VITE_*` variables.

---

## 2. Environment Variables

Configure these values in `frontend/.env` (copy from `frontend/.env.example`):

| Variable | Default | Purpose |
| :--- | :--- | :--- |
| `VITE_APP_MODE` | `mock` | Application mode: `mock` (default, local sample data) or `backend` (reserved for live APIs once confirmed). Invalid values safely default to `mock` with a visible warning banner. |
| `VITE_API_BASE_URL` | *(empty in code)* | Base URL of the FastAPI backend (set to `http://localhost:8000` in `.env.example`). Required before enabling real backend requests. |
| `VITE_API_TIMEOUT_MS` | `15000` | Axios request timeout in milliseconds. |

After modifying `frontend/.env`, restart `npm run dev` so Vite reloads the updated values.

---

## 3. How Mock Mode Works

- `VITE_APP_MODE=mock` is the **default**.
- The full application runs without any backend server:
  - Investigations dashboard (`/`, `/investigations`)
  - Document Intelligence Library & drag-and-drop mock upload (`/documents`)
  - AI Investigation Chat, Claims & Summaries (`/ai-investigation`)
  - Contradiction Detection (`/contradictions`)
  - Evidence Timeline (`/timeline`)
  - Settings & Integration Status (`/settings`)
- Outgoing Axios requests are blocked by the request interceptor in `src/services/api.js`.
- Simulated uploads, AI answers, claims, summaries, contradictions, and timeline events are explicitly labeled as mock/sample data in the UI.
- Mock data files are preserved untouched under `frontend/src/data/`:
  - `mockDashboardData.js`
  - `mockDocumentsData.js`
  - `mockIntelligenceData.js`

---

## 4. Enabling Backend Mode (After Confirmation)

1. Confirm all required API contracts listed in Sections 5 and 6 with Members 1 and 2.
2. Implement the confirmed HTTP calls inside the corresponding `src/services/*Service.js` files, mapping responses into the frontend shapes expected by the UI (or updating adapters in the service layer).
3. Flip `contractsConfirmed` to `true` in `src/config/appConfig.js` only after endpoints are verified end-to-end.
4. Set `VITE_APP_MODE=backend` and the confirmed `VITE_API_BASE_URL` in `frontend/.env`.
5. Restart the Vite dev server and verify real error, loading, empty, and success states across all routes.

Until contracts are confirmed, setting `VITE_APP_MODE=backend` displays a clear warning banner in the UI, pauses live requests, and throws `IntegrationPendingError` when backend-backed actions (such as AI chat queries or document uploads) are invoked.

---

## 5. Pending Information Required from Member 2 (Backend)

Please confirm the following before wiring live HTTP calls:

- **Base URL & CORS:** Deployed/local FastAPI base URL and allowed frontend origins (`http://localhost:5173`, production domain).
- **Endpoints & HTTP Methods:** Exact paths and methods for:
  - Listing, retrieving, creating, and updating investigations/cases.
  - Listing documents, fetching document details, and uploading files.
  - Triggering/polling document processing status.
  - Querying AI investigation chat / RAG.
  - Fetching extracted claims, document summaries, contradictions, and timeline events.
  - Updating contradiction review status.
- **Multipart Upload Contract (`documentsService.js`):**
  - Exact `multipart/form-data` field names (current helper uses provisional placeholders `files`, `case_id`, `document_category`).
  - Single-file vs. multi-file upload per request.
  - Accepted MIME types, max file size, and server-side validation error shape.
  - Async processing status lifecycle and polling vs. webhook/SSE strategy.
- **Request & Response Schemas:** JSON structure, pagination parameters, sorting/filtering query keys, and standard error response format.
- **Authentication & Authorization:** Whether Bearer JWT, session cookies, API gateway auth, or no auth is used in MVP — plus login/refresh flow if applicable.
- **Document Preview / Download:** Whether file content previews or presigned S3 URLs are returned by the backend.

---

## 6. Pending Information Required from Member 1 (AI/ML)

Please confirm the following data structures (passed through Member 2's API):

- **AI Chat / RAG Responses (`aiChatService.js`):**
  - Answer format (plain text, summary + bullets, or markdown).
  - Streaming vs. complete response delivery.
  - Citation object fields (document ID, filename, page number, text excerpt, bounding box/offsets if any).
  - Behavior when evidence is insufficient or no relevant documents exist.
- **Extracted Claims (`claimsService.js`):**
  - Claim ID format, statement text, category enum, entity/person field structure.
  - Source document & page citation structure.
  - Confidence score range (`0.0–1.0` vs. `0–100`).
- **Document Summaries (`claimsService.js`):**
  - Summary text structure, key findings array, extracted entities schema.
- **Contradiction Detection (`contradictionsService.js`):**
  - Contradiction ID format, Claim A / Claim B structure, supporting excerpts and page references.
  - Conflict type enum and severity enum (`critical`, `high`, `medium`, `low` or alternative values).
  - Explanation text format and allowed review-status values.
- **Evidence Timeline (`timelineService.js`):**
  - Event ID, title, description, event category enum.
  - Timestamp format and timezone handling (ISO 8601 UTC vs. local).
  - Confidence indicator scale and optional linkage to contradiction IDs.

---

## 7. How Developers Should Connect Real APIs Without Rewriting UI

1. **Keep UI components pure:** Pages and components should consume normalized data returned by `src/services/*Service.js`, not raw Axios responses.
2. **Use adapter functions inside services:** If a backend field name differs from the UI model (for example, `page_number` vs. `page`), transform it once inside the service module rather than editing multiple components.
3. **Reuse `createMultipartConfig(onUploadProgress)`:** Pass `buildDocumentUploadFormData(files, metadata)` and `createMultipartConfig(onUploadProgress)` to `apiClient.post(...)` once Member 2 confirms the upload endpoint and field keys.
4. **Reuse `normalizeApiError(error)`:** Axios interceptors already convert timeouts, network failures, and HTTP error responses into consistent `ServiceError` objects for UI error states.
5. **Attach auth in one place:** Add Bearer tokens or credentials inside the request interceptor in `src/services/api.js` once Member 2 confirms the auth mechanism.
