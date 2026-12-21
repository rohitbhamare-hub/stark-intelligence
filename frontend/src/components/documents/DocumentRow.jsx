import { Eye } from 'lucide-react'
import { formatFileSize } from '../../utils/fileUtils'
import StatusBadge from '../dashboard/StatusBadge'
import FileTypeIcon from './FileTypeIcon'

function DocumentRow({ document, investigationTitle, onViewDetails }) {
  return (
    <tr
      onClick={() => onViewDetails(document)}
      className="group cursor-pointer transition-colors hover:bg-slate-800/35"
    >
      <td className="px-5 py-3.5">
        <div className="flex min-w-0 items-center gap-3">
          <FileTypeIcon fileType={document.file_type} size="sm" />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-slate-100 group-hover:text-white">
              {document.filename}
            </p>
            <p className="mt-0.5 truncate text-xs text-slate-500">
              {document.doc_category}
              {document.pages ? ` · ${document.pages} ${document.pages === 1 ? 'page' : 'pages'}` : ''}
            </p>
          </div>
        </div>
      </td>

      <td className="px-4 py-3.5">
        <p className="max-w-[210px] truncate text-xs font-medium text-slate-200">
          {investigationTitle || 'Unlinked Investigation'}
        </p>
        <p className="mt-0.5 font-mono text-[11px] text-slate-500 tabular-nums">
          {document.case_id}
        </p>
      </td>

      <td className="px-4 py-3.5">
        <span className="rounded-md border border-slate-700/80 bg-slate-800/70 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-300 uppercase">
          {document.file_type}
        </span>
      </td>

      <td className="px-4 py-3.5 font-mono text-xs text-slate-400 tabular-nums">
        {formatFileSize(document.size_bytes)}
      </td>

      <td className="px-4 py-3.5 font-mono text-xs text-slate-400 tabular-nums whitespace-nowrap">
        {document.uploaded_at}
      </td>

      <td className="px-4 py-3.5">
        <StatusBadge status={document.status} />
      </td>

      <td className="px-5 py-3.5 text-right">
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            onViewDetails(document)
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-500/40 hover:bg-sky-500/10 hover:text-sky-300"
        >
          <Eye className="h-3.5 w-3.5" />
          Details
        </button>
      </td>
    </tr>
  )
}

export default DocumentRow
