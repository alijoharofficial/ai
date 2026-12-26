'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV = [
  { label: 'Dashboard',      href: '/admin' },
  { label: 'Case Studies',   href: '/admin/case-studies' },
  { label: 'Insights',       href: '/admin/insights' },
  { label: 'Site Sections',  href: '/admin/sections' },
  { label: 'Media',          href: '/admin/media' },
  { label: 'Submissions',    href: '/admin/submissions' },
]

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [open, setOpen]       = useState(false)
  const [loggingOut, setOut]  = useState(false)

  async function logout() {
    setOut(true)
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' })
    window.location.replace('/login')
  }

  const sidebar = (
    <div className="flex flex-col h-full">
      <div className="px-5 py-4 border-b border-[var(--border)]">
        <span className="text-xs font-semibold tracking-widest uppercase text-[var(--text-muted)]">CMS</span>
        <div className="text-base font-bold text-[var(--text)] mt-0.5">alijohar.work</div>
      </div>
      <nav className="flex-1 py-3 overflow-y-auto">
        {NAV.map(item => {
          const active = item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`flex items-center px-5 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface-2)]'
              }`}
            >
              {item.label}
            </Link>
          )
        })}
      </nav>
      <div className="p-4 border-t border-[var(--border)]">
        <button
          onClick={logout}
          disabled={loggingOut}
          className="w-full px-4 py-2 rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] text-sm font-medium transition-colors disabled:opacity-50"
        >
          {loggingOut ? 'Logging out…' : 'Logout'}
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[var(--bg)] flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-56 shrink-0 bg-[var(--surface)] border-r border-[var(--border)] fixed inset-y-0 left-0 z-30">
        {sidebar}
      </aside>

      {/* Mobile sidebar overlay */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div className="fixed inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <aside className="relative flex flex-col w-56 bg-[var(--surface)] border-r border-[var(--border)] h-full z-50">
            {sidebar}
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 lg:ml-56 flex flex-col min-h-screen">
        {/* Mobile top bar */}
        <div className="lg:hidden flex items-center gap-3 px-4 py-3 border-b border-[var(--border)] bg-[var(--surface)]">
          <button
            onClick={() => setOpen(true)}
            className="p-1.5 rounded-md text-[var(--text-muted)] hover:text-[var(--text)]"
            aria-label="Open menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <span className="text-sm font-semibold text-[var(--text)]">CMS Admin</span>
        </div>

        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
