import { AlertTriangle, FileText, Sparkles, User } from 'lucide-react'

function ChatMessage({ message, onOpenDocument }) {
  const isUser = message.role === 'user'
  const isError = message.role === 'error'

  if (isUser) {
    return (
      <div className="flex justify-end gap-3">
        <div className="max-w-2xl rounded-2xl rounded-tr-sm border border-sky-500/30 bg-sky-500/15 px-4 py-3 text-sm text-slate-100">
          <p className="leading-relaxed">{message.content}</p>
          <p className="mt-1.5 text-right font-mono text-[10px] text-sky-300/70 tabular-nums">
            {message.timestamp}
          </p>
        </div>
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-300">
          <User className="h-4 w-4" />
        </div>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="flex items-start gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-400">
          <AlertTriangle className="h-4 w-4" />
        </div>
        <div className="max-w-2xl rounded-2xl rounded-tl-sm border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs leading-relaxed text-rose-200">
          <p className="font-semibold text-rose-100">
            Backend Integration Pending
          </p>
          <p className="mt-1">{message.content}</p>
          <p className="mt-1.5 font-mono text-[10px] text-rose-300/70 tabular-nums">
            {message.timestamp}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-start gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
        <Sparkles className="h-4 w-4" />
      </div>

      <div className="min-w-0 max-w-3xl flex-1 space-y-3 rounded-2xl rounded-tl-sm border border-slate-800 bg-[#0c1220] px-4 py-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-white">
              Stark Intelligence Assistant
            </span>
            <span className="rounded-full border border-amber-500/25 bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium text-amber-300">
              Sample Mock Analysis
            </span>
          </div>
          <span className="font-mono text-[10px] text-slate-500 tabular-nums">
            {message.timestamp}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-slate-200">
          {message.summary}
        </p>

        {message.bullets && message.bullets.length > 0 && (
          <ul className="space-y-1.5">
            {message.bullets.map((bullet, idx) => (
              <li
                key={`${message.id}-b-${idx}`}
                className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        )}

        {message.citations && message.citations.length > 0 && (
          <div className="border-t border-slate-800/80 pt-3">
            <p className="mb-2 text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
              Source Citations ({message.citations.length})
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {message.citations.map((citation, idx) => (
                <button
                  key={`${message.id}-cit-${citation.document_id}-${idx}`}
                  type="button"
                  onClick={() => onOpenDocument?.(citation.document_id)}
                  className="group rounded-lg border border-slate-800 bg-[#090d16] p-2.5 text-left transition-colors hover:border-cyan-500/40 hover:bg-cyan-500/[0.04]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex min-w-0 items-center gap-1.5 font-mono text-[11px] font-medium text-sky-300 group-hover:text-cyan-200">
                      <FileText className="h-3 w-3 shrink-0 text-cyan-400" />
                      <span className="truncate">{citation.filename}</span>
                    </span>
                    <span className="shrink-0 rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-300 tabular-nums">
                      p.{citation.page}
                    </span>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-slate-400">
                    “{citation.excerpt}”
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ChatMessage
