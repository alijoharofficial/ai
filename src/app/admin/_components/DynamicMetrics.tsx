'use client'

interface Metric { value: string; label: string }

interface Props {
  values: Metric[]
  onChange: (vals: Metric[]) => void
}

export default function DynamicMetrics({ values, onChange }: Props) {
  function update(i: number, field: keyof Metric, val: string) {
    const next = values.map((m, idx) => idx === i ? { ...m, [field]: val } : m)
    onChange(next)
  }
  function remove(i: number) { onChange(values.filter((_, idx) => idx !== i)) }
  function add() { onChange([...values, { value: '', label: '' }]) }

  return (
    <div>
      <label className="block text-sm font-medium text-[var(--text)] mb-1">Metrics</label>
      <div className="space-y-2">
        {values.map((m, i) => (
          <div key={i} className="flex gap-2 items-center">
            <input
              value={m.value}
              onChange={e => update(i, 'value', e.target.value)}
              placeholder="e.g. 3×"
              className="w-24 bg-[var(--input-bg)] border border-[var(--input-border)] rounded-lg px-3 py-2 text-sm text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
            />
            <input
              value={m.label}
              onChange={e => update(i, 'label', e.target.value)}
              placeholder="metric label"
              className="flex-1 bg-[var(--input-bg)] border border-[var(--input-border)] rounded-lg px-3 py-2 text-sm text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
            />
            <button
              type="button"
              onClick={() => remove(i)}
              className="px-2 py-1 rounded-lg border border-red-500/30 text-red-400 hover:text-red-600 text-sm"
              aria-label="Remove"
            >×</button>
          </div>
        ))}
      </div>
      <button type="button" onClick={add} className="mt-2 text-sm text-[var(--accent)] hover:underline">+ Add metric</button>
    </div>
  )
}
