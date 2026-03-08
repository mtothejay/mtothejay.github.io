const locations = [
  { value: 'inside', label: 'inside' },
  { value: 'hardening', label: 'hardening off' },
  { value: 'outside', label: 'outside' },
]

export default function LocationToggle({ value = 'inside', onChange }) {
  return (
    <div className="flex gap-1 p-1 rounded-full bg-[var(--color-linen)]">
      {locations.map(({ value: v, label }) => (
        <button
          key={v}
          onClick={() => onChange?.(v)}
          className={`px-3 py-1.5 rounded-full text-xs transition-all duration-[350ms] ${
            value === v
              ? v === 'inside'
                ? 'bg-[var(--color-sage)] text-white'
                : v === 'hardening'
                ? 'bg-[var(--color-cool)] text-white'
                : 'bg-[var(--color-terra)] text-white'
              : 'text-[var(--color-text-soft)]'
          }`}
          style={{ fontFamily: 'var(--font-hand)', fontSize: '14px' }}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
