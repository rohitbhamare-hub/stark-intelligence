import {
  AlertTriangle,
  CheckCircle2,
  Database,
  Globe,
  Info,
  Layers,
  ShieldCheck,
  Timer,
} from 'lucide-react'
import { INTEGRATION_MODULES, appConfig } from '../config/appConfig'

function SettingsPage() {
  const modeLabel = appConfig.isBackendMode ? 'Backend Mode' : 'Mock Mode (Default)'
  const integrationConfigured =
    appConfig.isBackendMode &&
    appConfig.isBaseUrlConfigured &&
    appConfig.contractsConfirmed

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="border-b border-slate-800/80 pb-5">
        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-sky-500/25 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-medium text-sky-300">
          <ShieldCheck className="h-3 w-3" />
          Integration Readiness
        </div>
        <h2 className="text-2xl font-semibold tracking-tight text-white">
          Settings &amp; Backend Status
        </h2>
        <p className="mt-1 max-w-2xl text-sm text-slate-400">
          Inspect the active application mode, non-secret backend configuration,
          and API contract readiness across all frontend service modules.
        </p>
      </section>

      {/* Runtime config summary cards */}
      <section
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        aria-label="Runtime configuration"
      >
        <div className="rounded-xl border border-slate-800/90 bg-[#0f1623] p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium tracking-wide text-slate-400 uppercase">
              Application Mode
            </p>
            <Layers className="h-4 w-4 text-cyan-400" />
          </div>
          <p className="mt-3 text-lg font-semibold text-white">{modeLabel}</p>
          <p className="mt-1 text-xs text-slate-400">
            Controlled by <code className="font-mono text-slate-300">VITE_APP_MODE</code>
          </p>
        </div>

        <div className="rounded-xl border border-slate-800/90 bg-[#0f1623] p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium tracking-wide text-slate-400 uppercase">
              Backend Base URL
            </p>
            <Globe className="h-4 w-4 text-sky-400" />
          </div>
          <p className="mt-3 truncate font-mono text-sm font-semibold text-white">
            {appConfig.isBaseUrlConfigured ? appConfig.apiBaseUrl : 'Not configured'}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Read from <code className="font-mono text-slate-300">VITE_API_BASE_URL</code>
          </p>
        </div>

        <div className="rounded-xl border border-slate-800/90 bg-[#0f1623] p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium tracking-wide text-slate-400 uppercase">
              Request Timeout
            </p>
            <Timer className="h-4 w-4 text-slate-400" />
          </div>
          <p className="mt-3 font-mono text-lg font-semibold text-white tabular-nums">
            {appConfig.apiTimeoutMs.toLocaleString()} ms
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Read from <code className="font-mono text-slate-300">VITE_API_TIMEOUT_MS</code>
          </p>
        </div>

        <div className="rounded-xl border border-slate-800/90 bg-[#0f1623] p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium tracking-wide text-slate-400 uppercase">
              Integration Status
            </p>
            <Database
              className={`h-4 w-4 ${
                integrationConfigured ? 'text-emerald-400' : 'text-amber-400'
              }`}
            />
          </div>
          <div className="mt-3 flex items-center gap-2">
            {integrationConfigured ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Configured
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-300">
                <AlertTriangle className="h-3.5 w-3.5" />
                Pending Contracts
              </span>
            )}
          </div>
          <p className="mt-1.5 text-xs text-slate-400">
            {integrationConfigured
              ? 'Endpoint contracts confirmed'
              : 'Awaiting Members 1 & 2'}
          </p>
        </div>
      </section>

      {/* Pending notice */}
      {!appConfig.contractsConfirmed && (
        <div className="flex items-start gap-3 rounded-xl border border-amber-500/25 bg-amber-500/10 px-4 py-3.5 text-xs leading-relaxed text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <div>
            <p className="font-semibold text-amber-100">
              Backend &amp; AI integration is not active yet
            </p>
            <p className="mt-1 text-amber-200/90">
              Actual API endpoint paths, request/response schemas, multipart
              upload fields, and authentication requirements are pending
              confirmation from Member 1 (AI/ML) and Member 2 (Backend). While
              running in mock mode, outgoing Axios requests are blocked and all
              displayed analysis is clearly labeled as sample mock data.
            </p>
          </div>
        </div>
      )}

      {/* Service module readiness table */}
      <section className="overflow-hidden rounded-xl border border-slate-800/90 bg-[#0f1623]">
        <div className="border-b border-slate-800/80 px-5 py-4">
          <h3 className="text-sm font-semibold text-white">
            Centralized API Service Modules
          </h3>
          <p className="mt-0.5 text-xs text-slate-400">
            UI pages remain decoupled from transport logic. Connect real APIs by
            updating these modules once contracts are finalized.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-800/70 bg-[#0c1220]/60 text-[11px] font-medium tracking-wider text-slate-500 uppercase">
                <th className="px-5 py-3">Module</th>
                <th className="px-4 py-3">Service File</th>
                <th className="px-4 py-3">Owner</th>
                <th className="px-4 py-3">Contract Status</th>
                <th className="px-5 py-3">Pending Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {INTEGRATION_MODULES.map((mod) => (
                <tr key={mod.key} className="hover:bg-slate-800/25">
                  <td className="px-5 py-3.5 text-xs font-medium text-slate-100">
                    {mod.name}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-[11px] text-sky-300">
                    {mod.serviceFile}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-slate-300">
                    {mod.owner}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-300 whitespace-nowrap">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                      Pending Confirmation
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-slate-400">
                    {mod.notes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Safe env note */}
      <section className="rounded-xl border border-slate-800/90 bg-[#0f1623] p-5">
        <div className="flex items-start gap-2.5">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
          <div className="space-y-2 text-xs text-slate-400">
            <h3 className="font-semibold text-white">
              Environment &amp; Security Note
            </h3>
            <p className="leading-relaxed">
              This page intentionally displays only non-secret frontend settings.
              Never store AWS credentials, database passwords, or private API
              keys in <code className="font-mono text-slate-200">VITE_*</code>{' '}
              variables — Vite bundles them into client-side JavaScript. See{' '}
              <code className="font-mono text-slate-200">
                frontend/API_INTEGRATION.md
              </code>{' '}
              for full handoff details.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default SettingsPage
