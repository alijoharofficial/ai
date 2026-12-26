'use client'

import { useState, useRef } from 'react'

export default function MediaPage() {
  const [uploading, setUploading] = useState(false)
  const [result, setResult]       = useState<string | null>(null)
  const [error, setError]         = useState('')
  const inputRef                  = useRef<HTMLInputElement>(null)

  async function upload(e: React.FormEvent) {
    e.preventDefault()
    const file = inputRef.current?.files?.[0]
    if (!file) return
    setUploading(true)
    setResult(null)
    setError('')
    const form = new FormData()
    form.append('file', file)
    try {
      const res = await fetch('/api/admin/upload', { method: 'POST', body: form, credentials: 'same-origin' })
      const d = await res.json()
      if (res.ok) setResult(d.url)
      else setError(d.error ?? 'Upload failed')
    } catch {
      setError('Network error')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-[var(--text)] mb-6">Media Library</h1>

      <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-6">
        <p className="text-sm text-[var(--text-muted)] mb-4">
          Upload images to Vercel Blob. Requires the <code className="bg-[var(--surface-2)] px-1 rounded text-xs">BLOB_READ_WRITE_TOKEN</code> environment variable.
        </p>
        <form onSubmit={upload} className="space-y-4">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            required
            className="block w-full text-sm text-[var(--text)] file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-[var(--accent-soft)] file:text-[var(--accent)] file:text-sm file:font-medium hover:file:bg-[var(--accent)] hover:file:text-[var(--accent-contrast)] transition-colors"
          />
          {error && <div className="text-sm text-red-500">{error}</div>}
          <button
            type="submit"
            disabled={uploading}
            className="px-5 py-2.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] text-sm font-medium transition-colors disabled:opacity-50"
          >
            {uploading ? 'Uploading…' : 'Upload Image'}
          </button>
        </form>

        {result && (
          <div className="mt-5 p-4 rounded-lg bg-[var(--surface-2)] border border-[var(--border)]">
            <div className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide mb-2">Uploaded URL</div>
            <input
              readOnly
              value={result}
              className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] rounded-lg px-3 py-2 text-sm text-[var(--text)] font-mono focus:outline-none"
              onFocus={e => e.target.select()}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={result} alt="Uploaded" className="mt-3 max-h-48 rounded-lg border border-[var(--border)]" />
          </div>
        )}
      </div>
    </div>
  )
}
