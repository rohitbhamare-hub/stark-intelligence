import { ArrowUpRight, FileText, MapPin, SearchX } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'

const FILTER_OPTIONS = [
  { key: 'all', label: 'All' },
  { key: 'critical', label: 'Critical' },
  { key: 'active', label: 'Active' },
  { key: 'in_review', label: 'In Review' },
  { key: 'open', label: 'Open' },
  { key: 'resolved', label: 'Resolved' },
]

function getProgressBarColor(status) {
  if (status === 'critical') return 'bg-rose-400'
  if (status === 'in_review') return 'bg-amber-400'
  if (status === 'resolved') return 'bg-emerald-400'
  return 'bg-cyan-400'
}

function RecentInvestigationsTable({
  investigations,
  searchQuery,
  onClearSearch,
  title = 'Recent Investigations',
  subtitle = 'Active disaster dockets and evidence extraction progress',
  showViewAll = true,
  onSelectInvestigation,
}) {
  const [statusFilter, setStatusFilter] = useState('all')

  const displayed =
    statusFilter === 'all'
      ? investigations
      : investigations.filter((item) => item.status === statusFilter)

  return (
    <section className="overflow-hidden rounded-xl border border-slate-800/90 bg-[#0f1623]">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-slate-800/80 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-white">{title}</h2>
          <p className="mt-0.5 text-xs text-slate-400">{subtitle}</p>
        </div>

        {showViewAll && (
          <Link
            to="/investigations"
            className="inline-flex items-center gap-1 self-start text-xs font-medium text-sky-400 transition-colors hover:text-sky-300 sm:self-auto"
          >
            View all cases
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>

      {/* Filter bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/60 bg-[#0c1220]/60 px-5 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {FILTER_OPTIONS.map((option) => {
            const active = statusFilter === option.key
            return (
              <button
                key={option.key}
                type="button"
                onClick={() => setStatusFilter(option.key)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  active
                    ? 'bg-sky-500/15 text-sky-300 ring-1 ring-inset ring-sky-500/30'
                    : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-200'
                }`}
              >
                {option.label}
              </button>
            )
          })}
        </div>

        <span className="text-[11px] text-slate-500 tabular-nums">
          {displayed.length} {displayed.length === 1 ? 'case' : 'cases'}
          {searchQuery ? ` matching "${searchQuery}"` : ''}
        </span>
      </div>

      {/* Table / Empty state */}
      {displayed.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-slate-800 bg-slate-900 text-slate-500">
            <SearchX className="h-5 w-5" />
          </div>
          <p className="text-sm font-medium text-slate-200">
            No investigations match the current filter
          </p>
          <p className="mt-1 max-w-sm text-xs text-slate-400">
            Try clearing your search query or switching to a different case
            status filter.
          </p>
          <div className="mt-4 flex items-center gap-2">
            {statusFilter !== 'all' && (
              <button
                type="button"
                onClick={() => setStatusFilter('all')}
                className="rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700"
              >
                Reset status
              </button>
            )}
            {searchQuery && onClearSearch && (
              <button
                type="button"
                onClick={onClearSearch}
                className="rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-300 hover:bg-sky-500/20"
              >
                Clear search
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-800/70 text-[11px] font-medium tracking-wider text-slate-500 uppercase">
                <th className="px-5 py-3">Investigation</th>
                <th className="px-4 py-3">Case ID</th>
                <th className="px-4 py-3">Documents</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Progress</th>
                <th className="px-5 py-3 text-right">Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {displayed.map((item) => (
                <tr
                  key={item.case_id}
                  onClick={() => onSelectInvestigation?.(item)}
                  className={`group transition-colors hover:bg-slate-800/35 ${
                    onSelectInvestigation ? 'cursor-pointer' : ''
                  }`}
                >
                  <td className="px-5 py-3.5">
                    <p className="text-sm font-medium text-slate-100 group-hover:text-white">
                      {item.title}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                      <MapPin className="h-3 w-3 shrink-0" />
                      <span>{item.location || 'Location pending'}</span>
                    </p>
                  </td>

                  <td className="px-4 py-3.5 font-mono text-xs text-slate-400 tabular-nums">
                    {item.case_id}
                  </td>

                  <td className="px-4 py-3.5">
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-300 tabular-nums">
                      <FileText className="h-3.5 w-3.5 text-slate-500" />
                      {item.document_count}
                    </span>
                  </td>

                  <td className="px-4 py-3.5">
                    <StatusBadge status={item.status} />
                  </td>

                  <td className="px-4 py-3.5">
                    <div className="flex w-28 items-center gap-2">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800">
                        <div
                          className={`h-full rounded-full transition-all ${getProgressBarColor(
                            item.status,
                          )}`}
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                      <span className="w-8 text-right font-mono text-[11px] text-slate-400 tabular-nums">
                        {item.progress}%
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-3.5 text-right text-xs text-slate-400 tabular-nums">
                    {item.updated_at}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default RecentInvestigationsTable
