import {
  AlertCircle,
  CheckCircle2,
  Info,
  Loader2,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { appConfig } from '../../config/appConfig'
import { DOCUMENT_CATEGORIES } from '../../data/mockDocumentsData'
import { uploadDocuments } from '../../services/documentsService'
import {
  formatFileSize,
  getNormalizedFileType,
  validateUploadFile,
} from '../../utils/fileUtils'
import FileTypeIcon from './FileTypeIcon'
import UploadDropzone from './UploadDropzone'

function DocumentUploadModal({
  open,
  onClose,
  investigations,
  defaultCaseId,
  onUploadComplete,
}) {
  const [selectedCaseId, setSelectedCaseId] = useState('')
  const [docCategory, setDocCategory] = useState(DOCUMENT_CATEGORIES[0])
  const [queuedFiles, setQueuedFiles] = useState([])
  const [validationErrors, setValidationErrors] = useState([])
  const [uploadState, setUploadState] = useState('idle') // idle | uploading | success
  const [progress, setProgress] = useState(0)
  const intervalRef = useRef(null)
  const closeTimeoutRef = useRef(null)

  const effectiveCaseId =
    selectedCaseId || defaultCaseId || investigations[0]?.case_id || ''

  useEffect(() => {
    if (!open) return
    function handleKeyDown(event) {
      if (event.key === 'Escape' && uploadState !== 'uploading') {
        handleClose()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  })

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current)
    }
  }, [])

  if (!open) return null

  function handleClose() {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
    setSelectedCaseId('')
    setQueuedFiles([])
    setValidationErrors([])
    setUploadState('idle')
    setProgress(0)
    onClose()
  }

  function handleFilesSelected(incomingFiles) {
    const errors = []
    const additions = []

    incomingFiles.forEach((file) => {
      const error = validateUploadFile(file)
      if (error) {
        errors.push(error)
        return
      }

      const duplicate = queuedFiles.some(
        (existing) =>
          existing.file.name === file.name && existing.file.size === file.size,
      )
      if (duplicate) {
        errors.push(`"${file.name}" is already in the selection queue.`)
        return
      }

      additions.push({
        id: `${file.name}-${file.size}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        file,
        fileType: getNormalizedFileType(file.name),
      })
    })

    setValidationErrors(errors)
    if (additions.length > 0) {
      setQueuedFiles((prev) => [...prev, ...additions])
      setUploadState('idle')
    }
  }

  function handleRemoveFile(id) {
    setQueuedFiles((prev) => prev.filter((item) => item.id !== id))
  }

  async function handleSubmit() {
    if (queuedFiles.length === 0 || !effectiveCaseId || uploadState === 'uploading') {
      return
    }

    if (appConfig.isBackendMode) {
      try {
        await uploadDocuments({
          files: queuedFiles.map((item) => item.file),
          metadata: { caseId: effectiveCaseId, category: docCategory },
        })
      } catch (error) {
        setValidationErrors([
          error.message || 'Backend document upload integration is not configured yet.',
        ])
      }
      return
    }

    let currentProgress = 15
    setValidationErrors([])
    setUploadState('uploading')
    setProgress(currentProgress)

    intervalRef.current = setInterval(() => {
      currentProgress = Math.min(100, currentProgress + 22)
      setProgress(currentProgress)

      if (currentProgress >= 100) {
        clearInterval(intervalRef.current)
        intervalRef.current = null

        onUploadComplete({
          caseId: effectiveCaseId,
          category: docCategory,
          files: queuedFiles.map((item) => ({
            name: item.file.name,
            size: item.file.size,
            fileType: item.fileType,
          })),
        })

        setUploadState('success')
        closeTimeoutRef.current = setTimeout(() => {
          handleClose()
        }, 950)
      }
    }, 180)
  }

  const isUploading = uploadState === 'uploading'
  const isSuccess = uploadState === 'success'

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-documents-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs"
        onClick={() => !isUploading && handleClose()}
        aria-hidden="true"
      />

      <div className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-700/80 bg-[#0f1623] shadow-2xl shadow-black/70">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-slate-800/80 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-500/25 bg-cyan-500/10 text-cyan-400">
              <Upload className="h-4 w-4" />
            </div>
            <div>
              <h2
                id="upload-documents-title"
                className="text-sm font-semibold text-white"
              >
                Upload Evidence Documents
              </h2>
              <p className="text-[11px] text-slate-400">
                Add files to the local mock Document Library
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={isUploading}
            onClick={handleClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-100 disabled:opacity-40"
            aria-label="Close upload dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="scrollbar-thin flex-1 space-y-4 overflow-y-auto p-5">
          {/* Local mock disclaimer */}
          <div className="flex items-start gap-2.5 rounded-lg border border-sky-500/25 bg-sky-500/10 px-3.5 py-2.5 text-xs text-sky-200">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
            <p className="leading-relaxed">
              <strong>Frontend-only mock upload:</strong> Selected files stay in
              your browser session and are not sent to AWS or processed by an AI
              engine. Status progression is simulated locally.
            </p>
          </div>

          {/* Target case & category */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="upload-case"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Associated Investigation
              </label>
              <select
                id="upload-case"
                value={effectiveCaseId}
                disabled={isUploading || isSuccess}
                onChange={(event) => setSelectedCaseId(event.target.value)}
                className="w-full rounded-lg border border-slate-700/90 bg-[#090d16] px-3 py-2 text-sm text-slate-100 focus:border-sky-500 focus:ring-1 focus:ring-sky-500/40 focus:outline-none disabled:opacity-60"
              >
                {investigations.map((item) => (
                  <option key={item.case_id} value={item.case_id}>
                    {item.case_id} — {item.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="upload-category"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Document Type
              </label>
              <select
                id="upload-category"
                value={docCategory}
                disabled={isUploading || isSuccess}
                onChange={(event) => setDocCategory(event.target.value)}
                className="w-full rounded-lg border border-slate-700/90 bg-[#090d16] px-3 py-2 text-sm text-slate-100 focus:border-sky-500 focus:ring-1 focus:ring-sky-500/40 focus:outline-none disabled:opacity-60"
              >
                {DOCUMENT_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Dropzone */}
          <UploadDropzone
            onFilesSelected={handleFilesSelected}
            disabled={isUploading || isSuccess}
          />

          {/* Validation errors */}
          {validationErrors.length > 0 && (
            <div
              role="alert"
              className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3"
            >
              <div className="flex items-center gap-2 text-xs font-medium text-rose-300">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>Some files could not be added</span>
              </div>
              <ul className="mt-1.5 space-y-1 pl-6 text-xs text-rose-200/90">
                {validationErrors.map((err) => (
                  <li key={err} className="list-disc">
                    {err}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Selected files list */}
          {queuedFiles.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-slate-300">
                  Selected files ({queuedFiles.length})
                </p>
                {!isUploading && !isSuccess && (
                  <button
                    type="button"
                    onClick={() => setQueuedFiles([])}
                    className="text-[11px] font-medium text-slate-400 hover:text-rose-300"
                  >
                    Clear all
                  </button>
                )}
              </div>

              <ul className="divide-y divide-slate-800/70 overflow-hidden rounded-lg border border-slate-800 bg-[#090d16]">
                {queuedFiles.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <FileTypeIcon fileType={item.fileType} size="sm" />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-slate-100">
                          {item.file.name}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-slate-500 tabular-nums">
                          {item.fileType.toUpperCase()} ·{' '}
                          {formatFileSize(item.file.size)}
                        </p>
                      </div>
                    </div>

                    {!isUploading && !isSuccess && (
                      <button
                        type="button"
                        onClick={() => handleRemoveFile(item.id)}
                        className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-slate-800 hover:text-rose-400"
                        aria-label={`Remove ${item.file.name}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Simulated progress */}
          {(isUploading || isSuccess) && (
            <div className="rounded-lg border border-slate-800 bg-[#090d16] p-3.5">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-2 font-medium text-slate-200">
                  {isSuccess ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      Added to local Document Library
                    </>
                  ) : (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-cyan-400" />
                      Simulating local upload queue...
                    </>
                  )}
                </span>
                <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                  {progress}%
                </span>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all duration-150 ${
                    isSuccess ? 'bg-emerald-400' : 'bg-cyan-400'
                  }`}
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex shrink-0 items-center justify-end gap-2.5 border-t border-slate-800/80 bg-[#0c1220]/70 px-5 py-3.5">
          <button
            type="button"
            disabled={isUploading}
            onClick={handleClose}
            className="rounded-lg border border-slate-700 bg-slate-800/70 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 disabled:opacity-40"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={queuedFiles.length === 0 || isUploading || isSuccess}
            onClick={handleSubmit}
            className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Upload className="h-3.5 w-3.5" />
            {isUploading
              ? 'Queueing...'
              : queuedFiles.length > 0
                ? `Add ${queuedFiles.length} ${queuedFiles.length === 1 ? 'Document' : 'Documents'}`
                : 'Add to Library'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default DocumentUploadModal
