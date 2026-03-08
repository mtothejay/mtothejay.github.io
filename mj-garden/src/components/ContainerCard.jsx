import plantsData from '../data/plants.json'
import soilMixesData from '../data/soilMixes.json'
import LocationToggle from './LocationToggle'
import WateringButton from './WateringButton'

export default function ContainerCard({ container, containerState, weatherMode, onWater, onLocationChange, onClose }) {
  const plants = container.plants
    .map(key => plantsData.find(p => p.plantKey === key))
    .filter(Boolean)

  const mix = soilMixesData.mixes.find(m => m.mixId === container.soilMix)
  const cadence = container.wateringCadence[weatherMode]
  const wateredDates = containerState?.wateredDates || []

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-50 bg-black/20" onClick={onClose} />

      {/* Drawer */}
      <div
        className="fixed bottom-0 left-0 right-0 z-50 bg-[var(--color-cream)] rounded-t-[20px] max-h-[75vh] overflow-y-auto"
        style={{ boxShadow: '0 -4px 24px rgba(44, 36, 22, 0.12)', paddingBottom: 'env(safe-area-inset-bottom, 20px)' }}
      >
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-2">
          <div className="w-10 h-1 rounded-full bg-[var(--color-alt)]" />
        </div>

        <div className="px-6 pb-6 space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl text-[var(--color-forest)]" style={{ fontFamily: 'var(--font-display)' }}>
                {container.emoji} {container.name}
              </h2>
              <p className="text-xs text-[var(--color-text-soft)]">{container.potSize}</p>
            </div>
            <WateringButton
              containerId={container.containerId}
              wateredDates={wateredDates}
              onWater={onWater}
            />
          </div>

          {/* Description */}
          <p className="text-sm text-[var(--color-text)]" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
            {container.description}
          </p>

          {/* Plants */}
          <div>
            <p className="text-xs text-[var(--color-text-soft)] mb-2">plants</p>
            <div className="flex flex-wrap gap-1.5">
              {plants.map(p => (
                <span key={p.plantKey}
                      className="px-2.5 py-0.5 rounded-full bg-[var(--color-linen)] text-xs text-[var(--color-text)]"
                      style={{ fontFamily: 'var(--font-hand)', fontSize: '14px' }}>
                  {p.commonName}
                </span>
              ))}
            </div>
          </div>

          {/* Watering cadence */}
          <div className="flex justify-between items-center text-sm">
            <span className="text-[var(--color-text-soft)]">watering ({weatherMode})</span>
            <span style={{ fontFamily: 'var(--font-hand)', fontSize: '16px' }}>
              every {cadence} day{cadence > 1 ? 's' : ''}
            </span>
          </div>

          {/* Soil mix */}
          {mix && (
            <div className="flex justify-between items-center text-sm">
              <span className="text-[var(--color-text-soft)]">soil</span>
              <span>Mix {mix.mixId} — {mix.name}</span>
            </div>
          )}

          {/* Location */}
          <div>
            <p className="text-xs text-[var(--color-text-soft)] mb-1.5">location</p>
            <LocationToggle
              value={containerState?.location || container.location}
              onChange={(loc) => onLocationChange?.(container.containerId, loc)}
            />
          </div>
        </div>
      </div>
    </>
  )
}
