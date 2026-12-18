# Stark Intelligence — API Contracts

> **Status:** Only `GET /health` is currently implemented. All `/api/*` endpoints below are **planned contracts** for Phase 2+ so the frontend, backend, and AI engine teams can develop independently against a shared specification.

## Conventions

- **Base URL (local):** `http://localhost:8000`
- **Content Type:** `application/json` (except file uploads, which use `multipart/form-data`)
- **Primary Identifiers:**
  - `case_id` (string, e.g., `"case_01JXYZ..."`)
  - `document_id` (string, e.g., `"doc_01JXYZ..."`)
  - `claim_id` (string, e.g., `"claim_01JXYZ..."`)
- **Standard Error Format:**
  ```json
  {
    "detail": "Human-readable error message"
  }
  ```

---

## 1. Health Check *(Implemented)*

- **Method:** `GET`
- **URL:** `/health`
- **Purpose:** Verify that the FastAPI service is running and reachable.
- **Required Request Fields:** None.

**Example Response (`200 OK`):**
```json
{
  "status": "ok",
  "project": "Stark Intelligence"
}
```

**Possible Error Responses:**
- `500 Internal Server Error`: Unexpected server failure.

---

## 2. Create Investigation Case *(Planned)*

- **Method:** `POST`
- **URL:** `/api/cases`
- **Purpose:** Create a new disaster investigation case.
- **Required Request Fields:**
  - `title` (string, required): Case title.
  - `description` (string, optional): Short summary of the incident.
  - `incident_type` (string, optional): e.g., `"industrial_accident"`, `"flood"`, `"infrastructure_failure"`.
  - `location` (string, optional): Incident location.

**Example Request:**
```json
{
  "title": "Substation 4B Transformer Fire",
  "description": "Investigation into the November 2026 transformer failure and response timeline.",
  "incident_type": "infrastructure_failure",
  "location": "Navi Mumbai, MH"
}
```

**Example Response (`201 Created`):**
```json
{
  "case_id": "case_01J9A8K2M4P7",
  "title": "Substation 4B Transformer Fire",
  "description": "Investigation into the November 2026 transformer failure and response timeline.",
  "incident_type": "infrastructure_failure",
  "location": "Navi Mumbai, MH",
  "status": "open",
  "document_count": 0,
  "created_at": "2026-12-18T08:00:00Z"
}
```

**Possible Error Responses:**
- `422 Unprocessable Entity`: Missing or invalid request fields.
- `500 Internal Server Error`: Failed to persist case metadata in DynamoDB.

---

## 3. List Investigation Cases *(Planned)*

- **Method:** `GET`
- **URL:** `/api/cases`
- **Purpose:** Retrieve all investigation cases.
- **Required Request Fields:** None (optional query parameters: `status`, `limit`).

**Example Response (`200 OK`):**
```json
{
  "cases": [
    {
      "case_id": "case_01J9A8K2M4P7",
      "title": "Substation 4B Transformer Fire",
      "incident_type": "infrastructure_failure",
      "status": "open",
      "document_count": 4,
      "created_at": "2026-12-18T08:00:00Z"
    }
  ],
  "total": 1
}
```

**Possible Error Responses:**
- `500 Internal Server Error`: Failed to query cases from DynamoDB.

---

## 4. Upload Case Documents *(Planned)*

- **Method:** `POST`
- **URL:** `/api/documents/upload`
- **Purpose:** Upload one or more incident documents (PDF, DOCX, images, logs) for a specific case, store them in Amazon S3, and trigger extraction/indexing.
- **Required Request Fields (`multipart/form-data`):**
  - `case_id` (form field, string, required): Target investigation case ID.
  - `files` (file field(s), required): One or more uploaded files.

**Example Request (`multipart/form-data`):**
```text
POST /api/documents/upload
Content-Type: multipart/form-data

case_id=case_01J9A8K2M4P7
files=@incident_report.pdf
files=@operator_log.docx
```

