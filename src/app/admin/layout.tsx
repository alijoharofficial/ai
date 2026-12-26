import type { Metadata } from 'next'
import { headers } from 'next/headers'
import AdminShell from './_components/AdminShell'

export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export const dynamic = 'force-dynamic'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const h = await headers()
  void h // triggers dynamic rendering; actual no-store set via middleware
  return <AdminShell>{children}</AdminShell>
}
