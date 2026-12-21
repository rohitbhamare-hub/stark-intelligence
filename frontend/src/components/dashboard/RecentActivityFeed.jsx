import {
  AlertTriangle,
  FileCheck2,
  FolderSync,
  Upload,
} from 'lucide-react'

const EVENT_CONFIG = {
  document_uploaded: {
    icon: Upload,
    className: 'border-sky-500/25 bg-sky-500/10 text-sky-400',
  },
  extraction_completed: {
    icon: FileCheck2,
    className: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-400',
  },
  contradiction_detected: {
    icon: AlertTriangle,
    className: 'border-rose-500/25 bg-rose-500/10 text-rose-400',
  },
  investigation_updated: {
    icon: FolderSync,
    className: 'border-amber-500/25 bg-amber-500/10 text-amber-400',
  },
}

function RecentActivityFeed({ activities }) {
  return (
    <section className="rounded-xl border border-slate-800/90 bg-[#0f1623]">
      <div className="border-b border-slate-800/80 px-5 py-4">
        <h2 className="text-sm font-semibold text-white">Recent Activity</h2>
        <p className="mt-0.5 text-xs text-slate-400">
          Latest ingestion, extraction, and review events
        </p>
      </div>

      <ul className="divide-y divide-slate-800/60">
        {activities.map((event) => {
          const config =
            EVENT_CONFIG[event.type] || EVENT_CONFIG.investigation_updated
          const Icon = config.icon

          return (
            <li
              key={event.id}
              className="flex items-start gap-3 px-5 py-3.5 transition-colors hover:bg-slate-800/25"
            >
              <div
                className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${config.className}`}
              >
                <Icon className="h-3.5 w-3.5" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="truncate text-xs font-medium text-slate-100">
                    {event.title}
                  </p>
                  <span className="shrink-0 text-[10px] text-slate-500 tabular-nums">
                    {event.timestamp}
                  </span>
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                  {event.description}
                </p>
                {event.case_id && (
                  <span className="mt-1.5 inline-block rounded border border-slate-800 bg-slate-900/80 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                    {event.case_id}
                  </span>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default RecentActivityFeed
