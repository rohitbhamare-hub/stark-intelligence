# Stark Intelligence — Developer Setup Guide (macOS & VS Code)

This guide walks all three team members through setting up the **Stark Intelligence** repository locally on macOS.

---

## 1. Required Software

- **Git** (macOS Command Line Tools: `xcode-select --install`)
- **Python 3.12**
- **uv** (Python package and environment manager)
- **Node.js (v20+ LTS recommended) & npm**
- **VS Code** (recommended extensions: Python, Ruff/Pylance, ESLint, Tailwind CSS IntelliSense)
- **AWS CLI v2** (optional for Phase 1, required when integrating S3, Textract, Bedrock, and DynamoDB)

---

## 2. Install `uv`, Python 3.12, and Node.js (macOS)

Using [Homebrew](https://brew.sh/):

```bash
brew install uv node
```

Install Python 3.12 via `uv` (if not already installed):

```bash
uv python install 3.12
```

Verify installations:

```bash
uv --version
node --version
npm --version
```

---

## 3. Clone the Repository

```bash
git clone https://github.com/rohitbhamare-hub/stark-intelligence.git
cd stark-intelligence
```

Open in VS Code:

```bash
code .
```

---

## 4. Backend Setup

```bash
cd backend
uv sync
```

This creates `backend/.venv` with Python 3.12 and installs all dependencies locked in `backend/uv.lock`.

Verify backend imports:

```bash
uv run python -c "import fastapi, boto3, fitz, docx, chromadb; print('Backend imports OK')"
```

---

## 5. Frontend Setup

From the repository root:

```bash
cd frontend
npm install
```

---

## 6. Environment Variable Configuration

### Backend (`backend/.env`)

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` as needed for your local setup.

> **Security Note:**
> - **Never** commit `backend/.env` or any real AWS keys to Git.
> - Prefer **IAM roles** (in cloud environments) or a named **AWS CLI profile** locally (`AWS_PROFILE=your-profile` via `aws configure` or `aws sso login`) instead of static access keys.

### Frontend (`frontend/.env`)

```bash
cp frontend/.env.example frontend/.env
```

By default, `VITE_API_BASE_URL=http://localhost:8000` points to the local FastAPI server.

---

## 7. Running the Application

### Start the Backend

```bash
cd backend
uv run uvicorn main:app --reload
```

- Health check: [http://localhost:8000/health](http://localhost:8000/health)
- Swagger UI: [http://localhost:8000/docs](http://localhost:8000/docs)

### Start the Frontend

In a separate terminal:

```bash
cd frontend
npm run dev
```

- Vite dev server: [http://localhost:5173](http://localhost:5173)

---

## 8. Running Tests, Lint, and Build

### Backend Tests

```bash
cd backend
uv run pytest
```

### Frontend Lint & Production Build

```bash
cd frontend
npm run lint
npm run build
```

---

## 9. Git Branch & Pull Request Workflow

### Branch Ownership

| Branch | Owner | Scope |
| :--- | :--- | :--- |
| `main` | Team (Protected) | Stable, integrated application |
| `ai-engine` | Member 1 | Document processing, OCR, RAG, claims, contradictions, timeline |
| `backend` | Member 2 | FastAPI routes, schemas, AWS S3/DynamoDB services |
| `frontend` | Member 3 | React UI, investigation dashboard, API integration |

### Daily Workflow

1. **Never commit directly to `main`.**
2. Sync your branch with `main` before starting new work:
   ```bash
   git checkout <your-branch>
   git pull origin main
   ```
3. Commit small, focused changes with clear messages:
   ```bash
   git add <files>
   git commit -m "feat(scope): short description"
   git push origin <your-branch>
   ```
4. Open a **Pull Request** into `main` on GitHub and request a review from at least one teammate before merging.
