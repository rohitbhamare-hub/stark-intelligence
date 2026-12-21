import { AlertTriangle, Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import ContradictionCard from '../components/intelligence/ContradictionCard'
import { CONTRADICTION_SEVERITIES } from '../data/mockIntelligenceData'

function ContradictionsPage({
  contradictions,
  investigations,
  documents,
  onToggleReviewed,
  onOpenDocument,
}) {
  const [search, setSearch] = useState('')
  const [severityFilter, setSeverityFilter] = useState('all')
  const [caseFilter, setCaseFilter] = useState('all')
  const [reviewFilter, setReviewFilter] = useState('all')
  const [expandedIds, setExpandedIds] = useState(() => [
    contradictions[0]?.contradiction_id || '',
  ])

  const docMap = useMemo(
    () => new Map(documents.map((doc) => [doc.document_id, doc])),
    [documents],
  )
  const caseMap = useMemo(
    () => new Map(investigations.map((item) => [item.case_id, item.title])),
    [investigations],
  )

  const counts = useMemo(() => {
    return contradictions.reduce(
      (acc, item) => {
        acc[item.severity] = (acc[item.severity] || 0) + 1
        return acc
      },
      { critical: 0, high: 0, medium: 0, low: 0 },
    )
  }, [contradictions])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return contradictions.filter((item) => {
      if (severityFilter !== 'all' && item.severity !== severityFilter) {
        return false
      }
      if (caseFilter !== 'all' && item.case_id !== caseFilter) {
        return false
      }
      if (reviewFilter !== 'all' && item.review_status !== reviewFilter) {
        return false
      }
      if (!q) return true
      return (
        item.contradiction_id.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.explanation.toLowerCase().includes(q) ||
        item.claim_a.text.toLowerCase().includes(q) ||
        item.claim_b.text.toLowerCase().includes(q) ||
        item.case_id.toLowerCase().includes(q)
      )
    })
  }, [contradictions, search, severityFilter, caseFilter, reviewFilter])

  const hasFilters =
    Boolean(search.trim()) ||
    severityFilter !== 'all' ||
    caseFilter !== 'all' ||
    reviewFilter !== 'all'

  function toggleExpand(id) {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  function clearFilters() {
    setSearch('')
    setSeverityFilter('all')
    setCaseFilter('all')
    setReviewFilter('all')
  }

  const statItems = [
    { key: 'all', label: 'Total Contradictions', value: contradictions.length, tone: 'text-white' },
    { key: 'critical', label: 'Critical', value: counts.critical, tone: 'text-rose-300' },
    { key: 'high', label: 'High', value: counts.high, tone: 'text-orange-300' },
    { key: 'medium', label: 'Medium', value: counts.medium, tone: 'text-amber-300' },
    { key: 'low', label: 'Low', value: counts.low, tone: 'text-sky-300' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="border-b border-slate-800/80 pb-5">
        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
          <AlertTriangle className="h-3 w-3" />
          Sample Mock Contradiction Analysis
        </div>
        <h2 className="text-2xl font-semibold tracking-tight text-white">
          Contradiction Detection
        </h2>
        <p className="mt-1 max-w-2xl text-sm text-slate-400">
          Compare conflicting dates, measurements, and statements extracted from
          different case documents. Expand any record to inspect both sides and
          mark review progress.
        </p>
      </section>

      {/* Severity stats strip */}
      <section
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        aria-label="Contradiction severity breakdown"
      >
        {statItems.map((item) => {
          const active = severityFilter === item.key
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setSeverityFilter(item.key)}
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

      {/* Filter toolbar */}
      <section className="flex flex-col gap-3 rounded-xl border border-slate-800/90 bg-[#0f1623] p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-sm">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search ID, claims, or explanation..."
            aria-label="Search contradictions"
            className="h-9 w-full rounded-lg border border-slate-800 bg-[#090d16] pr-8 pl-9 text-xs text-slate-100 placeholder-slate-500 focus:border-sky-500/60 focus:outline-none"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-0.5 text-slate-500 hover:text-slate-200"
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={severityFilter}
            onChange={(event) => setSeverityFilter(event.target.value)}
            aria-label="Filter by severity"
            className="h-9 rounded-lg border border-slate-800 bg-[#090d16] px-3 text-xs font-medium text-slate-200 focus:border-sky-500/60 focus:outline-none"
          >
            {CONTRADICTION_SEVERITIES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select
            value={caseFilter}
            onChange={(event) => setCaseFilter(event.target.value)}
            aria-label="Filter by investigation"
            className="h-9 rounded-lg border border-slate-800 bg-[#090d16] px-3 text-xs font-medium text-slate-200 focus:border-sky-500/60 focus:outline-none"
          >
            <option value="all">All Investigations</option>
            {investigations.map((item) => (
              <option key={item.case_id} value={item.case_id}>
                {item.case_id} — {item.title}
              </option>
            ))}
          </select>

          <select
            value={reviewFilter}
            onChange={(event) => setReviewFilter(event.target.value)}
            aria-label="Filter by review status"
            className="h-9 rounded-lg border border-slate-800 bg-[#090d16] px-3 text-xs font-medium text-slate-200 focus:border-sky-500/60 focus:outline-none"
          >
            <option value="all">All Review States</option>
            <option value="unreviewed">Unreviewed</option>
            <option value="reviewed">Reviewed</option>
          </select>

          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="h-9 rounded-lg border border-slate-700 bg-slate-800/70 px-3 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white"
            >
              Clear
            </button>
          )}
        </div>
      </section>

      {/* Expand/collapse utilities */}
      {filtered.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span className="tabular-nums">
            Showing {filtered.length}{' '}
            {filtered.length === 1 ? 'contradiction' : 'contradictions'}
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                setExpandedIds(filtered.map((item) => item.contradiction_id))
              }
              className="font-medium text-sky-400 hover:text-sky-300"
            >
              Expand all
            </button>
            <button
              type="button"
              onClick={() => setExpandedIds([])}
              className="font-medium text-slate-400 hover:text-slate-200"
            >
              Collapse all
            </button>
          </div>
        </div>
      )}

      {/* Cards or empty state */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-800/90 bg-[#0f1623] px-6 py-14 text-center">
          <p className="text-sm font-medium text-slate-200">
            No contradictions match your current filters
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Try resetting the severity, investigation, or search filter.
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 rounded-lg border border-sky-500/30 bg-sky-500/10 px-3.5 py-2 text-xs font-medium text-sky-300 hover:bg-sky-500/20"
            >
              Reset filters
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-3.5">
          {filtered.map((item) => (
            <ContradictionCard
              key={item.contradiction_id}
              contradiction={item}
              investigationTitle={caseMap.get(item.case_id)}
              docMap={docMap}
              expanded={expandedIds.includes(item.contradiction_id)}
              onToggleExpand={() => toggleExpand(item.contradiction_id)}
              onToggleReviewed={onToggleReviewed}
              onOpenDocument={onOpenDocument}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default ContradictionsPage
