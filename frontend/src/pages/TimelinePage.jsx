import { ArrowDownUp, Clock, Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import TimelineEventCard from '../components/intelligence/TimelineEventCard'
import { EVENT_CATEGORIES } from '../data/mockIntelligenceData'

function TimelinePage({
  events,
  investigations,
  documents,
  onOpenDocument,
}) {
  const [search, setSearch] = useState('')
  const [caseFilter, setCaseFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [sortOrder, setSortOrder] = useState('oldest') // oldest | newest

  const docMap = useMemo(
    () => new Map(documents.map((doc) => [doc.document_id, doc.filename])),
    [documents],
  )
  const caseMap = useMemo(
    () => new Map(investigations.map((item) => [item.case_id, item.title])),
    [investigations],
  )

  const filteredEvents = useMemo(() => {
    const q = search.trim().toLowerCase()
    const matches = events.filter((event) => {
      if (caseFilter !== 'all' && event.case_id !== caseFilter) return false
      if (categoryFilter !== 'all' && event.category !== categoryFilter) {
        return false
      }
      if (!q) return true
      return (
        event.title.toLowerCase().includes(q) ||
        event.description.toLowerCase().includes(q) ||
        event.case_id.toLowerCase().includes(q) ||
        (docMap.get(event.document_id) || '').toLowerCase().includes(q)
      )
    })

    return matches.slice().sort((a, b) => {
      const cmp = a.datetime_iso.localeCompare(b.datetime_iso)
      return sortOrder === 'oldest' ? cmp : -cmp
    })
  }, [events, search, caseFilter, categoryFilter, sortOrder, docMap])

  const hasFilters =
    Boolean(search.trim()) ||
    caseFilter !== 'all' ||
    categoryFilter !== 'all'

  function clearFilters() {
    setSearch('')
    setCaseFilter('all')
    setCategoryFilter('all')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="flex flex-col gap-4 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
            <Clock className="h-3 w-3" />
            Sample Mock Chronology
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            Evidence Timeline
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-400">
            Reconstructed sequence of fictional incident events across active
            cases. Click any event or source citation to open the underlying
            document details.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setSortOrder((prev) => (prev === 'oldest' ? 'newest' : 'oldest'))
          }
          className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-700/90 bg-[#0f1623] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800/80 sm:self-auto"
        >
          <ArrowDownUp className="h-3.5 w-3.5 text-cyan-400" />
          {sortOrder === 'oldest' ? 'Oldest first' : 'Newest first'}
        </button>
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
            placeholder="Search event titles or descriptions..."
            aria-label="Search timeline events"
            className="h-9 w-full rounded-lg border border-slate-800 bg-[#090d16] pr-8 pl-9 text-xs text-slate-100 placeholder-slate-500 focus:border-sky-500/60 focus:outline-none"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-0.5 text-slate-500 hover:text-slate-200"
              aria-label="Clear timeline search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={caseFilter}
            onChange={(event) => setCaseFilter(event.target.value)}
            aria-label="Filter timeline by investigation"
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
            value={categoryFilter}
            onChange={(event) => setCategoryFilter(event.target.value)}
            aria-label="Filter timeline by category"
            className="h-9 rounded-lg border border-slate-800 bg-[#090d16] px-3 text-xs font-medium text-slate-200 focus:border-sky-500/60 focus:outline-none"
          >
            {EVENT_CATEGORIES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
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

          <span className="ml-1 text-xs text-slate-500 tabular-nums">
            {filteredEvents.length}{' '}
            {filteredEvents.length === 1 ? 'event' : 'events'}
          </span>
        </div>
      </section>

      {/* Vertical timeline */}
      {filteredEvents.length === 0 ? (
        <div className="rounded-xl border border-slate-800/90 bg-[#0f1623] px-6 py-14 text-center">
          <p className="text-sm font-medium text-slate-200">
            No timeline events match your filters
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Adjust the investigation, category, or search filter to display
            events.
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
        <section className="relative pl-1" aria-label="Chronological events">
          {/* Vertical connecting spine */}
          <div
            className="absolute top-4 bottom-4 left-[21px] w-px bg-slate-800"
            aria-hidden="true"
          />

          {filteredEvents.map((event) => (
            <TimelineEventCard
              key={event.id}
              event={event}
              investigationTitle={caseMap.get(event.case_id)}
              filename={docMap.get(event.document_id)}
              onOpenDocument={onOpenDocument}
            />
          ))}
        </section>
      )}
    </div>
  )
}

export default TimelinePage
