import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg)] px-5">
      <div className="text-center max-w-md">
        <div className="text-8xl font-bold font-serif text-[var(--accent)] mb-4">404</div>
        <h1 className="text-2xl font-bold font-serif text-[var(--text)] mb-4">Page not found</h1>
        <p className="text-[var(--text-muted)] mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] font-semibold transition-colors"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  )
}
