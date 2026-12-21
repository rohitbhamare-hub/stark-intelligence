import { ArrowLeft, Upload } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'

function SectionPlaceholderPage({
  title,
  description,
  icon: Icon,
  badge = 'Planned Module',
  highlights = [],
  showUploadEntry = false,
}) {
  const fileInputRef = useRef(null)
  const [selectedFiles, setSelectedFiles] = useState([])

  function handleFileSelect(event) {
    const files = Array.from(event.target.files || [])
    if (files.length > 0) {
      setSelectedFiles(files.map((file) => ({ name: file.name, size: file.size })))
    }
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-800/80 pb-5">
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-sky-500/25 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-medium text-sky-300">
          {badge}
        </div>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-[#0f1623] text-cyan-400">
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-white">
              {title}
            </h2>
            <p className="mt-0.5 text-sm text-slate-400">{description}</p>
          </div>
        </div>
      </div>

      {showUploadEntry && (
        <section className="rounded-xl border border-dashed border-slate-700/90 bg-[#0f1623] p-8 text-center">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-400">
            <Upload className="h-5 w-5" />
          </div>
          <h3 className="text-sm font-semibold text-white">
            Document Upload Entry Point
          </h3>
          <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-slate-400">
            Preview placeholder for uploading PDF, DOCX, and scanned evidence
            files. Full ingestion and the document library will be implemented
            in the next prompt. No files leave your browser.
          </p>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".pdf,.docx,.png,.jpg,.jpeg"
            onChange={handleFileSelect}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400"
          >
            <Upload className="h-3.5 w-3.5" />
            Select Evidence Files
          </button>

          {selectedFiles.length > 0 && (
            <div className="mx-auto mt-5 max-w-md rounded-lg border border-slate-800 bg-[#090d16] p-3 text-left">
              <p className="text-[11px] font-medium text-slate-300">
                Selected locally ({selectedFiles.length}):
              </p>
              <ul className="mt-2 space-y-1 text-xs text-slate-400">
                {selectedFiles.map((file) => (
                  <li
                    key={`${file.name}-${file.size}`}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="truncate font-mono text-[11px] text-slate-200">
                      {file.name}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-slate-500 tabular-nums">
                      {Math.max(1, Math.round(file.size / 1024))} KB
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {highlights.length > 0 && (
        <section className="rounded-xl border border-slate-800/90 bg-[#0f1623] p-5">
          <h3 className="text-sm font-semibold text-white">
            Scheduled Scope for Later Prompts
          </h3>
          <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-lg border border-slate-800/70 bg-[#0c1220]/70 px-3.5 py-2.5 text-xs text-slate-300"
              >
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 transition-colors hover:text-sky-300"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Intelligence Overview
      </Link>
    </div>
  )
}

export default SectionPlaceholderPage
