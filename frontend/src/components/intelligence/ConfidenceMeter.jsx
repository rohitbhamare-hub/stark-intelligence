function ConfidenceMeter({ value }) {
  const clamped = Math.max(0, Math.min(100, Math.round(value || 0)))
  const barColor =
    clamped >= 90
      ? 'bg-emerald-400'
      : clamped >= 80
        ? 'bg-cyan-400'
        : 'bg-amber-400'

  return (
    <div className="inline-flex items-center gap-2" title={`Mock confidence: ${clamped}%`}>
      <div className="h-1.5 w-14 overflow-hidden rounded-full bg-slate-800">
        <div
          className={`h-full rounded-full ${barColor}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
      <span className="font-mono text-[11px] text-slate-400 tabular-nums">
        {clamped}%
      </span>
    </div>
  )
}

export default ConfidenceMeter
