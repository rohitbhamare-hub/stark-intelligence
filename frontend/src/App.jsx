import { CheckCircle2, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import NewInvestigationModal from './components/dashboard/NewInvestigationModal'
import DocumentDetailModal from './components/documents/DocumentDetailModal'
import {
  BASE_DOCUMENT_COUNTS,
  INITIAL_ACTIVITY,
  INITIAL_INVESTIGATIONS,
  INITIAL_NOTIFICATIONS,
} from './data/mockDashboardData'
import { INITIAL_DOCUMENTS } from './data/mockDocumentsData'
import {
  EXTRACTED_CLAIMS,
  INITIAL_CONTRADICTIONS,
  TIMELINE_EVENTS,
} from './data/mockIntelligenceData'
import AppLayout from './layouts/AppLayout'
import AiInvestigationPage from './pages/AiInvestigationPage'
import ContradictionsPage from './pages/ContradictionsPage'
import DocumentsPage from './pages/DocumentsPage'
import HomePage from './pages/HomePage'
import InvestigationsPage from './pages/InvestigationsPage'
import SettingsPage from './pages/SettingsPage'
import TimelinePage from './pages/TimelinePage'
import { formatUploadTimestamp } from './utils/fileUtils'

const INITIAL_DOC_STATUS_BASELINE = INITIAL_DOCUMENTS.reduce(
  (acc, doc) => {
    acc[doc.status] = (acc[doc.status] || 0) + 1
    return acc
  },
  { uploaded: 0, processing: 0, analyzed: 0, failed: 0 },
)

function App() {
  const [investigations, setInvestigations] = useState(INITIAL_INVESTIGATIONS)
  const [documents, setDocuments] = useState(INITIAL_DOCUMENTS)
  const [contradictions, setContradictions] = useState(INITIAL_CONTRADICTIONS)
  const [activities, setActivities] = useState(INITIAL_ACTIVITY)
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS)
  const [searchQuery, setSearchQuery] = useState('')
  const [newModalOpen, setNewModalOpen] = useState(false)
  const [activeDocumentId, setActiveDocumentId] = useState(null)
  const [toast, setToast] = useState(null)
  const simulationTimersRef = useRef([])
  const docCounterRef = useRef(1042)

  useEffect(() => {
    const timers = simulationTimersRef.current
    return () => {
      timers.forEach((timerId) => clearTimeout(timerId))
    }
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3500)
    return () => clearTimeout(timer)
  }, [toast])

  const filteredInvestigations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return investigations
    return investigations.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.case_id.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        item.status.toLowerCase().replace('_', ' ').includes(query),
    )
  }, [investigations, searchQuery])

  const documentCounts = useMemo(() => {
    const currentTotals = documents.reduce(
      (acc, doc) => {
        acc[doc.status] = (acc[doc.status] || 0) + 1
        return acc
      },
      { uploaded: 0, processing: 0, analyzed: 0, failed: 0 },
    )

    return {
      uploaded: Math.max(
        0,
        BASE_DOCUMENT_COUNTS.uploaded +
          (currentTotals.uploaded - INITIAL_DOC_STATUS_BASELINE.uploaded),
      ),
      processing: Math.max(
        0,
        BASE_DOCUMENT_COUNTS.processing +
          (currentTotals.processing - INITIAL_DOC_STATUS_BASELINE.processing),
      ),
      analyzed: Math.max(
        0,
        BASE_DOCUMENT_COUNTS.analyzed +
          (currentTotals.analyzed - INITIAL_DOC_STATUS_BASELINE.analyzed),
      ),
      failed: Math.max(
        0,
        BASE_DOCUMENT_COUNTS.failed +
          (currentTotals.failed - INITIAL_DOC_STATUS_BASELINE.failed),
      ),
    }
  }, [documents])

  const unreviewedContradictionsCount = useMemo(
    () =>
      contradictions.filter((item) => item.review_status !== 'reviewed').length,
    [contradictions],
  )

  const activeDocument = useMemo(
    () =>
      activeDocumentId
        ? documents.find((doc) => doc.document_id === activeDocumentId) || null
        : null,
    [documents, activeDocumentId],
  )

  const activeDocumentCaseTitle = useMemo(() => {
    if (!activeDocument) return ''
    return (
      investigations.find((item) => item.case_id === activeDocument.case_id)
        ?.title || ''
    )
  }, [activeDocument, investigations])

  function handleCreateInvestigation(payload) {
    const nextNumber = 42 + (investigations.length - INITIAL_INVESTIGATIONS.length)
    const caseId = `CASE-2026-${String(nextNumber).padStart(3, '0')}`

    const newCase = {
      case_id: caseId,
      title: payload.title,
      description: payload.description,
      incident_type: payload.incident_type,
      location: payload.location,
      status: payload.status,
      document_count: 0,
      claims_count: 0,
      contradictions_count: 0,
      progress: 0,
      updated_at: 'Just now',
      created_at: new Date().toISOString(),
      lead: 'K. Nair',
    }

    setInvestigations((prev) => [newCase, ...prev])
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        type: 'investigation_updated',
        title: 'New investigation created',
        description: `${payload.title} opened locally and awaiting evidence upload.`,
        case_id: caseId,
        timestamp: 'Just now',
      },
      ...prev.slice(0, 4),
    ])
    setToast(`Created ${caseId}: ${payload.title}`)
  }

  function handleUploadDocuments({ caseId, category, files }) {
    const timestamp = formatUploadTimestamp()
    const createdDocs = files.map((file) => {
      const nextId = `DOC-2026-${docCounterRef.current}`
      docCounterRef.current += 1

      return {
        document_id: nextId,
        filename: file.name,
        file_type: file.fileType,
        doc_category: category,
        case_id: caseId,
        uploaded_at: timestamp,
        size_bytes: file.size,
        pages: file.fileType === 'png' || file.fileType === 'jpg' ? 1 : null,
        status: 'uploaded',
        isLocalMock: true,
        extracted_preview:
          'Queued locally in demo state. Simulated preview text will appear momentarily (no real OCR or AI processing is performed).',
        entities: [
          { type: 'Case ID', value: caseId },
          { type: 'Document Type', value: category },
        ],
        key_findings: [
          'Added locally via mock upload; not sent to AWS or backend services.',
        ],
      }
    })

    const createdIds = new Set(createdDocs.map((doc) => doc.document_id))

    setDocuments((prev) => [...createdDocs, ...prev])
    setInvestigations((prev) =>
      prev.map((item) =>
        item.case_id === caseId
          ? {
              ...item,
              document_count: item.document_count + createdDocs.length,
              updated_at: 'Just now',
            }
          : item,
      ),
    )
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        type: 'document_uploaded',
        title: 'Local mock documents added',
        description: `${createdDocs.length} ${
          createdDocs.length === 1 ? 'file' : 'files'
        } queued locally in ${caseId} (${category}).`,
        case_id: caseId,
        timestamp: 'Just now',
      },
      ...prev.slice(0, 4),
    ])
    setToast(
      `Added ${createdDocs.length} mock ${
        createdDocs.length === 1 ? 'document' : 'documents'
      } to ${caseId}`,
    )

    // Simulate local processing progression (UI preview only)
    const processingTimer = setTimeout(() => {
      setDocuments((prev) =>
        prev.map((doc) =>
          createdIds.has(doc.document_id)
            ? {
                ...doc,
                status: 'processing',
                extracted_preview:
                  '[Simulated local processing]\nGenerating mock excerpt and entity placeholders for preview...',
              }
            : doc,
        ),
      )
    }, 1500)

    const analyzedTimer = setTimeout(() => {
      setDocuments((prev) =>
        prev.map((doc) =>
          createdIds.has(doc.document_id)
            ? {
                ...doc,
                status: 'analyzed',
                extracted_preview: `Sample mock preview for "${doc.filename}".\n\nNo backend OCR or AI extraction was executed in this demo view. When integrated with the FastAPI backend, verified page-level text excerpts from this ${doc.file_type.toUpperCase()} record will appear here.`,
                entities: [
                  { type: 'Case ID', value: doc.case_id },
                  { type: 'Document Type', value: doc.doc_category },
                  { type: 'Source Format', value: doc.file_type.toUpperCase() },
                  { type: 'Mode', value: 'Local UI Mock' },
                ],
                key_findings: [
                  'Simulated status transition completed locally (Uploaded → Processing → Analyzed).',
                  'Ready for real backend API integration in a later phase.',
                ],
              }
            : doc,
        ),
      )
    }, 4200)

    simulationTimersRef.current.push(processingTimer, analyzedTimer)
  }

  function handleToggleContradictionReviewed(contradictionId) {
    let nextStatus = 'reviewed'
    setContradictions((prev) =>
      prev.map((item) => {
        if (item.contradiction_id !== contradictionId) return item
        nextStatus =
          item.review_status === 'reviewed' ? 'unreviewed' : 'reviewed'
        return { ...item, review_status: nextStatus }
      }),
    )
    setToast(`${contradictionId} marked as ${nextStatus}`)
  }

  function handleMarkAllRead() {
    setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })))
  }

  return (
    <BrowserRouter>
      <AppLayout
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        notifications={notifications}
        onMarkAllRead={handleMarkAllRead}
        contradictionCount={unreviewedContradictionsCount}
      >
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                investigations={investigations}
                filteredInvestigations={filteredInvestigations}
                activities={activities}
                documentCounts={documentCounts}
                searchQuery={searchQuery}
                onClearSearch={() => setSearchQuery('')}
                onOpenNewInvestigation={() => setNewModalOpen(true)}
              />
            }
          />
          <Route
            path="/investigations"
            element={
              <InvestigationsPage
                investigations={filteredInvestigations}
                searchQuery={searchQuery}
                onClearSearch={() => setSearchQuery('')}
                onOpenNewInvestigation={() => setNewModalOpen(true)}
              />
            }
          />
          <Route
            path="/documents"
            element={
              <DocumentsPage
                documents={documents}
                investigations={investigations}
                globalSearchQuery={searchQuery}
                onUploadDocuments={handleUploadDocuments}
                onOpenDocument={setActiveDocumentId}
              />
            }
          />
          <Route
            path="/ai-investigation"
            element={
              <AiInvestigationPage
                investigations={investigations}
                documents={documents}
                contradictions={contradictions}
                claims={EXTRACTED_CLAIMS}
                timelineEvents={TIMELINE_EVENTS}
                onOpenDocument={setActiveDocumentId}
              />
            }
          />
          <Route
            path="/contradictions"
            element={
              <ContradictionsPage
                contradictions={contradictions}
                investigations={investigations}
                documents={documents}
                onToggleReviewed={handleToggleContradictionReviewed}
                onOpenDocument={setActiveDocumentId}
              />
            }
          />
          <Route
            path="/timeline"
            element={
              <TimelinePage
                events={TIMELINE_EVENTS}
                investigations={investigations}
                documents={documents}
                onOpenDocument={setActiveDocumentId}
              />
            }
          />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppLayout>

      <NewInvestigationModal
        open={newModalOpen}
        onClose={() => setNewModalOpen(false)}
        onCreate={handleCreateInvestigation}
      />

      <DocumentDetailModal
        document={activeDocument}
        investigationTitle={activeDocumentCaseTitle}
        onClose={() => setActiveDocumentId(null)}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-[#0f1623] px-4 py-3 text-xs font-medium text-slate-100 shadow-2xl shadow-black/70"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="ml-1 rounded p-0.5 text-slate-500 hover:text-slate-200"
            aria-label="Dismiss notification"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </BrowserRouter>
  )
}

export default App
