# Stark Intelligence

**AI-Powered Disaster Investigation and Document Intelligence Platform**  
*Built for the AWS Doomsday Challenge 2026*

---

## 1. Project Overview

**Stark Intelligence** is a collaborative, full-stack document intelligence platform designed to help disaster response teams, safety engineers, and investigators analyze large volumes of unstructured incident records quickly and accurately.

## 2. Problem Statement

Following major industrial accidents, infrastructure failures, or natural disasters, investigators must review hundreds of fragmented files—incident reports, SCADA logs, scanned field notes, maintenance records, and witness statements. Manual cross-referencing is slow and error-prone, making it easy to miss conflicting timelines or buried root-cause evidence.

## 3. Proposed Solution

Stark Intelligence ingests multi-format case documents, extracts structured claims with page-level provenance, indexes content for semantic retrieval, and uses foundation models to surface cross-document contradictions, reconstruct chronological timelines, and answer investigator questions with verifiable citations.

## 4. Planned Core Features

- **Case Management:** Organize investigations into isolated cases (`case_id`).
- **Multi-Format Document Ingestion:** Upload PDFs, `.docx` files, and scanned documents (`PyMuPDF`, `python-docx`, `Amazon Textract`).
- **Grounded RAG Q&A:** Ask natural-language questions and receive answers citing exact `document_name`, `page_number`, and `excerpt`.
- **Contradiction Detection:** Automatically flag conflicting statements or timestamps across documents.
- **Timeline Reconstruction:** Generate a chronological sequence of incident events linked to source evidence.
- **Executive Case Summary:** Synthesize key findings and unresolved gaps.

## 5. Technology Stack

- **Frontend:** React 19, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), React Router, Axios, Lucide React, ESLint
- **Backend:** Python 3.12, FastAPI, Uvicorn, Pydantic Settings, uv, pytest, httpx
- **AI & Document Processing (Planned):** PyMuPDF, python-docx, ChromaDB, Amazon Bedrock, Amazon Textract
- **Cloud Infrastructure (Planned):** Amazon S3, Amazon DynamoDB

## 6. Project Architecture

See [`docs/architecture.md`](docs/architecture.md) for the full system design and Mermaid diagram, and [`docs/api_contracts.md`](docs/api_contracts.md) for the shared API specification.

```text
React Frontend  --->  FastAPI Backend  --->  AI Engine & AWS Services (Planned)
(Vite + Tailwind)     (REST + CORS)          (S3, DynamoDB, Textract, Bedrock, ChromaDB)
```

## 7. Repository Structure

```text
stark-intelligence/
├── backend/
│   ├── app/
│   │   ├── ai/
│   │   │   ├── document_processing/
│   │   │   ├── prompts/
│   │   │   └── schemas/
│   │   ├── api/
│   │   │   └── routes/
│   │   ├── core/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── utils/
│   ├── tests/
│   ├── .env.example
│   ├── main.py
│   ├── pyproject.toml
│   ├── requirements.txt
│   └── uv.lock
├── docs/
│   ├── api_contracts.md
│   ├── architecture.md
│   └── setup.md
├── frontend/
│   ├── src/
│   ├── .env.example
│   ├── eslint.config.js
│   ├── package.json
│   └── vite.config.js
├── sample_data/
│   ├── documents/
│   └── expected_results/
├── .gitignore
└── README.md
```

## 8. Installation Instructions

Detailed macOS and VS Code instructions are in [`docs/setup.md`](docs/setup.md).

```bash
# Backend
cd backend
uv sync
cp .env.example .env

# Frontend
cd ../frontend
npm install
cp .env.example .env
```

## 9. Running Instructions

```bash
# Terminal 1: Backend (http://localhost:8000 | Swagger: http://localhost:8000/docs)
cd backend
uv run uvicorn main:app --reload

# Terminal 2: Frontend (http://localhost:5173)
cd frontend
npm run dev
```

Run tests and checks:

```bash
# Backend tests
cd backend && uv run pytest

# Frontend lint & build
cd frontend && npm run lint && npm run build
```

## 10. Team Work Distribution

| Member | Branch | Focus Area |
| :--- | :--- | :--- |
| Member 1 | `ai-engine` | Document extraction, OCR, claim extraction, RAG, contradiction detection, timeline |
| Member 2 | `backend` | FastAPI endpoints, Pydantic schemas, S3 & DynamoDB services |
| Member 3 | `frontend` | React UI, case & document views, investigation dashboard |

Developers work on their respective feature branches and merge into `main` via Pull Requests. Direct commits to `main` are not permitted.

## 11. Development Status

- **Completed (Phase 1 — Project Setup):**
  - Repository structure, Python 3.12 + `uv` backend environment, `requirements.txt`, and `uv.lock` verification.
  - Minimal FastAPI application (`GET /health`, Swagger `/docs`, CORS, Pydantic settings, `pytest` smoke tests).
  - React + Vite + Tailwind CSS v4 frontend configuration, ESLint, and build verification.
  - Environment templates (`backend/.env.example`, `frontend/.env.example`) and `.gitignore` rules.
  - API contracts (`docs/api_contracts.md`), architecture (`docs/architecture.md`), and setup guide (`docs/setup.md`).
- **Planned (Phase 2+):**
  - Case & document CRUD endpoints, S3/DynamoDB integrations, AI document processing, Textract OCR, Bedrock RAG/contradiction/timeline pipelines, and the investigation dashboard UI.
