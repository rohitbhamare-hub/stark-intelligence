import { Eye } from 'lucide-react'
import { formatFileSize } from '../../utils/fileUtils'
import StatusBadge from '../dashboard/StatusBadge'
import FileTypeIcon from './FileTypeIcon'

function DocumentCard({ document, investigationTitle, onViewDetails }) {
  return (
    <article
      onClick={() => onViewDetails(document)}
      className="cursor-pointer rounded-xl border border-slate-800/90 bg-[#0f1623] p-4 transition-colors hover:border-slate-700"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <FileTypeIcon fileType={document.file_type} size="sm" />
          <div className="min-w-0">
            <h3 className="truncate text-sm font-medium text-slate-100">
              {document.filename}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              {document.doc_category} ·{' '}
              <span className="uppercase">{document.file_type}</span> ·{' '}
              {formatFileSize(document.size_bytes)}
            </p>
          </div>
        </div>
        <StatusBadge status={document.status} />
      </div>

      <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-slate-800/70 pt-3">
        <div className="min-w-0">
          <p className="truncate text-xs font-medium text-slate-300">
            {investigationTitle || 'Unlinked Investigation'}
          </p>
          <p className="mt-0.5 font-mono text-[11px] text-slate-500 tabular-nums">
            {document.case_id} · {document.uploaded_at}
          </p>
        </div>

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            onViewDetails(document)
          }}
          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-700/80 bg-slate-900/70 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-sky-500/40 hover:text-sky-300"
        >
          <Eye className="h-3.5 w-3.5" />
          View
        </button>
      </div>
    </article>
  )
}

export default DocumentCard
