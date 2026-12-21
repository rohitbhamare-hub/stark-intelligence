import { Bell, Menu, Search, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

function TopHeader({
  pageTitle,
  searchQuery,
  onSearchChange,
  onOpenMobileMenu,
  notifications,
  onMarkAllRead,
}) {
  const [notifOpen, setNotifOpen] = useState(false)
  const popoverRef = useRef(null)

  const unreadCount = notifications.filter((item) => item.unread).length

  useEffect(() => {
    function handleOutsideClick(event) {
      if (popoverRef.current && !popoverRef.current.contains(event.target)) {
        setNotifOpen(false)
      }
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setNotifOpen(false)
      }
    }
    if (notifOpen) {
      document.addEventListener('mousedown', handleOutsideClick)
      document.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [notifOpen])

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-slate-800/80 bg-[#090d16]/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      {/* Left: Mobile toggle + current page title */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#0f1623] text-slate-300 transition-colors hover:bg-slate-800 hover:text-white lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-4.5 w-4.5" />
        </button>

        <h1 className="truncate text-base font-semibold tracking-tight text-white sm:text-lg">
          {pageTitle}
        </h1>
      </div>

      {/* Right: Search, notifications, profile */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        <div className="relative hidden sm:block">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search cases, IDs, locations..."
            aria-label="Search investigations"
            className="h-9 w-56 rounded-lg border border-slate-800 bg-[#0f1623] pr-8 pl-9 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-sky-500/60 focus:ring-1 focus:ring-sky-500/40 focus:outline-none md:w-72"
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

        {/* Notifications */}
        <div className="relative" ref={popoverRef}>
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#0f1623] text-slate-400 transition-colors hover:border-slate-700 hover:bg-slate-800/80 hover:text-slate-100"
            aria-label="Notifications"
            aria-expanded={notifOpen}
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-cyan-400 ring-2 ring-[#0f1623]" />
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 overflow-hidden rounded-xl border border-slate-800 bg-[#0f1623] shadow-2xl shadow-slate-950/80">
              <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-3">
                <span className="text-xs font-semibold text-white">
                  Notifications
                  {unreadCount > 0 && (
                    <span className="ml-2 rounded-full bg-cyan-500/15 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300 tabular-nums">
                      {unreadCount}
                    </span>
                  )}
                </span>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={onMarkAllRead}
                    className="text-[11px] font-medium text-sky-400 hover:text-sky-300"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <ul className="divide-y divide-slate-800/70">
                {notifications.map((item) => (
                  <li
                    key={item.id}
                    className={`px-4 py-3 transition-colors hover:bg-slate-800/40 ${
                      item.unread ? 'bg-sky-500/[0.03]' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-medium text-slate-200">
                        {item.unread && (
                          <span
                            className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-cyan-400 align-middle"
                            aria-hidden="true"
                          />
                        )}
                        {item.title}
                      </p>
                      <span className="shrink-0 text-[10px] text-slate-500 tabular-nums">
                        {item.time}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* User profile */}
        <div className="flex items-center gap-2.5 border-l border-slate-800/80 pl-2.5 sm:pl-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-sky-500/30 bg-sky-500/15 text-xs font-semibold text-sky-300">
            KN
          </div>
          <div className="hidden text-left md:block">
            <p className="text-xs font-medium leading-tight text-slate-200">
              K. Nair
            </p>
            <p className="text-[11px] leading-tight text-slate-500">
              Lead Analyst
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}

export default TopHeader