**Example Response (`202 Accepted`):**
```json
{
  "case_id": "case_01J9A8K2M4P7",
  "uploaded_documents": [
    {
      "document_id": "doc_01J9A9B1X2Y3",
      "filename": "incident_report.pdf",
      "content_type": "application/pdf",
      "s3_key": "cases/case_01J9A8K2M4P7/doc_01J9A9B1X2Y3/incident_report.pdf",
      "status": "processing"
    },
    {
      "document_id": "doc_01J9A9B4Z5W6",
      "filename": "operator_log.docx",
      "content_type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "s3_key": "cases/case_01J9A8K2M4P7/doc_01J9A9B4Z5W6/operator_log.docx",
      "status": "processing"
    }
  ]
}
```

**Possible Error Responses:**
- `400 Bad Request`: Unsupported file type or empty file list.
- `404 Not Found`: `case_id` does not exist.
- `413 Content Too Large`: File exceeds maximum upload size.
- `500 Internal Server Error`: S3 upload or ingestion trigger failed.

---

## 5. Get Document Metadata & Processing Status *(Planned)*

- **Method:** `GET`
- **URL:** `/api/documents/{document_id}`
- **Purpose:** Retrieve metadata, processing status, page count, and extracted text summary for an uploaded document.
- **Required Request Fields:**
  - `document_id` (path parameter, string, required).

**Example Response (`200 OK`):**
```json
{
  "document_id": "doc_01J9A9B1X2Y3",
  "case_id": "case_01J9A8K2M4P7",
  "filename": "incident_report.pdf",
  "content_type": "application/pdf",
  "page_count": 14,
  "extraction_method": "pymupdf",
  "status": "indexed",
  "claim_count": 19,
  "uploaded_at": "2026-12-18T08:05:00Z"
}
```

**Possible Error Responses:**
- `404 Not Found`: `document_id` does not exist.
- `500 Internal Server Error`: Metadata lookup failed.

---

## 6. Ask Investigation Question (RAG Q&A) *(Planned)*

- **Method:** `POST`
- **URL:** `/api/investigation/{case_id}/ask`
- **Purpose:** Answer an investigator's natural-language question using Retrieval-Augmented Generation (RAG) over the case's indexed documents, returning grounded citations.
- **Required Request Fields:**
  - `case_id` (path parameter, string, required).
  - `question` (JSON body, string, required).
  - `top_k` (JSON body, integer, optional, default `5`).

**Example Request:**
```json
{
  "question": "When did the backup cooling pump fail according to the logs?",
  "top_k": 5
}
```

**Example Response (`200 OK`):**
```json
{
  "case_id": "case_01J9A8K2M4P7",
  "question": "When did the backup cooling pump fail according to the logs?",
  "answer": "The backup cooling pump tripped offline at 14:22 IST due to a relay fault, prior to the main transformer overheat alarm at 14:31 IST.",
  "citations": [
    {
      "document_id": "doc_01J9A9B1X2Y3",
      "document_name": "incident_report.pdf",
      "page_number": 4,
      "excerpt": "At 14:22 IST, Backup Cooling Pump B-2 tripped on overcurrent relay R-14."
    },
    {
      "document_id": "doc_01J9A9B4Z5W6",
      "document_name": "operator_log.docx",
      "page_number": 2,
      "excerpt": "14:31 - Main transformer high-temp alarm sounded in control room."
    }
  ]
}
```

**Possible Error Responses:**
- `404 Not Found`: `case_id` does not exist.
- `409 Conflict`: No indexed documents available for this case yet.
- `422 Unprocessable Entity`: Empty or invalid `question`.
- `502 Bad Gateway`: Bedrock or ChromaDB query failure.

---

## 7. Get Detected Contradictions *(Planned)*

- **Method:** `GET`
- **URL:** `/api/investigation/{case_id}/contradictions`
- **Purpose:** Return conflicting claims detected across case documents, including both claims and their source evidence.
- **Required Request Fields:**
  - `case_id` (path parameter, string, required).

