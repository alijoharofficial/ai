'use client'

import { useState, useRef } from 'react'

interface UploadedFile { url: string; name: string }

export default function MediaPage() {
  const [files, setFiles]       = useState<UploadedFile[]>([])
  const [uploading, setUploading] = useState(false)
  const [error, setError]       = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setError(null)
    const form = new FormData()
    form.append('file', file)
    const res = await fetch('/api/admin/upload', {
      method: 'POST',
      credentials: 'same-origin',
      body: form,
    })
    if (res.ok) {
      const { url } = await res.json()
      setFiles(prev => [{ url, name: file.name }, ...prev])
    } else {
      const data = await res.json().catch(() => ({}))
      setError(data.error ?? 'Upload failed')
    }
    setUploading(false)
    if (inputRef.current) inputRef.current.value = ''
  }

  function copyUrl(url: string) {
    navigator.clipboard.writeText(url).catch(() => {})
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-[var(--text)] mb-2">Media Library</h1>
      <p className="text-sm text-[var(--text-muted)] mb-6">
        Upload images to Vercel Blob. Requires BLOB_READ_WRITE_TOKEN to be configured.
      </p>

      <div
        className="border-2 border-dashed border-[var(--border)] rounded-xl p-10 text-center cursor-pointer hover:border-[var(--accent)] transition-colors mb-6"
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
          className="hidden"
          onChange={handleUpload}
        />
        <svg className="w-8 h-8 mx-auto mb-3 text-[var(--text-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 16v-8m-4 4l4-4 4 4M4 20h16" />
        </svg>
        {uploading ? (
          <p className="text-sm text-[var(--text-muted)]">Uploading…</p>
        ) : (
          <p className="text-sm text-[var(--text-muted)]">Click to upload an image (JPG, PNG, WebP, GIF, SVG · max 5 MB)</p>
        )}
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
      </div>

      {files.length > 0 && (
        <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl divide-y divide-[var(--border)]">
          {files.map(f => (
            <div key={f.url} className="flex items-center gap-4 px-5 py-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.url} alt={f.name} className="w-10 h-10 rounded object-cover shrink-0 bg-[var(--surface-2)]" />
              <div className="flex-1 min-w-0">
                <div className="text-sm text-[var(--text)] truncate">{f.name}</div>
                <div className="text-xs text-[var(--text-muted)] truncate">{f.url}</div>
              </div>
              <button
                onClick={() => copyUrl(f.url)}
                className="px-3 py-1.5 rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] text-xs font-medium transition-colors shrink-0"
              >
                Copy URL
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
