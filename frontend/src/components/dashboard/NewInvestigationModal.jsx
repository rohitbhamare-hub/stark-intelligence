import { FolderPlus, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { INCIDENT_TYPES } from '../../data/mockDashboardData'

const INITIAL_FORM = {
  title: '',
  incident_type: 'infrastructure_failure',
  location: '',
  description: '',
  status: 'open',
}

function NewInvestigationModal({ open, onClose, onCreate }) {
  const [form, setForm] = useState(INITIAL_FORM)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!open) return
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  if (!open) return null

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (error && name === 'title') {
      setError('')
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    const trimmedTitle = form.title.trim()
    if (!trimmedTitle) {
      setError('Please enter an investigation title.')
      return
    }

    onCreate({
      title: trimmedTitle,
      incident_type: form.incident_type,
      location: form.location.trim() || 'Location pending',
      description:
        form.description.trim() ||
        'Initial docket created locally; awaiting evidence upload.',
      status: form.status,
    })

    setForm(INITIAL_FORM)
    setError('')
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-investigation-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-xl border border-slate-700/80 bg-[#0f1623] shadow-2xl shadow-black/60">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800/80 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-500/25 bg-sky-500/10 text-sky-400">
              <FolderPlus className="h-4 w-4" />
            </div>
            <div>
              <h2
                id="new-investigation-title"
                className="text-sm font-semibold text-white"
              >
                New Investigation
              </h2>
              <p className="text-[11px] text-slate-400">
                Create a local mock case docket (no API call sent)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-100"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          <div>
            <label
              htmlFor="inv-title"
              className="mb-1.5 block text-xs font-medium text-slate-300"
            >
              Investigation Title <span className="text-rose-400">*</span>
            </label>
            <input
              id="inv-title"
              name="title"
              type="text"
              autoFocus
              value={form.title}
              onChange={handleChange}
              placeholder="e.g., Dockyard Crane Structural Failure"
              className="w-full rounded-lg border border-slate-700/90 bg-[#090d16] px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-sky-500 focus:ring-1 focus:ring-sky-500/40 focus:outline-none"
            />
            {error && (
              <p className="mt-1 text-xs text-rose-400" role="alert">
                {error}
              </p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="inv-type"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Incident Type
              </label>
              <select
                id="inv-type"
                name="incident_type"
                value={form.incident_type}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-700/90 bg-[#090d16] px-3 py-2 text-sm text-slate-100 focus:border-sky-500 focus:ring-1 focus:ring-sky-500/40 focus:outline-none"
              >
                {INCIDENT_TYPES.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="inv-status"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Initial Status
              </label>
              <select
                id="inv-status"
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-700/90 bg-[#090d16] px-3 py-2 text-sm text-slate-100 focus:border-sky-500 focus:ring-1 focus:ring-sky-500/40 focus:outline-none"
              >
                <option value="open">Open</option>
                <option value="active">Active</option>
                <option value="critical">Critical</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="inv-location"
              className="mb-1.5 block text-xs font-medium text-slate-300"
            >
              Location
            </label>
            <input
              id="inv-location"
              name="location"
              type="text"
              value={form.location}
              onChange={handleChange}
              placeholder="e.g., Chennai, TN"
              className="w-full rounded-lg border border-slate-700/90 bg-[#090d16] px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-sky-500 focus:ring-1 focus:ring-sky-500/40 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="inv-description"
              className="mb-1.5 block text-xs font-medium text-slate-300"
            >
              Summary / Scope
            </label>
            <textarea
              id="inv-description"
              name="description"
              rows={3}
              value={form.description}
              onChange={handleChange}
              placeholder="Briefly describe the incident scope and key records to review..."
              className="w-full resize-none rounded-lg border border-slate-700/90 bg-[#090d16] px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-sky-500 focus:ring-1 focus:ring-sky-500/40 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-slate-800/80 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-700 bg-slate-800/70 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400"
            >
              Create Investigation
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default NewInvestigationModal
