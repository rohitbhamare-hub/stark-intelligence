import { UploadCloud } from 'lucide-react'
import { useRef, useState } from 'react'
import { formatFileSize } from '../../utils/fileUtils'
import { MAX_FILE_SIZE_BYTES } from '../../data/mockDocumentsData'

function UploadDropzone({ onFilesSelected, disabled = false }) {
  const inputRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)

  function handleDragEnter(event) {
    event.preventDefault()
    event.stopPropagation()
    if (!disabled) setIsDragging(true)
  }

  function handleDragOver(event) {
    event.preventDefault()
    event.stopPropagation()
    if (!disabled) setIsDragging(true)
  }

  function handleDragLeave(event) {
    event.preventDefault()
    event.stopPropagation()
    setIsDragging(false)
  }

  function handleDrop(event) {
    event.preventDefault()
    event.stopPropagation()
    setIsDragging(false)
    if (disabled) return
    const dropped = Array.from(event.dataTransfer?.files || [])
    if (dropped.length > 0) {
      onFilesSelected(dropped)
    }
  }

  function handleInputChange(event) {
    const picked = Array.from(event.target.files || [])
    if (picked.length > 0) {
      onFilesSelected(picked)
    }
    event.target.value = ''
  }

  function handleKeyDown(event) {
    if (disabled) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      inputRef.current?.click()
    }
  }

  return (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label="Drop evidence files or press Enter to browse"
      onClick={() => !disabled && inputRef.current?.click()}
      onKeyDown={handleKeyDown}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={[
        'group rounded-xl border border-dashed p-6 text-center transition-colors focus:ring-2 focus:ring-cyan-500/40 focus:outline-none',
        disabled
          ? 'cursor-not-allowed border-slate-800 bg-slate-900/40 opacity-60'
          : isDragging
            ? 'cursor-copy border-cyan-400 bg-cyan-500/10'
            : 'cursor-pointer border-slate-700/90 bg-[#090d16] hover:border-cyan-500/50 hover:bg-slate-900/60',
      ].join(' ')}
    >
      <input
        ref={inputRef}
        type="file"
        multiple
        disabled={disabled}
        accept=".pdf,.docx,.png,.jpg,.jpeg"
        onChange={handleInputChange}
        className="hidden"
      />

      <div
        className={`mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl border transition-colors ${
          isDragging
            ? 'border-cyan-400/50 bg-cyan-500/20 text-cyan-300'
            : 'border-slate-700/80 bg-[#0f1623] text-cyan-400 group-hover:border-cyan-500/40'
        }`}
      >
        <UploadCloud className="h-5 w-5" />
      </div>

      <p className="text-sm font-medium text-slate-100">
        {isDragging
          ? 'Drop files to queue locally'
          : 'Drag and drop evidence files here'}
      </p>
      <p className="mt-1 text-xs text-slate-400">
        or <span className="font-medium text-sky-400">browse from your computer</span>
      </p>

      <div className="mt-3 inline-flex flex-wrap items-center justify-center gap-1.5 text-[11px] text-slate-500">
        <span className="rounded border border-slate-800 bg-[#0f1623] px-1.5 py-0.5 font-mono">
          PDF
        </span>
        <span className="rounded border border-slate-800 bg-[#0f1623] px-1.5 py-0.5 font-mono">
          DOCX
        </span>
        <span className="rounded border border-slate-800 bg-[#0f1623] px-1.5 py-0.5 font-mono">
          PNG
        </span>
        <span className="rounded border border-slate-800 bg-[#0f1623] px-1.5 py-0.5 font-mono">
          JPG
        </span>
        <span className="ml-1">· Max {formatFileSize(MAX_FILE_SIZE_BYTES)} per file</span>
      </div>
    </div>
  )
}

export default UploadDropzone
