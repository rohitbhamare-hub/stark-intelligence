import { FolderPlus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import RecentInvestigationsTable from '../components/dashboard/RecentInvestigationsTable'

function InvestigationsPage({
  investigations,
  searchQuery,
  onClearSearch,
  onOpenNewInvestigation,
}) {
  const navigate = useNavigate()

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            Investigations
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Browse, filter, and create disaster investigation dockets. Select a
            case to view its linked evidence in the Document Library.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenNewInvestigation}
          className="inline-flex items-center gap-2 self-start rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 sm:self-auto"
        >
          <FolderPlus className="h-3.5 w-3.5" />
          New Investigation
        </button>
      </div>

      <RecentInvestigationsTable
        investigations={investigations}
        searchQuery={searchQuery}
        onClearSearch={onClearSearch}
        title="All Investigation Cases"
        subtitle="Click any case row to open its linked documents"
        showViewAll={false}
        onSelectInvestigation={(item) =>
          navigate(`/documents?case=${encodeURIComponent(item.case_id)}`)
        }
      />
    </div>
  )
}

export default InvestigationsPage
