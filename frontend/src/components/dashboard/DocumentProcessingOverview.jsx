import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const ROWS = [
  {
    key: 'analyzed',
    label: 'Analyzed',
    description: 'Indexed with citations',
    dotClass: 'bg-emerald-400',
    barClass: 'bg-emerald-400',
  },
  {
    key: 'uploaded',
    label: 'Uploaded',
    description: 'Queued in evidence store',
    dotClass: 'bg-sky-400',
    barClass: 'bg-sky-400',
  },
  {
    key: 'processing',
    label: 'Processing',
    description: 'OCR & claim extraction',
    dotClass: 'bg-amber-400',
    barClass: 'bg-amber-400',
  },
  {
    key: 'failed',
    label: 'Failed',
    description: 'Requires manual re-upload',
    dotClass: 'bg-rose-400',
    barClass: 'bg-rose-400',
  },
]

function DocumentProcessingOverview({ counts }) {
  const total =
    counts.uploaded + counts.processing + counts.analyzed + counts.failed || 1

  return (
    <section className="rounded-xl border border-slate-800/90 bg-[#0f1623] p-5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold text-white">
            Document Processing
          </h2>
          <p className="mt-0.5 text-xs text-slate-400">
            Pipeline status across {total} files
          </p>
        </div>
        <Link
          to="/documents"
          className="inline-flex items-center gap-0.5 text-xs font-medium text-sky-400 hover:text-sky-300"
        >
          Manage
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Segmented bar */}
      <div
        className="mt-4 flex h-2 w-full gap-0.5 overflow-hidden rounded-full bg-slate-800/80"
        role="img"
        aria-label="Document processing breakdown"
      >
        {ROWS.map((row) => {
          const pct = (counts[row.key] / total) * 100
          if (pct <= 0) return null
          return (
            <div
              key={row.key}
              className={`h-full transition-all ${row.barClass}`}
              style={{ width: `${pct}%` }}
              title={`${row.label}: ${counts[row.key]}`}
            />
          )
        })}
      </div>

      {/* Status breakdown list */}
      <ul className="mt-4 space-y-2.5">
        {ROWS.map((row) => {
          const count = counts[row.key]
          const pct = Math.round((count / total) * 100)

          return (
            <li
              key={row.key}
              className="flex items-center justify-between gap-3 rounded-lg border border-slate-800/60 bg-[#0c1220]/70 px-3 py-2"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className={`h-2 w-2 shrink-0 rounded-full ${row.dotClass}`} />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-200">
                    {row.label}
                  </p>
                  <p className="truncate text-[11px] text-slate-500">
                    {row.description}
                  </p>
                </div>
              </div>

              <div className="shrink-0 text-right tabular-nums">
                <p className="font-mono text-xs font-semibold text-white">
                  {count}
                </p>
                <p className="font-mono text-[10px] text-slate-500">{pct}%</p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default DocumentProcessingOverview
