# Stark Intelligence — System Architecture

## Overview

**Stark Intelligence** is an AI-powered disaster investigation and document intelligence platform built for the **AWS Doomsday Challenge 2026**. It helps investigators ingest heterogeneous incident records (PDFs, Word documents, scanned reports, and logs), extract verifiable claims, detect cross-document contradictions, reconstruct event timelines, and answer natural-language questions with page-level citations.

---

## Implementation Status

| Layer | Component | Status |
| :--- | :--- | :--- |
| **Frontend** | React + Vite + Tailwind CSS v4 + Router/Axios/Lucide setup | **Configured (Template UI)** |
| **Frontend** | Investigation Dashboard, Case Views, Evidence Viewer | *Planned* |
| **Backend** | FastAPI app (`main.py`), `Settings` (`app/core/config.py`), `GET /health`, Swagger (`/docs`) | **Implemented** |
| **Backend** | Case, Document, and Investigation API routes & services | *Planned* |
| **AI Engine** | Document extraction (`PyMuPDF`, `python-docx`), OCR (`Amazon Textract`) | *Planned* |
| **AI Engine** | Claim extraction, Embeddings, RAG, Contradiction detection, Timeline generation (`Amazon Bedrock` + `ChromaDB`) | *Planned* |
| **Infrastructure** | `Amazon S3` (document storage), `DynamoDB` (case/document metadata), `ChromaDB` (vector store) | *Planned* |

---

## Component Responsibilities

### 1. Frontend (React + Vite + Tailwind CSS)
- Provides the investigator workspace for creating cases, uploading documents, asking RAG questions, reviewing detected contradictions, and inspecting reconstructed timelines.
- Communicates with the FastAPI backend over HTTP/JSON and `multipart/form-data` using `axios` (configured via `VITE_API_BASE_URL`).

### 2. Backend (Python 3.12 + FastAPI)
- Exposes REST endpoints documented in [`docs/api_contracts.md`](./api_contracts.md).
- Validates requests and responses with Pydantic schemas (`app/schemas/`).
- Orchestrates file storage in Amazon S3, metadata persistence in DynamoDB, and AI pipelines in `app/ai/`.

### 3. AI Engine (`backend/app/ai/`)
- **Document Extraction & OCR:** Extracts text and page numbers from native PDFs (`PyMuPDF`) and `.docx` files (`python-docx`), falling back to **Amazon Textract** for scanned PDFs and images.
- **Claim Extraction:** Uses **Amazon Bedrock** LLMs to extract structured, attributed claims (`claim_id`, timestamp, entity, statement, `document_id`, `page_number`, `excerpt`).
- **Embeddings & RAG:** Generates vector embeddings via **Amazon Bedrock** and stores/queries document chunks in **ChromaDB** for grounded Q&A.
- **Contradiction Detection:** Compares extracted claims across documents to flag conflicting timestamps, quantities, or causal statements with side-by-side evidence.
- **Timeline Generation:** Orders dated claims chronologically into an investigation timeline.

### 4. Infrastructure & Data Stores
- **Amazon S3:** Durable object storage for raw uploaded case documents.
- **Amazon DynamoDB:** Low-latency NoSQL storage for cases, document processing state, extracted claims, contradictions, and timelines.
- **Amazon Textract:** Managed OCR for scanned documents and forms.
- **Amazon Bedrock:** Managed foundation models for text generation, structured extraction, and embeddings.
- **ChromaDB:** Local/embedded vector database (`CHROMA_PERSIST_DIRECTORY`) for semantic chunk retrieval.

---

## Architecture Diagram

```mermaid
flowchart LR
    UI["React Frontend<br/>(Vite + Tailwind CSS)"]
    API["FastAPI Backend<br/>(Python 3.12 + Pydantic)"]

    subgraph AI["Document Processing & AI Engine (Planned)"]
        EXT["Extraction & OCR<br/>(PyMuPDF, python-docx, Textract)"]
        CLM["Claim & Timeline<br/>Extraction"]
        RAG["Embeddings, RAG &<br/>Contradiction Detection"]
    end

    subgraph DATA["Databases & AWS Services (Planned)"]
        S3["Amazon S3<br/>(Raw Documents)"]
        DDB["Amazon DynamoDB<br/>(Cases & Metadata)"]
        CHROMA["ChromaDB<br/>(Vector Embeddings)"]
        BEDROCK["Amazon Bedrock<br/>(LLM & Embeddings)"]
        TEXTRACT["Amazon Textract<br/>(OCR)"]
    end

    RES["Investigation Results<br/>(Grounded Answers, Contradictions, Timeline)"]

    UI -->|"REST / Multipart"| API
    API -->|"Store / Fetch Files"| S3
    API -->|"Read / Write State"| DDB
    API --> EXT
    EXT -->|"Scanned Pages"| TEXTRACT
    EXT --> CLM
    EXT --> RAG
    CLM --> BEDROCK
    RAG --> BEDROCK
    RAG -->|"Index / Query Vectors"| CHROMA
    API --> RES
    RES -->|"JSON + Citations"| UI
```
