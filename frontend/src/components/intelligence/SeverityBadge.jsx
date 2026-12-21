const SEVERITY_MAP = {
  critical: {
    label: 'Critical',
    className: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
    dot: 'bg-rose-400',
  },
  high: {
    label: 'High',
    className: 'border-orange-500/30 bg-orange-500/10 text-orange-300',
    dot: 'bg-orange-400',
  },
  medium: {
    label: 'Medium',
    className: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
    dot: 'bg-amber-400',
  },
  low: {
    label: 'Low',
    className: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
    dot: 'bg-sky-400',
  },
}

const REVIEW_MAP = {
  reviewed: {
    label: 'Reviewed',
    className: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    dot: 'bg-emerald-400',
  },
  unreviewed: {
    label: 'Unreviewed',
    className: 'border-slate-600/60 bg-slate-800/80 text-slate-300',
    dot: 'bg-slate-400',
  },
}

export function SeverityBadge({ severity }) {
  const style = SEVERITY_MAP[severity] || SEVERITY_MAP.medium

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap ${style.className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
      {style.label}
    </span>
  )
}

export function ReviewStatusBadge({ status }) {
  const style = REVIEW_MAP[status] || REVIEW_MAP.unreviewed

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap ${style.className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
      {style.label}
    </span>
  )
}