**Example Response (`200 OK`):**
```json
{
  "case_id": "case_01J9A8K2M4P7",
  "contradictions": [
    {
      "contradiction_id": "contr_01J9AB12CD34",
      "severity": "high",
      "topic": "Backup cooling pump activation time",
      "explanation": "The preliminary incident report states the backup pump ran continuously until 14:40 IST, whereas the SCADA operator log records a relay trip at 14:22 IST.",
      "claim_a": {
        "claim_id": "claim_01J9AA111111",
        "statement": "Backup cooling pump B-2 remained operational until 14:40 IST.",
        "document_id": "doc_01J9A9B1X2Y3",
        "document_name": "incident_report.pdf",
        "page_number": 3,
        "excerpt": "Cooling pump B-2 operated normally until manual shutdown at 14:40 IST."
      },
      "claim_b": {
        "claim_id": "claim_01J9AA222222",
        "statement": "Backup cooling pump B-2 tripped offline at 14:22 IST.",
        "document_id": "doc_01J9A9B4Z5W6",
        "document_name": "operator_log.docx",
        "page_number": 2,
        "excerpt": "14:22 IST - Pump B-2 offline (relay R-14 trip)."
      }
    }
  ],
  "total": 1
}
```

**Possible Error Responses:**
- `404 Not Found`: `case_id` does not exist.
- `500 Internal Server Error`: Contradiction retrieval failed.

---

## 8. Get Reconstructed Investigation Timeline *(Planned)*

- **Method:** `GET`
- **URL:** `/api/investigation/{case_id}/timeline`
- **Purpose:** Return a chronological timeline of events extracted from all case documents, with source citations.
- **Required Request Fields:**
  - `case_id` (path parameter, string, required).

**Example Response (`200 OK`):**
```json
{
  "case_id": "case_01J9A8K2M4P7",
  "events": [
    {
      "event_id": "evt_01J9AC0001",
      "timestamp": "2026-11-12T14:22:00+05:30",
      "title": "Backup cooling pump tripped",
      "description": "Backup Cooling Pump B-2 tripped on overcurrent relay R-14.",
      "claim_id": "claim_01J9AA222222",
      "source": {
        "document_id": "doc_01J9A9B4Z5W6",
        "document_name": "operator_log.docx",
        "page_number": 2,
        "excerpt": "14:22 IST - Pump B-2 offline (relay R-14 trip)."
      }
    },
    {
      "event_id": "evt_01J9AC0002",
      "timestamp": "2026-11-12T14:31:00+05:30",
      "title": "Main transformer overheat alarm",
      "description": "Control room received high-temperature alarm on Transformer T-4B.",
      "claim_id": "claim_01J9AA333333",
      "source": {
        "document_id": "doc_01J9A9B1X2Y3",
        "document_name": "incident_report.pdf",
        "page_number": 4,
        "excerpt": "14:31 - Main transformer high-temp alarm sounded in control room."
      }
    }
  ],
  "total": 2
}
```

**Possible Error Responses:**
- `404 Not Found`: `case_id` does not exist.
- `500 Internal Server Error`: Timeline generation or retrieval failed.

---

## 9. Get Executive Investigation Summary *(Planned)*

- **Method:** `GET`
- **URL:** `/api/investigation/{case_id}/summary`
- **Purpose:** Return a synthesized case summary, key findings, unresolved gaps, and grounded evidence references.
- **Required Request Fields:**
  - `case_id` (path parameter, string, required).

**Example Response (`200 OK`):**
```json
{
  "case_id": "case_01J9A8K2M4P7",
  "summary": "Available records indicate Transformer T-4B overheated at 14:31 IST following a cooling pump trip at 14:22 IST. However, the preliminary incident report conflicts with the operator log regarding pump availability.",
  "key_findings": [
    "Relay R-14 tripped Backup Cooling Pump B-2 at 14:22 IST.",
    "One high-severity timeline contradiction exists between incident_report.pdf and operator_log.docx."
  ],
  "evidence": [
    {
      "claim_id": "claim_01J9AA222222",
      "document_id": "doc_01J9A9B4Z5W6",
      "document_name": "operator_log.docx",
      "page_number": 2,
      "excerpt": "14:22 IST - Pump B-2 offline (relay R-14 trip)."
    }
  ],
  "generated_at": "2026-12-18T08:15:00Z"
}
```

**Possible Error Responses:**
- `404 Not Found`: `case_id` does not exist.
- `500 Internal Server Error`: Summary generation failed.
