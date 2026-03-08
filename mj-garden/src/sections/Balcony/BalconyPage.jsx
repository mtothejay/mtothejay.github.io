import { useState } from 'react'
import useGardenState from '../../hooks/useGardenState'
import containersData from '../../data/containers.json'
import BalconyMap from '../../components/BalconyMap'
import ContainerCard from '../../components/ContainerCard'
import WeatherModeToggle from '../../components/WeatherModeToggle'

export default function BalconyPage() {
  const { state, waterContainer, updateContainer, setWeatherMode } = useGardenState()
  const [selectedContainer, setSelectedContainer] = useState(null)

  const container = selectedContainer
    ? containersData.find(c => c.containerId === selectedContainer)
    : null

  function handleLocationChange(containerId, location) {
    updateContainer(containerId, { location })
  }

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-2xl text-[var(--color-forest)]" style={{ fontFamily: 'var(--font-display)' }}>
          the balcony
        </h1>
      </header>

      {/* Weather mode */}
      <div>
        <p className="text-xs text-[var(--color-text-soft)] mb-1.5">watering mode</p>
        <WeatherModeToggle
          value={state.weatherMode}
          onChange={setWeatherMode}
        />
      </div>

      {/* Map */}
      <BalconyMap
        containerStates={state.containers}
        onContainerTap={setSelectedContainer}
      />

      {/* Container list */}
      <div className="space-y-2">
        {containersData.map(c => {
          const cState = state.containers[c.containerId] || {}
          const wateredToday = (cState.wateredDates || []).includes(new Date().toISOString().split('T')[0])
          const cadence = c.wateringCadence[state.weatherMode]

          return (
            <button
              key={c.containerId}
              onClick={() => setSelectedContainer(c.containerId)}
              className="w-full flex items-center gap-3 rounded-[var(--radius-card)] bg-[var(--color-cream)] border border-[rgba(92,122,94,0.15)] px-4 py-3 text-left transition-all duration-[350ms] active:scale-[0.99]"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <span className="text-xl">{c.emoji}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-[var(--color-forest)] truncate" style={{ fontFamily: 'var(--font-display)' }}>
                  {c.name}
                </p>
                <p className="text-xs text-[var(--color-text-soft)]" style={{ fontFamily: 'var(--font-hand)' }}>
                  every {cadence}d · {c.plants.length} plants
                </p>
              </div>
              {wateredToday && (
                <span className="text-xs text-[var(--color-sage)]" style={{ fontFamily: 'var(--font-hand)' }}>
                  watered
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* Container detail drawer */}
      {container && (
        <ContainerCard
          container={container}
          containerState={state.containers[container.containerId]}
          weatherMode={state.weatherMode}
          onWater={waterContainer}
          onLocationChange={handleLocationChange}
          onClose={() => setSelectedContainer(null)}
        />
      )}
    </div>
  )
}
