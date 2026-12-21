import { AlertTriangle, Search, X } from 'lucide-react'
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import Sidebar from '../components/navigation/Sidebar'
import TopHeader from '../components/navigation/TopHeader'
import { appConfig } from '../config/appConfig'

const ROUTE_TITLES = {
  '/': 'Overview',
  '/investigations': 'Investigations',
  '/documents': 'Documents',
  '/ai-investigation': 'AI Investigation',
  '/contradictions': 'Contradictions',
  '/timeline': 'Evidence Timeline',
  '/settings': 'Settings',
}

function AppLayout({
  children,
  searchQuery,
  onSearchChange,
  notifications,
  onMarkAllRead,
  contradictionCount,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const location = useLocation()

  const pageTitle = ROUTE_TITLES[location.pathname] || 'Overview'

  return (
    <div className="flex min-h-screen bg-[#090d16] text-slate-100">
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        contradictionCount={contradictionCount}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopHeader
          pageTitle={pageTitle}
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          notifications={notifications}
          onMarkAllRead={onMarkAllRead}
        />

        {/* Compact mobile search bar */}
        <div className="border-b border-slate-800/70 bg-[#090d16] px-4 py-2.5 sm:hidden">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search investigations..."
              aria-label="Search investigations"
              className="h-9 w-full rounded-lg border border-slate-800 bg-[#0f1623] pr-8 pl-9 text-sm text-slate-100 placeholder-slate-500 focus:border-sky-500/60 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-0.5 text-slate-500 hover:text-slate-200"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {(appConfig.isBackendMode || appConfig.hasInvalidMode) && (
          <div className="border-b border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200 sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-[1440px] items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />
              {appConfig.isBackendMode ? (
                <span>
                  <strong>Backend mode enabled</strong> — API endpoint
                  contracts from Members 1 &amp; 2 are still pending
                  confirmation. Live service requests are paused and mock data
                  is not represented as live backend output.
                </span>
              ) : (
                <span>
                  Unrecognized <code className="font-mono">VITE_APP_MODE</code>{' '}
                  value (<code className="font-mono">{appConfig.rawMode}</code>
                  ). Safely defaulted to <strong>mock</strong> mode.
                </span>
              )}
            </div>
          </div>
        )}

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
          {children}
        </main>
      </div>
    </div>
  )
}

export default AppLayout
