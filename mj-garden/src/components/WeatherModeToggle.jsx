const modes = [
  { value: 'cool', label: 'cool', color: 'var(--color-cool)' },
  { value: 'normal', label: 'normal', color: 'var(--color-sage)' },
  { value: 'hot', label: 'hot', color: 'var(--color-terra)' },
  { value: 'heatwave', label: 'heatwave', color: '#C44A4A' },
]

export default function WeatherModeToggle({ value = 'normal', onChange }) {
  return (
    <div className="flex gap-1 p-1 rounded-full bg-[var(--color-cream)] border border-[rgba(92,122,94,0.15)]">
      {modes.map(({ value: v, label, color }) => (
        <button
          key={v}
          onClick={() => onChange?.(v)}
          className={`px-3 py-1 rounded-full text-xs transition-all duration-[350ms] ${
            value === v ? 'text-white' : 'text-[var(--color-text-soft)]'
          }`}
          style={{
            fontFamily: 'var(--font-hand)',
            fontSize: '14px',
            backgroundColor: value === v ? color : 'transparent',
          }}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
