export default function StatusBadge({ status }: { status?: string | boolean }) {
  if (status === true || status === 'published') {
    return <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-green-500/10 text-green-600 dark:text-green-400">Published</span>
  }
  if (status === false || status === 'draft') {
    return <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-yellow-500/10 text-yellow-600 dark:text-yellow-400">Draft</span>
  }
  if (status === 'read') {
    return <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-[var(--surface-2)] text-[var(--text-muted)]">Read</span>
  }
  return <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-[var(--surface-2)] text-[var(--text-muted)]">{String(status ?? 'unknown')}</span>
}
