import soilMixesData from '../data/soilMixes.json'
import containersData from '../data/containers.json'

export default function SoilMixCard({ mix }) {
  const containers = containersData.filter(c => mix.containers.includes(c.containerId))

  return (
    <div className="rounded-[var(--radius-card)] bg-[var(--color-cream)] border border-[rgba(92,122,94,0.2)] p-4 space-y-3"
         style={{ boxShadow: 'var(--shadow-card)' }}>
      <div>
        <h3 className="text-sm text-[var(--color-forest)]" style={{ fontFamily: 'var(--font-display)' }}>
          Mix {mix.mixId} — {mix.name}
        </h3>
        <p className="text-xs text-[var(--color-text-soft)]">{mix.notes}</p>
      </div>

      {/* Ratio bars */}
      <div className="space-y-1.5">
        {Object.entries(mix.ratios)
          .filter(([, v]) => v > 0)
          .map(([key, value]) => (
            <div key={key} className="flex items-center gap-2">
              <span className="text-xs text-[var(--color-text-soft)] w-20 text-right">{key}</span>
              <div className="flex-1 h-3 rounded-full bg-[var(--color-linen)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[var(--color-sage)] transition-all duration-500"
                  style={{ width: `${value}%`, opacity: 0.4 + (value / 100) * 0.6 }}
                />
              </div>
              <span className="text-xs text-[var(--color-text)] w-8">{value}%</span>
            </div>
          ))}
      </div>

      {/* Used for */}
      <div className="flex flex-wrap gap-1">
        {containers.map(c => (
          <span key={c.containerId} className="text-xs text-[var(--color-text-soft)]" style={{ fontFamily: 'var(--font-hand)' }}>
            {c.emoji} {c.name}
          </span>
        ))}
      </div>
    </div>
  )
}
