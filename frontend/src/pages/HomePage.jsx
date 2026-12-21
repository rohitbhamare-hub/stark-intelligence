import {
  AlertTriangle,
  FileSearch,
  FolderKanban,
  FolderPlus,
  Quote,
  Upload,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import DocumentProcessingOverview from '../components/dashboard/DocumentProcessingOverview'
import RecentActivityFeed from '../components/dashboard/RecentActivityFeed'
import RecentInvestigationsTable from '../components/dashboard/RecentInvestigationsTable'
import StatCard from '../components/dashboard/StatCard'

function HomePage({
  investigations,
  filteredInvestigations,
  activities,
  documentCounts,
  searchQuery,
  onClearSearch,
  onOpenNewInvestigation,
}) {
  const navigate = useNavigate()

  const activeCount = investigations.filter(
    (item) => item.status !== 'resolved',
  ).length
  const totalClaims = investigations.reduce(
    (sum, item) => sum + item.claims_count,
    0,
  )
  const totalContradictions = investigations.reduce(
    (sum, item) => sum + item.contradictions_count,
    0,
  )
  const criticalCount = investigations.filter(
    (item) => item.status === 'critical',
  ).length

  return (
    <div className="space-y-6">
      {/* Welcome header */}
      <section className="flex flex-col gap-4 border-b border-slate-800/80 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            Intelligence Overview
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-400">
            Monitor active disaster investigations, document ingestion status,
            extracted claims, and cross-source contradictions across your case
            portfolio.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigate('/documents')}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700/90 bg-[#0f1623] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800/80 hover:text-white"
          >
            <Upload className="h-3.5 w-3.5 text-cyan-400" />
            Upload Documents
          </button>

          <button
            type="button"
            onClick={onOpenNewInvestigation}
            className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400"
          >
            <FolderPlus className="h-3.5 w-3.5" />
            New Investigation
          </button>
        </div>
      </section>

      {/* KPI cards */}
      <section
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        aria-label="Key metrics"
      >
        <StatCard
          label="Active Investigations"
          value={activeCount}
          subtext={`${criticalCount} critical priority`}
          icon={FolderKanban}
          tone="blue"
        />
        <StatCard
          label="Documents Analyzed"
          value={documentCounts.analyzed.toLocaleString()}
          subtext={`${documentCounts.processing} currently processing`}
          icon={FileSearch}
          tone="emerald"
        />
        <StatCard
          label="Claims Extracted"
          value={totalClaims.toLocaleString()}
          subtext="Structured with page citations"
          icon={Quote}
          tone="cyan"
        />
        <StatCard
          label="Contradictions Found"
          value={totalContradictions}
          subtext="Across active case dockets"
          icon={AlertTriangle}
          tone="rose"
        />
      </section>

      {/* Main dashboard grid */}
      <div className="grid gap-6 xl:grid-cols-12">
        <div className="min-w-0 xl:col-span-8">
          <RecentInvestigationsTable
            investigations={filteredInvestigations}
            searchQuery={searchQuery}
            onClearSearch={onClearSearch}
            onSelectInvestigation={() => navigate('/investigations')}
          />
        </div>

        <div className="flex min-w-0 flex-col gap-6 xl:col-span-4">
          <DocumentProcessingOverview counts={documentCounts} />
          <RecentActivityFeed activities={activities} />
        </div>
      </div>
    </div>
  )
}

export default HomePage
