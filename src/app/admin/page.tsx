'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface Post {
  id: string
  title: string
  date?: string
  category?: string
  type?: string
  target_keyword?: string
  status?: string
  featured?: boolean
}

export default function AdminPage() {
  const router                  = useRouter()
  const [posts, setPosts]       = useState<Post[]>([])
  const [loading, setLoading]   = useState(true)
  const [deleting, setDeleting] = useState<string | null>(null)

  useEffect(() => {
    fetch('/data/posts.json')
      .then(r => r.json())
      .then((data: Post[]) => setPosts(data))
      .catch(() => setPosts([]))
      .finally(() => setLoading(false))
  }, [])

  async function deletePost(id: string) {
    if (!confirm('Delete this post?')) return
    setDeleting(id)
    const updated = posts.filter(p => p.id !== id)
    try {
      const res = await fetch('/api/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ posts: updated }),
        credentials: 'same-origin',
      })
      if (res.ok) {
        setPosts(updated)
      } else if (res.status === 401) {
        router.push('/login')
      } else {
        alert('Delete failed.')
      }
    } catch {
      alert('Network error.')
    } finally {
      setDeleting(null)
    }
  }

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' })
    // Hard-navigate so the browser discards cached admin pages
    window.location.replace('/login')
  }

  return (
    <main className="min-h-screen bg-[var(--bg)] pt-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text)]">Blog Admin</h1>
            <p className="text-sm text-[var(--muted)] mt-0.5">Manage blog posts</p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/admin/new"
              className="px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-h)] text-white text-sm font-medium transition-colors"
            >
              + New Post
            </Link>
            <button
              onClick={logout}
              className="px-4 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg3)] text-[var(--t2)] hover:text-[var(--text)] text-sm font-medium transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        {loading ? (
          <div className="text-[var(--muted)] py-16 text-center">Loading…</div>
        ) : posts.length === 0 ? (
          <div className="text-center py-16 border border-[var(--border)] rounded-2xl">
            <p className="text-[var(--t2)] mb-4">No posts yet.</p>
            <Link href="/admin/new" className="text-[var(--accent)] text-sm font-medium">Create your first post →</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {posts.map(post => (
              <div
                key={post.id}
                className="flex items-center justify-between p-4 rounded-xl border border-[var(--border)] bg-[var(--bg3)]"
              >
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-[var(--text)] truncate">{post.title}</div>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    {post.date && <span className="text-xs text-[var(--muted)]">{post.date}</span>}
                    {post.type && (
                      <span className="text-xs px-2 py-0.5 rounded-md bg-[var(--bg4)] text-[var(--t2)]">{post.type}</span>
                    )}
                    {post.status && (
                      <span className={`text-xs px-2 py-0.5 rounded-md ${post.status === 'published' ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'}`}>{post.status}</span>
                    )}
                    {post.target_keyword && (
                      <span className="text-xs text-[var(--muted)] truncate max-w-[200px]" title={post.target_keyword}>🔑 {post.target_keyword}</span>
                    )}
                    {post.featured && (
                      <span className="text-xs px-2 py-0.5 rounded-md bg-[var(--accent)]/10 text-[var(--accent)]">Featured</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/admin/edit/${post.id}`}
                    className="px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg4)] text-[var(--t2)] hover:text-[var(--text)] text-xs font-medium transition-colors"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => deletePost(post.id)}
                    disabled={deleting === post.id}
                    className="px-3 py-1.5 rounded-lg border border-red-500/30 bg-red-500/10 text-red-400 hover:text-red-300 text-xs font-medium transition-colors disabled:opacity-50"
                  >
                    {deleting === post.id ? '…' : 'Delete'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
