import { PlantIcon } from '../illustrations/PlantIcons'
import plantsData from '../data/plants.json'
import containersData from '../data/containers.json'

export default function PlantDetail({ plantKey, onClose }) {
  const plant = plantsData.find(p => p.plantKey === plantKey)
  if (!plant) return null

  const containers = containersData.filter(c => plant.containers.includes(c.containerId))
  const companions = plant.companionsWith
    .map(key => plantsData.find(p => p.plantKey === key))
    .filter(Boolean)
  const avoids = plant.avoids
    .map(key => plantsData.find(p => p.plantKey === key))
    .filter(Boolean)

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-50 bg-black/20" onClick={onClose} />

      {/* Full screen panel */}
      <div
        className="fixed inset-0 z-50 bg-[var(--color-cream)] overflow-y-auto"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 20px)' }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="fixed top-4 right-4 z-50 w-10 h-10 rounded-full bg-[var(--color-linen)] flex items-center justify-center text-[var(--color-text-soft)]"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <line x1="5" y1="5" x2="15" y2="15" />
            <line x1="15" y1="5" x2="5" y2="15" />
          </svg>
        </button>

        <div className="max-w-[480px] mx-auto px-6 py-8 space-y-6">
          {/* Icon + Name */}
          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-3 flex items-center justify-center">
              <PlantIcon plantKey={plantKey} size={64} />
            </div>
            <h1 className="text-2xl text-[var(--color-forest)]" style={{ fontFamily: 'var(--font-display)' }}>
              {plant.commonName}
            </h1>
            <p className="text-sm italic text-[var(--color-text-soft)]">{plant.latinName}</p>
            <div className="flex justify-center gap-1.5 mt-2">
              {plant.types.map(t => (
                <span key={t} className="px-2 py-0.5 rounded-full text-xs bg-[var(--color-linen)] text-[var(--color-text-soft)]">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Safety note (Valerian) */}
          {plant.safetyNote && (
            <div className="rounded-[var(--radius-card)] bg-[var(--color-amber)] border border-[var(--color-terra)] px-4 py-3">
              <p className="text-sm text-[var(--color-text)] font-normal">
                {plant.safetyNote}
              </p>
            </div>
          )}

          {/* Growing notes */}
          <div>
            <h3 className="text-sm text-[var(--color-sage)] mb-1" style={{ fontFamily: 'var(--font-hand)', fontSize: '16px' }}>
              growing notes
            </h3>
            <p className="text-sm text-[var(--color-text)]">{plant.growingNotes}</p>
          </div>

          {/* Germination */}
          <div className="rounded-[var(--radius-card)] bg-[var(--color-linen)] p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[var(--color-text-soft)]">germination</span>
              <span>{plant.germinationDays.min}–{plant.germinationDays.max} days</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--color-text-soft)]">temperature</span>
              <span>{plant.germinationTemp}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--color-text-soft)]">zone</span>
              <span>{plant.sowingZone}</span>
            </div>
            {plant.pretreatment && (
              <div className="pt-1 border-t border-[rgba(92,122,94,0.1)]">
                <p className="text-[var(--color-terra)]">{plant.pretreatment}</p>
              </div>
            )}
          </div>

          {/* Harvest */}
          <div>
            <h3 className="text-sm text-[var(--color-sage)] mb-1" style={{ fontFamily: 'var(--font-hand)', fontSize: '16px' }}>
              harvest
            </h3>
            <p className="text-sm text-[var(--color-text)]">{plant.harvestMethod}</p>
          </div>

          {/* Medicinal */}
          {plant.medicinalProperties && (
            <div>
              <h3 className="text-sm text-[var(--color-sage)] mb-1" style={{ fontFamily: 'var(--font-hand)', fontSize: '16px' }}>
                medicinal properties
              </h3>
              <p className="text-sm text-[var(--color-text)]">{plant.medicinalProperties}</p>
            </div>
          )}

          {/* Companions */}
          {companions.length > 0 && (
            <div>
              <h3 className="text-sm text-[var(--color-sage)] mb-1" style={{ fontFamily: 'var(--font-hand)', fontSize: '16px' }}>
                grows well with
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {companions.map(c => (
                  <span key={c.plantKey} className="px-2 py-0.5 rounded-full text-xs bg-[rgba(92,122,94,0.1)] text-[var(--color-sage)]">
                    {c.commonName}
                  </span>
                ))}
              </div>
            </div>
          )}

          {avoids.length > 0 && (
            <div>
              <h3 className="text-sm text-[var(--color-terra)] mb-1" style={{ fontFamily: 'var(--font-hand)', fontSize: '16px' }}>
                keep away from
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {avoids.map(a => (
                  <span key={a.plantKey} className="px-2 py-0.5 rounded-full text-xs bg-[rgba(196,113,74,0.1)] text-[var(--color-terra)]">
                    {a.commonName}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Containers */}
          {containers.length > 0 && (
            <div>
              <h3 className="text-sm text-[var(--color-sage)] mb-1" style={{ fontFamily: 'var(--font-hand)', fontSize: '16px' }}>
                containers
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {containers.map(c => (
                  <span key={c.containerId} className="px-2 py-0.5 rounded-full text-xs bg-[var(--color-linen)] text-[var(--color-text)]">
                    {c.emoji} {c.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
