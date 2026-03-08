import { weatherIconForCode } from '../illustrations/WeatherIcons'

const dayNames = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']

export default function ForecastStrip({ daily }) {
  if (!daily?.time) return null

  const days = daily.time.slice(0, 5).map((date, i) => {
    const d = new Date(date + 'T12:00:00')
    return {
      key: date,
      day: dayNames[d.getDay()],
      high: Math.round(daily.temperature_2m_max[i]),
      low: Math.round(daily.temperature_2m_min[i]),
      code: daily.weather_code[i],
      isToday: i === 0,
    }
  })

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
      {days.map(({ key, day, high, low, code, isToday }) => (
        <div
          key={key}
          className={`flex-shrink-0 flex flex-col items-center gap-1.5 rounded-xl px-3 py-2.5 min-w-[64px] transition-all duration-[350ms] ${
            isToday
              ? 'bg-[var(--color-cream)] border border-[rgba(92,122,94,0.2)]'
              : 'bg-transparent'
          }`}
          style={isToday ? { boxShadow: 'var(--shadow-card)', transform: 'translateY(-2px)' } : {}}
        >
          <span className="text-xs uppercase tracking-wide text-[var(--color-text-soft)]"
                style={{ fontFamily: 'var(--font-body)' }}>
            {isToday ? 'today' : day}
          </span>
          {weatherIconForCode(code, 28)}
          <div className="text-center">
            <span className="text-sm font-normal text-[var(--color-forest)]">{high}°</span>
            <span className="text-xs text-[var(--color-text-soft)] ml-1">{low}°</span>
          </div>
        </div>
      ))}
    </div>
  )
}
