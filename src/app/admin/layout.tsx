import type { Metadata } from 'next'
import { headers } from 'next/headers'

export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

// Prevent browsers from caching admin pages — Back button after logout
// must not show stale admin content.
export async function generateStaticParams() { return [] }

export const dynamic = 'force-dynamic'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const h = await headers()
  void h // triggers dynamic rendering; actual no-store set via middleware
  return <>{children}</>
}
