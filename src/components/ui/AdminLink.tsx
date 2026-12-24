'use client'

import { useEffect, useState } from 'react'

interface Props {
  loginHref: string
  dashboardHref: string
  adminLabel: string
  dashboardLabel: string
}

export default function AdminLink({ loginHref, dashboardHref, adminLabel, dashboardLabel }: Props) {
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null)

  useEffect(() => {
    fetch('/api/auth/session', { credentials: 'same-origin' })
      .then(r => setLoggedIn(r.ok))
      .catch(() => setLoggedIn(false))
  }, [])

  if (loggedIn === null) return null

  return (
    <a
      href={loggedIn ? dashboardHref : loginHref}
      className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text)] transition-colors opacity-60 hover:opacity-100"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 16 16"
        fill="currentColor"
        className="w-3 h-3 flex-shrink-0"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M8 1a3.5 3.5 0 0 0-3.5 3.5V6H3a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-1.5V4.5A3.5 3.5 0 0 0 8 1Zm2 5V4.5a2 2 0 1 0-4 0V6h4Z"
          clipRule="evenodd"
        />
      </svg>
      {loggedIn ? dashboardLabel : adminLabel}
    </a>
  )
}
