import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  RotateCcw,
} from 'lucide-react'
import CitationChip from './CitationChip'
import { ReviewStatusBadge, SeverityBadge } from './SeverityBadge'

function ContradictionCard({
  contradiction,
  investigationTitle,
  docMap,
  expanded,
  onToggleExpand,
  onToggleReviewed,
  onOpenDocument,
}) {
  const docA = docMap.get(contradiction.claim_a.document_id)
  const docB = docMap.get(contradiction.claim_b.document_id)
  const isReviewed = contradiction.review_status === 'reviewed'

  return (
    <article
      className={`overflow-hidden rounded-xl border bg-[#0f1623] transition-colors ${
        contradiction.severity === 'critical' && !isReviewed
          ? 'border-rose-500/30'
          : 'border-slate-800/90 hover:border-slate-700/90'
      }`}
    >
      {/* Header / Summary row */}
      <button
        type="button"
        onClick={onToggleExpand}
        aria-expanded={expanded}
        className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-800/25"
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] text-slate-500">
              {contradiction.contradiction_id}
            </span>
            <SeverityBadge severity={contradiction.severity} />
            <ReviewStatusBadge status={contradiction.review_status} />
            <span className="rounded-md border border-slate-700/80 bg-slate-800/70 px-2 py-0.5 text-[10px] font-medium text-slate-300">
              {contradiction.conflict_type}
            </span>
          </div>

          <h3 className="mt-2 text-sm font-semibold text-white">
            {contradiction.title}
          </h3>

          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
            <span className="font-mono text-[11px] text-slate-500">
              {contradiction.case_id}
            </span>
            <span className="truncate">{investigationTitle || 'Investigation'}</span>
            {contradiction.conflicting_values?.length === 2 && (
              <span className="inline-flex flex-wrap items-center gap-1.5 text-[11px]">
                <span className="rounded bg-rose-500/10 px-1.5 py-0.5 font-mono text-rose-300">
                  {contradiction.conflicting_values[0]}
                </span>
                <span className="text-slate-500">vs.</span>
                <span className="rounded bg-amber-500/10 px-1.5 py-0.5 font-mono text-amber-300">
                  {contradiction.conflicting_values[1]}
                </span>
              </span>
            )}
          </div>
        </div>

        <div className="mt-1 flex shrink-0 items-center gap-1.5 text-xs text-slate-400">
          <span className="hidden sm:inline">
            {expanded ? 'Hide details' : 'Compare'}
          </span>
          {expanded ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </div>
      </button>

      {/* Expandable comparison body */}
      {expanded && (
        <div className="space-y-4 border-t border-slate-800/80 bg-[#0c1220]/70 p-5">
          {/* Side-by-side claims */}
          <div className="grid gap-4 lg:grid-cols-2">
            {/* Claim A */}
            <div className="flex flex-col justify-between rounded-lg border border-slate-800 bg-[#090d16] p-4">
              <div>
                <p className="text-[10px] font-semibold tracking-wider text-rose-300 uppercase">
                  Claim A
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-200">
                  {contradiction.claim_a.text}
                </p>
                <blockquote className="mt-2.5 border-l-2 border-rose-500/50 pl-3 font-mono text-[11px] leading-relaxed text-slate-400">
                  “{contradiction.claim_a.excerpt}”
                </blockquote>
              </div>
              <div className="mt-3.5 pt-2">
                <CitationChip
                  documentId={contradiction.claim_a.document_id}
                  filename={docA?.filename}
                  page={contradiction.claim_a.page}
                  onOpenDocument={onOpenDocument}
                />
              </div>
            </div>

            {/* Claim B */}
            <div className="flex flex-col justify-between rounded-lg border border-slate-800 bg-[#090d16] p-4">
              <div>
                <p className="text-[10px] font-semibold tracking-wider text-amber-300 uppercase">
                  Claim B
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-200">
                  {contradiction.claim_b.text}
                </p>
                <blockquote className="mt-2.5 border-l-2 border-amber-500/50 pl-3 font-mono text-[11px] leading-relaxed text-slate-400">
                  “{contradiction.claim_b.excerpt}”
                </blockquote>
              </div>
              <div className="mt-3.5 pt-2">
                <CitationChip
                  documentId={contradiction.claim_b.document_id}
                  filename={docB?.filename}
                  page={contradiction.claim_b.page}
                  onOpenDocument={onOpenDocument}
                />
              </div>
            </div>
          </div>

          {/* Conflict explanation */}
          <div className="rounded-lg border border-slate-800/80 bg-[#0f1623] px-4 py-3">
            <p className="text-[10px] font-semibold tracking-wider text-cyan-400 uppercase">
              Why These Statements Conflict (Sample Analysis)
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              {contradiction.explanation}
            </p>
          </div>

          {/* Action bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-[11px] text-slate-500">
              Mock discrepancy record for UI demonstration.
            </p>

            <button
              type="button"
              onClick={() => onToggleReviewed(contradiction.contradiction_id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                isReviewed
                  ? 'border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-700'
                  : 'border-emerald-500/35 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25'
              }`}
            >
              {isReviewed ? (
                <>
                  <RotateCcw className="h-3.5 w-3.5" />
                  Mark as Unreviewed
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Mark as Reviewed
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </article>
  )
}

export default ContradictionCard
