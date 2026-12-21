import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  FileCode2,
  FolderKanban,
  HardDrive,
  Sparkles,
  Tag,
  X,
} from 'lucide-react'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { formatFileSize } from '../../utils/fileUtils'
import StatusBadge from '../dashboard/StatusBadge'
import FileTypeIcon from './FileTypeIcon'

function DocumentDetailModal({ document, investigationTitle, onClose }) {
  useEffect(() => {
    if (!document) return
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [document, onClose])

  if (!document) return null

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="document-detail-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-slate-800 bg-[#0c1220] shadow-2xl shadow-black/80">
        {/* Top bar */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-800/80 px-5 py-4 sm:px-6">
          <div className="flex min-w-0 items-start gap-3">
            <FileTypeIcon fileType={document.file_type} />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] text-slate-500">
                  {document.document_id}
                </span>
                <StatusBadge status={document.status} />
                {document.isLocalMock && (
                  <span className="rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-medium text-cyan-300">
                    Local Mock
                  </span>
                )}
              </div>
              <h2
                id="document-detail-title"
                className="mt-1 truncate text-base font-semibold text-white"
              >
                {document.filename}
              </h2>
              <p className="mt-0.5 text-xs text-slate-400">
                {document.doc_category}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-100"
            aria-label="Close document details"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="scrollbar-thin flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
          {/* Metadata grid */}
          <section className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-800/80 bg-[#0f1623] p-3.5">
              <p className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 uppercase">
                <FolderKanban className="h-3.5 w-3.5" />
                Associated Investigation
              </p>
              <Link
                to="/investigations"
                onClick={onClose}
                className="mt-1.5 block truncate text-xs font-medium text-sky-400 hover:text-sky-300"
              >
                {investigationTitle || 'Unlinked Investigation'}
              </Link>
              <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                {document.case_id}
              </p>
            </div>

            <div className="rounded-lg border border-slate-800/80 bg-[#0f1623] p-3.5">
              <p className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 uppercase">
                <Calendar className="h-3.5 w-3.5" />
                Upload Date
              </p>
              <p className="mt-1.5 font-mono text-xs font-medium text-slate-200 tabular-nums">
                {document.uploaded_at}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                Local timestamp
              </p>
            </div>

            <div className="rounded-lg border border-slate-800/80 bg-[#0f1623] p-3.5">
              <p className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 uppercase">
                <FileCode2 className="h-3.5 w-3.5" />
                File Type
              </p>
              <p className="mt-1.5 font-mono text-xs font-medium text-slate-200 uppercase">
                {document.file_type}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                {document.pages
                  ? `${document.pages} ${document.pages === 1 ? 'page' : 'pages'}`
                  : 'Page count pending'}
              </p>
            </div>

            <div className="rounded-lg border border-slate-800/80 bg-[#0f1623] p-3.5">
              <p className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 uppercase">
                <HardDrive className="h-3.5 w-3.5" />
                File Size
              </p>
              <p className="mt-1.5 font-mono text-xs font-medium text-slate-200 tabular-nums">
                {formatFileSize(document.size_bytes)}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                Stored in demo state
              </p>
            </div>
          </section>

          {/* Error state notice */}
          {document.status === 'failed' && document.error_message && (
            <div className="flex items-start gap-2.5 rounded-lg border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs text-rose-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <p className="leading-relaxed">{document.error_message}</p>
            </div>
          )}

          {/* Extracted text preview */}
          <section className="rounded-xl border border-slate-800/90 bg-[#0f1623]">
            <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-3">
              <h3 className="text-xs font-semibold text-white">
                Extracted Text Preview
              </h3>
              <span className="rounded border border-slate-700 bg-slate-800/80 px-2 py-0.5 text-[10px] font-medium text-slate-400">
                Sample Mock Content
              </span>
            </div>
            <pre className="whitespace-pre-wrap px-4 py-3.5 font-mono text-xs leading-relaxed text-slate-300">
              {document.extracted_preview}
            </pre>
          </section>

          {/* Entities */}
          <section className="rounded-xl border border-slate-800/90 bg-[#0f1623] p-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold text-white">
                <Tag className="h-3.5 w-3.5 text-cyan-400" />
                Extracted Entities
              </h3>
              <span className="text-[10px] text-slate-500">Mock metadata</span>
            </div>

            {document.entities && document.entities.length > 0 ? (
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {document.entities.map((entity, index) => (
                  <div
                    key={`${entity.type}-${entity.value}-${index}`}
                    className="rounded-lg border border-slate-800/80 bg-[#090d16] px-3 py-2"
                  >
                    <p className="text-[10px] font-medium tracking-wider text-slate-500 uppercase">
                      {entity.type}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-slate-200">
                      {entity.value}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-2.5 text-xs text-slate-500">
                No extracted entities available for this document yet.
              </p>
            )}
          </section>

          {/* Key information */}
          <section className="rounded-xl border border-slate-800/90 bg-[#0f1623] p-4">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold text-white">
              <Sparkles className="h-3.5 w-3.5 text-sky-400" />
              Key Information
            </h3>
            {document.key_findings && document.key_findings.length > 0 ? (
              <ul className="mt-3 space-y-2">
                {document.key_findings.map((finding) => (
                  <li
                    key={finding}
                    className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <span>{finding}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-xs text-slate-500">
                No summary points recorded yet.
              </p>
            )}
          </section>
        </div>

        {/* Footer */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-800/80 bg-[#090d16]/70 px-5 py-3.5 sm:px-6">
          <p className="text-[11px] text-slate-500">
            Fictional sample data for UI preview only.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-xs font-medium text-slate-100 transition-colors hover:bg-slate-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Library
          </button>
        </div>
      </div>
    </div>
  )
}

export default DocumentDetailModal
