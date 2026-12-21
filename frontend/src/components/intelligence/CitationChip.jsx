import { FileText } from 'lucide-react'

function CitationChip({ documentId, filename, page, onOpenDocument }) {
  return (
    <button
      type="button"
      onClick={() => onOpenDocument?.(documentId)}
      title={`Open ${filename || documentId} (Page ${page})`}
      className="inline-flex max-w-full items-center gap-1.5 rounded-md border border-slate-700/80 bg-[#090d16] px-2 py-1 text-[11px] font-medium text-sky-300 transition-colors hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-200"
    >
      <FileText className="h-3 w-3 shrink-0 text-cyan-400" />
      <span className="truncate font-mono">{filename || documentId}</span>
      {page && (
        <span className="shrink-0 rounded bg-slate-800 px-1 py-0.2 font-mono text-[10px] text-slate-300 tabular-nums">
          p.{page}
        </span>
      )}
    </button>
  )
}

export default CitationChip
