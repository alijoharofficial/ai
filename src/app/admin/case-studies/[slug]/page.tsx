'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import CaseStudyForm from '../../_components/CaseStudyForm'

export default function EditCaseStudyPage() {
  const { slug } = useParams<{ slug: string }>()
  const [data, setData] = useState<Record<string, unknown> | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    fetch(`/api/admin/case-studies/${slug}`, { credentials: 'same-origin' })
      .then(r => { if (r.status === 404) { setNotFound(true); return null } return r.json() })
      .then(d => { if (d) setData(d) })
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) return <div className="text-[var(--text-muted)] py-16 text-center">Loading…</div>
  if (notFound) return <div className="text-[var(--text-muted)] py-16 text-center">Case study not found.</div>
  if (!data) return null

  return (
    <CaseStudyForm
      heading={`Edit: ${String(data.title ?? slug)}`}
      submitUrl={`/api/admin/case-studies/${slug}`}
      method="PUT"
      initial={data as Parameters<typeof CaseStudyForm>[0]['initial']}
    />
  )
}
