import { useState } from 'react'
import plantsData from '../data/plants.json'
import LocationToggle from './LocationToggle'

export default function GerminationDrawer({ cellId, cellData, onClose, onUpdate }) {
  const plant = cellData?.plantKey
    ? plantsData.find(p => p.plantKey === cellData.plantKey)
    : null
  const [isClosing, setIsClosing] = useState(false)

  function handleClose() {
    setIsClosing(true)
    setTimeout(onClose, 300)
  }

  function handleSow() {
    const today = new Date().toISOString().split('T')[0]
    onUpdate(cellId, { sownDate: today })
  }

  function handleSprout() {
    const today = new Date().toISOString().split('T')[0]
    onUpdate(cellId, { sproutedDate: today })
  }

  function handleLocationChange(location) {
    onUpdate(cellId, { location })
  }

  // Calculate expected sprout window
  let sproutWindow = null
  if (plant && cellData?.sownDate) {
    const sownDate = new Date(cellData.sownDate)
    const minDate = new Date(sownDate)
    minDate.setDate(minDate.getDate() + plant.germinationDays.min)
    const maxDate = new Date(sownDate)
    maxDate.setDate(maxDate.getDate() + plant.germinationDays.max)
    const fmt = (d) => d.toLocaleDateString('en-CA', { month: 'short', day: 'numeric' })
    sproutWindow = `${fmt(minDate)}–${fmt(maxDate)}`
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-50 bg-black/20 transition-opacity duration-300 ${isClosing ? 'opacity-0' : 'opacity-100'}`}
        onClick={handleClose}
      />

      {/* Drawer */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-50 bg-[var(--color-cream)] rounded-t-[20px] max-h-[70vh] overflow-y-auto transition-transform duration-300 ${
          isClosing ? 'translate-y-full' : 'translate-y-0'
        }`}
        style={{ boxShadow: '0 -4px 24px rgba(44, 36, 22, 0.12)', paddingBottom: 'env(safe-area-inset-bottom, 20px)' }}
      >
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-2">
          <div className="w-10 h-1 rounded-full bg-[var(--color-alt)]" />
        </div>

        <div className="px-6 pb-6 space-y-4">
          {/* Cell ID */}
          <p className="text-xs text-[var(--color-text-soft)]">{cellId}</p>

          {plant ? (
            <>
              {/* Plant name */}
              <div>
                <h2 className="text-xl text-[var(--color-forest)]" style={{ fontFamily: 'var(--font-display)' }}>
                  {plant.commonName}
                </h2>
                <p className="text-sm italic text-[var(--color-text-soft)]">{plant.latinName}</p>
              </div>

              {/* Germination info */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[var(--color-text-soft)]">germination</span>
                  <span>{plant.germinationDays.min}–{plant.germinationDays.max} days at {plant.germinationTemp}</span>
                </div>
                {plant.pretreatment && (
                  <div className="rounded-lg bg-[var(--color-amber)] px-3 py-2 text-sm">
                    {plant.pretreatment}
                  </div>
                )}
              </div>

              {/* Sow date */}
              {cellData?.sownDate ? (
                <div className="space-y-1">
                  <p className="text-sm text-[var(--color-text-soft)]">
                    sown <span className="text-[var(--color-text)]">{cellData.sownDate}</span>
                  </p>
                  {sproutWindow && !cellData.sproutedDate && (
                    <p style={{ fontFamily: 'var(--font-hand)', fontSize: '16px' }} className="text-[var(--color-sage)]">
                      sprouts expected {sproutWindow}
                    </p>
                  )}
                  {cellData.sproutedDate && (
                    <p style={{ fontFamily: 'var(--font-hand)', fontSize: '16px' }} className="text-[var(--color-forest)]">
                      sprouted {cellData.sproutedDate}
                    </p>
                  )}
                </div>
              ) : (
                <p style={{ fontFamily: 'var(--font-hand)', fontSize: '16px' }} className="text-[var(--color-text-soft)]">
                  tap to log sow date
                </p>
              )}

              {/* Location */}
              <div>
                <p className="text-xs text-[var(--color-text-soft)] mb-1.5">location</p>
                <LocationToggle
                  value={cellData?.location || 'inside'}
                  onChange={handleLocationChange}
                />
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                {!cellData?.sownDate && (
                  <button
                    onClick={handleSow}
                    className="flex-1 py-2.5 rounded-full bg-[var(--color-terra)] text-white text-sm transition-all duration-[350ms] active:scale-[0.98]"
                    style={{ fontFamily: 'var(--font-hand)', fontSize: '18px' }}
                  >
                    mark as sown
                  </button>
                )}
                {cellData?.sownDate && !cellData?.sproutedDate && (
                  <button
                    onClick={handleSprout}
                    className="flex-1 py-2.5 rounded-full bg-[var(--color-forest)] text-white text-sm transition-all duration-[350ms] active:scale-[0.98]"
                    style={{ fontFamily: 'var(--font-hand)', fontSize: '18px' }}
                  >
                    mark as sprouted
                  </button>
                )}
              </div>
            </>
          ) : (
            <p style={{ fontFamily: 'var(--font-hand)', fontSize: '18px' }} className="text-[var(--color-text-soft)] py-4">
              empty cell — nothing assigned here yet
            </p>
          )}
        </div>
      </div>
    </>
  )
}
