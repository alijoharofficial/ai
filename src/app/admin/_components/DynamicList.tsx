'use client'

interface Props {
  label: string
  values: string[]
  onChange: (vals: string[]) => void
  placeholder?: string
}

export default function DynamicList({ label, values, onChange, placeholder }: Props) {
  function update(i: number, val: string) {
    const next = [...values]
    next[i] = val
    onChange(next)
  }
  function remove(i: number) {
    onChange(values.filter((_, idx) => idx !== i))
  }
  function add() {
    onChange([...values, ''])
  }

  return (
    <div>
      <label className="block text-sm font-medium text-[var(--text)] mb-1">{label}</label>
      <div className="space-y-2">
        {values.map((v, i) => (
          <div key={i} className="flex gap-2">
            <input
              value={v}
              onChange={e => update(i, e.target.value)}
              placeholder={placeholder}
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
      <button
        type="button"
        onClick={add}
        className="mt-2 text-sm text-[var(--accent)] hover:underline"
      >+ Add {label.toLowerCase()}</button>
    </div>
  )
}
