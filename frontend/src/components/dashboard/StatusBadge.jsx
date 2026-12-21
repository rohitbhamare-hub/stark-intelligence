const STATUS_STYLES = {
  active: {
    label: 'Active',
    className: 'border-sky-500/25 bg-sky-500/10 text-sky-300',
    dot: 'bg-sky-400',
  },
  open: {
    label: 'Open',
    className: 'border-slate-600/50 bg-slate-800/80 text-slate-300',
    dot: 'bg-slate-400',
  },
  in_review: {
    label: 'In Review',
    className: 'border-amber-500/25 bg-amber-500/10 text-amber-300',
    dot: 'bg-amber-400',
  },
  critical: {
    label: 'Critical',
    className: 'border-rose-500/25 bg-rose-500/10 text-rose-300',
    dot: 'bg-rose-400',
  },
  resolved: {
    label: 'Resolved',
    className: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300',
    dot: 'bg-emerald-400',
  },
  uploaded: {
    label: 'Uploaded',
    className: 'border-sky-500/25 bg-sky-500/10 text-sky-300',
    dot: 'bg-sky-400',
  },
  processing: {
    label: 'Processing',
    className: 'border-amber-500/25 bg-amber-500/10 text-amber-300',
    dot: 'bg-amber-400',
  },
  analyzed: {
    label: 'Analyzed',
    className: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300',
    dot: 'bg-emerald-400',
  },
  failed: {
    label: 'Failed',
    className: 'border-rose-500/25 bg-rose-500/10 text-rose-300',
    dot: 'bg-rose-400',
  },
}

function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.open

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap ${style.className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
      {style.label}
    </span>
  )
}

export default StatusBadge
