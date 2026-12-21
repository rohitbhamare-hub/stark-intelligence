import { BookOpen, Quote, Search, Tag, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  CLAIM_CATEGORIES,
  DOCUMENT_SUMMARY_NOTES,
} from '../../data/mockIntelligenceData'
import FileTypeIcon from '../documents/FileTypeIcon'
import CitationChip from './CitationChip'
import ConfidenceMeter from './ConfidenceMeter'

const CATEGORY_STYLES = {
  causal: 'border-rose-500/25 bg-rose-500/10 text-rose-300',
  timeline: 'border-amber-500/25 bg-amber-500/10 text-amber-300',
  measurement: 'border-cyan-500/25 bg-cyan-500/10 text-cyan-300',
  maintenance: 'border-sky-500/25 bg-sky-500/10 text-sky-300',
  observation: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300',
}

function ClaimsAndSummariesPanel({
  claims,
  documents,
  investigations,
  selectedCaseId,
  onOpenDocument,
}) {
  const [subTab, setSubTab] = useState('claims') // claims | summaries
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')

  const docMap = useMemo(
    () => new Map(documents.map((doc) => [doc.document_id, doc])),
    [documents],
  )
  const caseMap = useMemo(
    () => new Map(investigations.map((item) => [item.case_id, item.title])),
    [investigations],
  )

  const filteredClaims = useMemo(() => {
    const q = search.trim().toLowerCase()
    return claims.filter((claim) => {
      if (selectedCaseId && claim.case_id !== selectedCaseId) return false
      if (categoryFilter !== 'all' && claim.category !== categoryFilter) {
        return false
      }
      if (!q) return true
      const doc = docMap.get(claim.document_id)
      return (
        claim.statement.toLowerCase().includes(q) ||
        claim.entity.toLowerCase().includes(q) ||
        claim.claim_id.toLowerCase().includes(q) ||
        claim.case_id.toLowerCase().includes(q) ||
        (doc?.filename || '').toLowerCase().includes(q)
      )
    })
  }, [claims, selectedCaseId, categoryFilter, search, docMap])

  const summaryCards = useMemo(() => {
    const q = search.trim().toLowerCase()
    return documents
      .filter((doc) => {
        if (selectedCaseId && doc.case_id !== selectedCaseId) return false
        if (!DOCUMENT_SUMMARY_NOTES[doc.document_id] && !doc.isLocalMock) {
          return false
        }
        if (!q) return true
        const summary = (
          DOCUMENT_SUMMARY_NOTES[doc.document_id] || doc.extracted_preview
        ).toLowerCase()
        return (
          doc.filename.toLowerCase().includes(q) ||
          doc.case_id.toLowerCase().includes(q) ||
          doc.doc_category.toLowerCase().includes(q) ||
          summary.includes(q)
        )
      })
      .map((doc) => ({
        ...doc,
        summary:
          DOCUMENT_SUMMARY_NOTES[doc.document_id] ||
          (doc.extracted_preview || '').split('\n')[0],
      }))
  }, [documents, selectedCaseId, search])

  return (
    <div className="space-y-5">
      {/* Sub-navigation + filters */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-800/90 bg-[#0f1623] p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="inline-flex self-start rounded-lg border border-slate-800 bg-[#090d16] p-1">
          <button
            type="button"
            onClick={() => setSubTab('claims')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              subTab === 'claims'
                ? 'bg-sky-500/15 text-sky-300 ring-1 ring-inset ring-sky-500/30'
                : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            <Quote className="h-3.5 w-3.5" />
            Extracted Claims
            <span className="ml-0.5 rounded bg-slate-800/90 px-1.5 py-0.2 font-mono text-[10px] text-slate-300 tabular-nums">
              {filteredClaims.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('summaries')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              subTab === 'summaries'
                ? 'bg-sky-500/15 text-sky-300 ring-1 ring-inset ring-sky-500/30'
                : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Document Summaries
            <span className="ml-0.5 rounded bg-slate-800/90 px-1.5 py-0.2 font-mono text-[10px] text-slate-300 tabular-nums">
              {summaryCards.length}
            </span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative min-w-[220px] flex-1 sm:flex-initial">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={
                subTab === 'claims'
                  ? 'Search claims, entities, files...'
                  : 'Search summaries, files...'
              }
              aria-label="Search claims or summaries"
              className="h-9 w-full rounded-lg border border-slate-800 bg-[#090d16] pr-8 pl-8 text-xs text-slate-100 placeholder-slate-500 focus:border-sky-500/60 focus:outline-none sm:w-64"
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

          {subTab === 'claims' && (
            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              aria-label="Filter claims by category"
              className="h-9 rounded-lg border border-slate-800 bg-[#090d16] px-3 text-xs font-medium text-slate-200 focus:border-sky-500/60 focus:outline-none"
            >
              {CLAIM_CATEGORIES.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {/* Claims View */}
      {subTab === 'claims' &&
        (filteredClaims.length === 0 ? (
          <div className="rounded-xl border border-slate-800/90 bg-[#0f1623] px-6 py-12 text-center">
            <p className="text-sm font-medium text-slate-200">
              No extracted sample claims match these filters
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Try changing the investigation selector, category, or search term.
            </p>
          </div>
        ) : (
          <div className="grid gap-3 lg:grid-cols-2">
            {filteredClaims.map((claim) => {
              const doc = docMap.get(claim.document_id)
              return (
                <article
                  key={claim.claim_id}
                  className="flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#0f1623] p-4 transition-colors hover:border-slate-700"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] text-slate-500">
                          {claim.claim_id}
                        </span>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-medium capitalize ${
                            CATEGORY_STYLES[claim.category] ||
                            'border-slate-700 bg-slate-800 text-slate-300'
                          }`}
                        >
                          {claim.category}
                        </span>
                      </div>
                      <ConfidenceMeter value={claim.confidence} />
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-100">
                      {claim.statement}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Tag className="h-3.5 w-3.5 text-cyan-400" />
                        <span>{claim.entity}</span>
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">
                        {claim.case_id} · {caseMap.get(claim.case_id) || 'Case'}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/70 pt-3">
                    <CitationChip
                      documentId={claim.document_id}
                      filename={doc?.filename}
                      page={claim.page}
                      onOpenDocument={onOpenDocument}
                    />
                    <span className="text-[10px] text-slate-500">
                      Sample Mock Claim
                    </span>
                  </div>
                </article>
              )
            })}
          </div>
        ))}

      {/* Document Summaries View */}
      {subTab === 'summaries' &&
        (summaryCards.length === 0 ? (
          <div className="rounded-xl border border-slate-800/90 bg-[#0f1623] px-6 py-12 text-center">
            <p className="text-sm font-medium text-slate-200">
              No document summaries match these filters
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Adjust your search term or select another investigation case.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {summaryCards.map((doc) => (
              <article
                key={doc.document_id}
                className="flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#0f1623] p-5 transition-colors hover:border-slate-700"
              >
                <div className="space-y-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <FileTypeIcon fileType={doc.file_type} size="sm" />
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-white">
                          {doc.filename}
                        </h3>
                        <p className="mt-0.5 truncate text-xs text-slate-500">
                          {doc.case_id} · {caseMap.get(doc.case_id) || 'Case'}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-amber-500/25 bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium text-amber-300">
                      Mock Summary
                    </span>
                  </div>

                  <p className="text-xs leading-relaxed text-slate-300">
                    {doc.summary}
                  </p>

                  {doc.key_findings && doc.key_findings.length > 0 && (
                    <div>
                      <p className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                        Key Findings
                      </p>
                      <ul className="mt-1.5 space-y-1">
                        {doc.key_findings.slice(0, 3).map((finding) => (
                          <li
                            key={finding}
                            className="flex items-start gap-2 text-xs text-slate-400"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                            <span>{finding}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {doc.entities && doc.entities.length > 0 && (
                    <div>
                      <p className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                        Important Entities
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {doc.entities.slice(0, 4).map((entity, idx) => (
                          <span
                            key={`${doc.document_id}-ent-${idx}`}
                            className="rounded-md border border-slate-800 bg-[#090d16] px-2 py-0.5 text-[11px] text-slate-300"
                          >
                            {entity.value}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-800/70 pt-3">
                  <CitationChip
                    documentId={doc.document_id}
                    filename={doc.document_id}
                    page={doc.pages ? 1 : null}
                    onOpenDocument={onOpenDocument}
                  />
                  <button
                    type="button"
                    onClick={() => onOpenDocument?.(doc.document_id)}
                    className="text-xs font-medium text-sky-400 transition-colors hover:text-sky-300"
                  >
                    Inspect document →
                  </button>
                </div>
              </article>
            ))}
          </div>
        ))}
    </div>
  )
}

export default ClaimsAndSummariesPanel
