import { weatherIconForCode } from '../illustrations/WeatherIcons'

export default function WeatherCard({ current, description, editorialLine, loading, error, lastFetched }) {
  if (loading && !current) {
    return (
      <div className="rounded-[var(--radius-card)] bg-[var(--color-cream)] border border-[rgba(92,122,94,0.2)] p-5"
           style={{ boxShadow: 'var(--shadow-card)' }}>
        <p style={{ fontFamily: 'var(--font-hand)', fontSize: '20px' }} className="text-[var(--color-text-soft)]">
          checking the sky over montréal...
        </p>
      </div>
    )
  }

  if (error && !current) {
    return (
      <div className="rounded-[var(--radius-card)] bg-[var(--color-cream)] border border-[rgba(92,122,94,0.2)] p-5"
           style={{ boxShadow: 'var(--shadow-card)' }}>
        <p style={{ fontFamily: 'var(--font-hand)', fontSize: '18px' }} className="text-[var(--color-text-soft)]">
          couldn't reach the weather — showing last known conditions
        </p>
      </div>
    )
  }

  if (!current) return null

  const hoursAgo = lastFetched ? Math.round((Date.now() - lastFetched) / (1000 * 60 * 60)) : null

  return (
    <div className="rounded-[var(--radius-card)] bg-[var(--color-cream)] border border-[rgba(92,122,94,0.2)] p-5"
         style={{ boxShadow: 'var(--shadow-card)' }}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3">
            {weatherIconForCode(current.weathercode, 44)}
            <div>
              <p className="text-3xl font-light text-[var(--color-forest)]" style={{ fontFamily: 'var(--font-display)' }}>
                {Math.round(current.temperature)}°C
              </p>
              <p className="text-sm text-[var(--color-text-soft)] capitalize">{description}</p>
            </div>
          </div>
        </div>
      </div>

      {editorialLine && (
        <p className="mt-4 text-[var(--color-text)]" style={{ fontFamily: 'var(--font-hand)', fontSize: '19px' }}>
          {editorialLine}
        </p>
      )}

      {hoursAgo !== null && hoursAgo > 0 && (
        <p className="mt-2 text-xs text-[var(--color-text-soft)]">
          updated {hoursAgo}h ago
        </p>
      )}
    </div>
  )
}
