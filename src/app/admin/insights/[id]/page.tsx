'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import InsightForm from '../../_components/InsightForm'

export default function EditInsightPage() {
  const { id } = useParams<{ id: string }>()
  const [data, setData] = useState<Record<string, unknown> | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    fetch(`/api/admin/posts/${id}`, { credentials: 'same-origin' })
      .then(r => { if (r.status === 404) { setNotFound(true); return null } return r.json() })
      .then(d => { if (d) setData(d) })
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="text-[var(--text-muted)] py-16 text-center">Loading…</div>
  if (notFound) return <div className="text-[var(--text-muted)] py-16 text-center">Insight not found.</div>
  if (!data) return null

  return (
    <InsightForm
      heading={`Edit: ${String(data.title ?? id)}`}
      submitUrl={`/api/admin/posts/${id}`}
      method="PUT"
      initial={data as Parameters<typeof InsightForm>[0]['initial']}
    />
  )
}
