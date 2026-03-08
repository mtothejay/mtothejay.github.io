import useWeather from '../../hooks/useWeather'
import useGardenState from '../../hooks/useGardenState'
import WeatherCard from '../../components/WeatherCard'
import ForecastStrip from '../../components/ForecastStrip'
import NudgeCard from '../../components/NudgeCard'
import CountdownBadge from '../../components/CountdownBadge'
import checklistData from '../../data/checklist.json'

function getGardenNote() {
  const now = new Date()
  const month = now.getMonth() // 0-indexed
  const monthNames = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december']
  const currentMonth = monthNames[month]
  const monthData = checklistData.months.find(m => m.month === currentMonth)
  return monthData?.narrative || 'the garden is resting — spring will come again.'
}

// Botanical sprig divider
function SprigDivider() {
  return (
    <div className="flex justify-center py-2 opacity-30">
      <svg width="60" height="20" viewBox="0 0 60 20" fill="none" stroke="var(--color-sage)" strokeWidth="1.2" strokeLinecap="round">
        <path d="M10 17C15 10 20 8 30 10C40 8 45 10 50 17" />
        <path d="M25 10C23 5 20 3 18 2" />
        <path d="M35 10C37 5 40 3 42 2" />
        <path d="M30 10V3" />
        <circle cx="30" cy="2" r="1.5" fill="var(--color-sage)" fillOpacity="0.2" />
        <path d="M22 7C20 4 17 4 16 5" />
        <path d="M38 7C40 4 43 4 44 5" />
      </svg>
    </div>
  )
}

export default function TodayPage() {
  const { state, setWeatherCache } = useGardenState()
  const { current, daily, loading, error, lastFetched, description, editorialLine, nudges } = useWeather(
    state.weatherCache,
    setWeatherCache
  )

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-2xl text-[var(--color-forest)]" style={{ fontFamily: 'var(--font-display)' }}>
          today in the garden
        </h1>
      </header>

      {/* Weather */}
      <WeatherCard
        current={current}
        description={description}
        editorialLine={editorialLine}
        loading={loading}
        error={error}
        lastFetched={lastFetched}
      />

      {/* 5-day forecast */}
      <ForecastStrip daily={daily} />

      <SprigDivider />

      {/* Garden note */}
      <div className="px-1">
        <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic' }}
           className="text-[var(--color-text)] text-[15px] leading-relaxed">
          {getGardenNote()}
        </p>
      </div>

      {/* Countdown */}
      <CountdownBadge />

      {/* Nudges */}
      {nudges.length > 0 && (
        <div className="space-y-3">
          {nudges.map((text, i) => (
            <NudgeCard key={i} text={text} />
          ))}
        </div>
      )}
    </div>
  )
}
