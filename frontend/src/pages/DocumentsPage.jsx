import { FileSearch, Search, Upload, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import DocumentCard from '../components/documents/DocumentCard'
import DocumentRow from '../components/documents/DocumentRow'
import DocumentUploadModal from '../components/documents/DocumentUploadModal'

const TYPE_FILTERS = [
  { value: 'all', label: 'All Types' },
  { value: 'pdf', label: 'PDF' },
  { value: 'docx', label: 'DOCX' },
  { value: 'png', label: 'PNG' },
  { value: 'jpg', label: 'JPG' },
]

const STATUS_FILTERS = [
  { value: 'all', label: 'All Statuses' },
  { value: 'analyzed', label: 'Analyzed' },
  { value: 'processing', label: 'Processing' },
  { value: 'uploaded', label: 'Uploaded' },
  { value: 'failed', label: 'Failed' },
]

function DocumentsPage({
  documents,
  investigations,
  globalSearchQuery,
  onUploadDocuments,
  onOpenDocument,
}) {
  const [searchParams, setSearchParams] = useSearchParams()
  const caseParam = searchParams.get('case') || ''

  const [docSearch, setDocSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [uploadOpen, setUploadOpen] = useState(false)

  const investigationMap = useMemo(() => {
    const map = {}
    investigations.forEach((item) => {
      map[item.case_id] = item.title
    })
    return map
  }, [investigations])

  const statusTotals = useMemo(() => {
    return documents.reduce(
      (acc, doc) => {
        acc[doc.status] = (acc[doc.status] || 0) + 1
        return acc
      },
      { uploaded: 0, processing: 0, analyzed: 0, failed: 0 },
    )
  }, [documents])

  const filteredDocuments = useMemo(() => {
    const effectiveQuery = (docSearch || globalSearchQuery).trim().toLowerCase()

    return documents.filter((doc) => {
      if (caseParam && doc.case_id !== caseParam) return false
      if (typeFilter !== 'all' && doc.file_type !== typeFilter) return false
      if (statusFilter !== 'all' && doc.status !== statusFilter) return false

      if (!effectiveQuery) return true
      const caseTitle = (investigationMap[doc.case_id] || '').toLowerCase()
      return (
        doc.filename.toLowerCase().includes(effectiveQuery) ||
        doc.case_id.toLowerCase().includes(effectiveQuery) ||
        doc.doc_category.toLowerCase().includes(effectiveQuery) ||
        doc.file_type.toLowerCase().includes(effectiveQuery) ||
        caseTitle.includes(effectiveQuery)
      )
    })
  }, [
    documents,
    caseParam,
    typeFilter,
    statusFilter,
    docSearch,
    globalSearchQuery,
    investigationMap,
  ])

  const hasActiveFilters =
    Boolean(caseParam) ||
    Boolean(docSearch.trim()) ||
    typeFilter !== 'all' ||
    statusFilter !== 'all'

  function clearCaseFilter() {
    const next = new URLSearchParams(searchParams)
    next.delete('case')
    setSearchParams(next)
  }

  function clearAllFilters() {
    setDocSearch('')
    setTypeFilter('all')
    setStatusFilter('all')
    if (caseParam) clearCaseFilter()
  }

  const summaryItems = [
    { key: 'all', label: 'Total Files', value: documents.length, tone: 'text-white' },
    { key: 'analyzed', label: 'Analyzed', value: statusTotals.analyzed, tone: 'text-emerald-300' },
    { key: 'processing', label: 'Processing', value: statusTotals.processing, tone: 'text-amber-300' },
    { key: 'uploaded', label: 'Uploaded', value: statusTotals.uploaded, tone: 'text-sky-300' },
    { key: 'failed', label: 'Failed', value: statusTotals.failed, tone: 'text-rose-300' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="flex flex-col gap-4 border-b border-slate-800/80 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            Document Intelligence Library
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-400">
            Browse, filter, and inspect case evidence records. Local mock upload
            is available for previewing ingestion workflows without connecting
            to AWS or the AI engine.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setUploadOpen(true)}
          className="inline-flex items-center gap-2 self-start rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 sm:self-auto"
        >
          <Upload className="h-3.5 w-3.5" />
          Upload Documents
        </button>
      </section>

      {/* Quick status summary strip */}
      <section
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        aria-label="Document status summary"
      >
        {summaryItems.map((item) => {
          const active = statusFilter === item.key
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setStatusFilter(item.key)}
              className={`rounded-xl border p-3.5 text-left transition-colors ${
                active
                  ? 'border-sky-500/40 bg-sky-500/10'
                  : 'border-slate-800/90 bg-[#0f1623] hover:border-slate-700'
              }`}
            >
              <p className="text-[11px] font-medium text-slate-400">
                {item.label}
              </p>
              <p
                className={`mt-1 font-mono text-2xl font-semibold tabular-nums ${item.tone}`}
              >
                {item.value}
              </p>
            </button>
          )
        })}
      </section>

      {/* Active case filter chip */}
      {caseParam && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-200">
            Filtered by case:
            <span className="font-mono font-semibold">{caseParam}</span>
            {investigationMap[caseParam] ? ` — ${investigationMap[caseParam]}` : ''}
            <button
              type="button"
              onClick={clearCaseFilter}
              className="rounded-full p-0.5 text-cyan-300 hover:bg-cyan-500/20"
              aria-label="Clear case filter"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </span>
        </div>
      )}

      {/* Search & filter controls */}
      <section className="overflow-hidden rounded-xl border border-slate-800/90 bg-[#0f1623]">
        <div className="flex flex-col gap-3 border-b border-slate-800/80 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500"
              aria-hidden="true"
            />
            <input
              type="search"
              value={docSearch}
              onChange={(event) => setDocSearch(event.target.value)}
              placeholder="Search filename, case ID, or document type..."
              aria-label="Search documents"
              className="h-9 w-full rounded-lg border border-slate-800 bg-[#090d16] pr-8 pl-9 text-sm text-slate-100 placeholder-slate-500 focus:border-sky-500/60 focus:ring-1 focus:ring-sky-500/40 focus:outline-none"
            />
            {docSearch && (
              <button
                type="button"
                onClick={() => setDocSearch('')}
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-0.5 text-slate-500 hover:text-slate-200"
                aria-label="Clear document search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}
              aria-label="Filter by file type"
              className="h-9 rounded-lg border border-slate-800 bg-[#090d16] px-3 text-xs font-medium text-slate-200 focus:border-sky-500/60 focus:outline-none"
            >
              {TYPE_FILTERS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter by processing status"
              className="h-9 rounded-lg border border-slate-800 bg-[#090d16] px-3 text-xs font-medium text-slate-200 focus:border-sky-500/60 focus:outline-none"
            >
              {STATUS_FILTERS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="h-9 rounded-lg border border-slate-700 bg-slate-800/70 px-3 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-700 hover:text-white"
              >
                Clear filters
              </button>
            )}

            <span className="ml-auto text-xs text-slate-500 tabular-nums lg:ml-1">
              {filteredDocuments.length}{' '}
              {filteredDocuments.length === 1 ? 'document' : 'documents'}
            </span>
          </div>
        </div>

        {/* Empty state */}
        {filteredDocuments.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-slate-800 bg-slate-900 text-slate-500">
              <FileSearch className="h-5 w-5" />
            </div>
            <p className="text-sm font-medium text-slate-200">
              No documents match your filters
            </p>
            <p className="mt-1 max-w-sm text-xs text-slate-400">
              Try adjusting your search query, file type, or status filter — or
              add new files to the local library.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700"
                >
                  Clear filters
                </button>
              )}
              <button
                type="button"
                onClick={() => setUploadOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400"
              >
                <Upload className="h-3.5 w-3.5" />
                Upload Documents
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[820px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-800/70 bg-[#0c1220]/60 text-[11px] font-medium tracking-wider text-slate-500 uppercase">
                    <th className="px-5 py-3">Document</th>
                    <th className="px-4 py-3">Investigation</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Size</th>
                    <th className="px-4 py-3">Uploaded</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-5 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {filteredDocuments.map((doc) => (
                    <DocumentRow
                      key={doc.document_id}
                      document={doc}
                      investigationTitle={investigationMap[doc.case_id]}
                      onViewDetails={(selected) =>
                        onOpenDocument(selected.document_id)
                      }
                    />
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="grid gap-3 p-4 md:hidden">
              {filteredDocuments.map((doc) => (
                <DocumentCard
                  key={doc.document_id}
                  document={doc}
                  investigationTitle={investigationMap[doc.case_id]}
                  onViewDetails={(selected) =>
                    onOpenDocument(selected.document_id)
                  }
                />
              ))}
            </div>
          </>
        )}
      </section>

      {/* Upload modal */}
      <DocumentUploadModal
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        investigations={investigations}
        defaultCaseId={caseParam}
        onUploadComplete={onUploadDocuments}
      />
    </div>
  )
}

export default DocumentsPage
