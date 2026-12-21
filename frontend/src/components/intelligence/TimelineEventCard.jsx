import {
  Activity,
  AlertTriangle,
  BellRing,
  ClipboardCheck,
  CloudRain,
  ShieldCheck,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import CitationChip from './CitationChip'
import ConfidenceMeter from './ConfidenceMeter'

const CATEGORY_CONFIG = {
  telemetry: {
    label: 'Telemetry',
    icon: Activity,
    badgeClass: 'border-cyan-500/25 bg-cyan-500/10 text-cyan-300',
  },
  alert: {
    label: 'Alert / Alarm',
    icon: BellRing,
    badgeClass: 'border-amber-500/25 bg-amber-500/10 text-amber-300',
  },
  failure: {
    label: 'Failure',
    icon: AlertTriangle,
    badgeClass: 'border-rose-500/25 bg-rose-500/10 text-rose-300',
  },
  response: {
    label: 'Response',
    icon: ShieldCheck,
    badgeClass: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300',
  },
  inspection: {
    label: 'Inspection',
    icon: ClipboardCheck,
    badgeClass: 'border-sky-500/25 bg-sky-500/10 text-sky-300',
  },
  weather: {
    label: 'Weather',
    icon: CloudRain,
    badgeClass: 'border-slate-600/60 bg-slate-800/80 text-slate-300',
  },
}

function TimelineEventCard({
  event,
  investigationTitle,
  filename,
  onOpenDocument,
}) {
  const category = CATEGORY_CONFIG[event.category] || CATEGORY_CONFIG.telemetry
  const Icon = category.icon

  const isCritical = event.importance === 'critical'
  const isKey = event.importance === 'key'

  const nodeRing = isCritical
    ? 'border-rose-500/60 bg-rose-500/15 text-rose-300'
    : isKey
      ? 'border-cyan-400/60 bg-cyan-500/15 text-cyan-300'
      : 'border-slate-700 bg-[#0f1623] text-slate-400'

  const cardBorder = isCritical
    ? 'border-rose-500/30 hover:border-rose-500/45'
    : isKey
      ? 'border-cyan-500/25 hover:border-cyan-500/40'
      : 'border-slate-800/90 hover:border-slate-700'

  return (
    <div className="relative flex gap-4 pb-6 last:pb-0 sm:gap-5">
      {/* Node marker sitting on vertical line */}
      <div
        className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${nodeRing}`}
      >
        <Icon className="h-4 w-4" />
      </div>

      {/* Event card */}
      <article
        onClick={() => onOpenDocument?.(event.document_id)}
        className={`min-w-0 flex-1 cursor-pointer rounded-xl border bg-[#0f1623] p-4 transition-colors ${cardBorder}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-medium text-white tabular-nums">
              {event.display_date}
            </span>
            <span className="font-mono text-[11px] text-slate-400 tabular-nums">
              {event.display_time}
            </span>
            <span
              className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${category.badgeClass}`}
            >
              {category.label}
            </span>
            {isCritical && (
              <span className="rounded-full border border-rose-500/30 bg-rose-500/10 px-2 py-0.5 text-[10px] font-semibold text-rose-300">
                Critical Event
              </span>
            )}
            {isKey && (
              <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-semibold text-cyan-300">
                Key Milestone
              </span>
            )}
          </div>

          <ConfidenceMeter value={event.confidence} />
        </div>

        <h3 className="mt-2.5 text-sm font-semibold text-white">
          {event.title}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-300">
          {event.description}
        </p>

        <div
          className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/70 pt-3"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-wrap items-center gap-2">
            <CitationChip
              documentId={event.document_id}
              filename={filename}
              page={event.page}
              onOpenDocument={onOpenDocument}
            />
            {event.conflict_id && (
              <Link
                to="/contradictions"
                className="inline-flex items-center gap-1 rounded-md border border-rose-500/25 bg-rose-500/10 px-2 py-1 text-[11px] font-medium text-rose-300 hover:bg-rose-500/20"
              >
                <AlertTriangle className="h-3 w-3" />
                {event.conflict_id}
              </Link>
            )}
          </div>

          <span className="text-[11px] text-slate-500">
            <span className="font-mono">{event.case_id}</span>
            {investigationTitle ? ` · ${investigationTitle}` : ''}
          </span>
        </div>
      </article>
    </div>
  )
}

export default TimelineEventCard
