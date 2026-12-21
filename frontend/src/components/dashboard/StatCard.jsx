const TONE_MAP = {
  cyan: 'border-cyan-500/20 bg-cyan-500/10 text-cyan-400',
  blue: 'border-sky-500/20 bg-sky-500/10 text-sky-400',
  emerald: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400',
  amber: 'border-amber-500/20 bg-amber-500/10 text-amber-400',
  rose: 'border-rose-500/20 bg-rose-500/10 text-rose-400',
}

function StatCard({ label, value, subtext, icon: Icon, tone = 'cyan' }) {
  return (
    <div className="rounded-xl border border-slate-800/90 bg-[#0f1623] p-5 transition-colors hover:border-slate-700/90">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-medium tracking-wide text-slate-400 uppercase">
          {label}
        </p>
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
            TONE_MAP[tone] || TONE_MAP.cyan
          }`}
        >
          <Icon className="h-4.5 w-4.5" />
        </div>
      </div>

      <p className="mt-3 text-3xl font-semibold tracking-tight text-white tabular-nums">
        {value}
      </p>

      {subtext && (
        <p className="mt-1.5 text-xs text-slate-400">{subtext}</p>
      )}
    </div>
  )
}

export default StatCard
