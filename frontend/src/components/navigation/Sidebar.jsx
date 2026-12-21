import {
  Clock,
  FileText,
  FolderKanban,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  ShieldAlert,
  Sparkles,
  AlertTriangle,
  X,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { appConfig } from '../../config/appConfig'

const NAV_ITEMS = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/investigations', label: 'Investigations', icon: FolderKanban },
  { to: '/documents', label: 'Documents', icon: FileText },
  { to: '/ai-investigation', label: 'AI Investigation', icon: Sparkles },
  { to: '/contradictions', label: 'Contradictions', icon: AlertTriangle },
  { to: '/timeline', label: 'Evidence Timeline', icon: Clock },
]

const SECONDARY_ITEMS = [{ to: '/settings', label: 'Settings', icon: Settings }]

function SidebarLink({ item, collapsed, onNavigate }) {
  const Icon = item.icon

  return (
    <NavLink
      to={item.to}
      end={item.end}
      onClick={onNavigate}
      title={collapsed ? item.label : undefined}
      className={({ isActive }) =>
        [
          'group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
          collapsed ? 'lg:justify-center lg:px-2' : '',
          isActive
            ? 'bg-sky-500/10 text-sky-300 ring-1 ring-inset ring-sky-500/25'
            : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-100',
        ].join(' ')
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <span
              className="absolute inset-y-1.5 left-0 w-0.5 rounded-r bg-cyan-400"
              aria-hidden="true"
            />
          )}
          <Icon
            className={`h-4 w-4 shrink-0 ${
              isActive
                ? 'text-cyan-400'
                : 'text-slate-500 group-hover:text-slate-300'
            }`}
          />
          <span className={collapsed ? 'lg:hidden' : 'truncate'}>
            {item.label}
          </span>
        </>
      )}
    </NavLink>
  )
}

function Sidebar({
  mobileOpen,
  onCloseMobile,
  collapsed,
  onToggleCollapse,
  contradictionCount = 0,
}) {
  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/75 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={[
          'fixed inset-y-0 left-0 z-50 flex flex-col border-r border-slate-800/90 bg-[#0c1220] transition-[width,transform] duration-200 ease-out lg:static lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
          collapsed ? 'w-64 lg:w-[72px]' : 'w-64',
        ].join(' ')}
      >
        {/* Brand */}
        <div
          className={`flex h-16 shrink-0 items-center border-b border-slate-800/80 px-4 ${
            collapsed ? 'justify-between lg:justify-center' : 'justify-between'
          }`}
        >
          <NavLink
            to="/"
            onClick={onCloseMobile}
            className="flex items-center gap-3 overflow-hidden"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
              <ShieldAlert className="h-4.5 w-4.5" />
            </div>
            <div className={`min-w-0 ${collapsed ? 'lg:hidden' : ''}`}>
              <p className="truncate text-sm font-semibold tracking-tight text-white">
                Stark Intelligence
              </p>
              <p className="truncate text-[11px] text-slate-500">
                Evidence Platform
              </p>
            </div>
          </NavLink>

          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-md p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-100 lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation */}
        <nav
          className="scrollbar-thin flex-1 space-y-6 overflow-y-auto px-3 py-5"
          aria-label="Primary navigation"
        >
          <div className="space-y-1">
            <p
              className={`px-3 pb-1.5 text-[10px] font-semibold tracking-wider text-slate-500 uppercase ${
                collapsed ? 'lg:hidden' : ''
              }`}
            >
              Workspace
            </p>
            {NAV_ITEMS.map((item) => (
              <div key={item.to} className="relative">
                <SidebarLink
                  item={item}
                  collapsed={collapsed}
                  onNavigate={onCloseMobile}
                />
                {item.to === '/contradictions' &&
                  contradictionCount > 0 &&
                  !collapsed && (
                    <span className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full border border-rose-500/25 bg-rose-500/10 px-1.5 py-0.5 font-mono text-[10px] font-medium text-rose-300 tabular-nums">
                      {contradictionCount}
                    </span>
                  )}
              </div>
            ))}
          </div>

          <div className="space-y-1 border-t border-slate-800/80 pt-4">
            <p
              className={`px-3 pb-1.5 text-[10px] font-semibold tracking-wider text-slate-500 uppercase ${
                collapsed ? 'lg:hidden' : ''
              }`}
            >
              System
            </p>
            {SECONDARY_ITEMS.map((item) => (
              <SidebarLink
                key={item.to}
                item={item}
                collapsed={collapsed}
                onNavigate={onCloseMobile}
              />
            ))}
          </div>
        </nav>

        {/* Bottom collapse / environment footer */}
        <div className="shrink-0 border-t border-slate-800/80 p-3">
          <div
            className={`mb-2 flex items-center gap-2 rounded-lg border px-3 py-2 ${
              appConfig.isBackendMode
                ? 'border-amber-500/30 bg-amber-500/10'
                : 'border-slate-800/80 bg-slate-900/60'
            } ${collapsed ? 'lg:hidden' : ''}`}
          >
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                appConfig.isBackendMode ? 'bg-amber-400' : 'bg-emerald-400'
              }`}
            />
            <div className="min-w-0">
              <p className="truncate text-[11px] font-medium text-slate-200">
                {appConfig.isBackendMode ? 'Backend Mode' : 'Mock Mode'}
              </p>
              <p className="truncate text-[10px] text-slate-400">
                {appConfig.contractsConfirmed
                  ? 'Connected'
                  : 'Contracts pending'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleCollapse}
            className={`hidden w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-400 transition-colors hover:bg-slate-800/70 hover:text-slate-100 lg:flex ${
              collapsed ? 'justify-center px-2' : ''
            }`}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <>
                <PanelLeftClose className="h-4 w-4" />
                <span>Collapse sidebar</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
