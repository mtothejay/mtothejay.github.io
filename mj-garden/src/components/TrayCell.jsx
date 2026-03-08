import plantsData from '../data/plants.json'

function getCellState(cellData, plant) {
  if (!cellData?.plantKey) return 'empty'
  if (!cellData.sownDate) return 'assigned'
  if (cellData.sproutedDate) return 'sprouted'

  // Check germination window
  if (plant && cellData.sownDate) {
    const sownDate = new Date(cellData.sownDate)
    const today = new Date()
    const daysSinceSown = Math.floor((today - sownDate) / (1000 * 60 * 60 * 24))
    const { min, max } = plant.germinationDays
    if (daysSinceSown >= min && daysSinceSown <= max + 5) return 'germinating'
  }

  return 'sown'
}

function getZoneClass(zone) {
  switch (zone) {
    case 'heat': return 'bg-[rgba(196,113,74,0.08)]'
    case 'cool': return 'bg-[rgba(138,155,173,0.08)]'
    default: return 'bg-[var(--color-linen)]'
  }
}

export default function TrayCell({ cellId, cellData, zone, onTap }) {
  const plant = cellData?.plantKey
    ? plantsData.find(p => p.plantKey === cellData.plantKey)
    : null
  const state = getCellState(cellData, plant)

  const stateStyles = {
    empty: 'border-[rgba(92,122,94,0.1)]',
    assigned: 'border-[rgba(92,122,94,0.2)] bg-[rgba(92,122,94,0.05)]',
    sown: 'border-[var(--color-sage)] bg-[rgba(92,122,94,0.12)]',
    germinating: 'border-[var(--color-sage)] bg-[rgba(92,122,94,0.15)] animate-pulse',
    sprouted: 'border-[var(--color-forest)] bg-[rgba(45,74,47,0.15)]',
  }

  return (
    <button
      onClick={() => onTap?.(cellId)}
      className={`aspect-square rounded-md border transition-all duration-[350ms] active:scale-95 flex items-center justify-center ${getZoneClass(zone)} ${stateStyles[state]}`}
    >
      {state === 'sown' && (
        <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-sage)]" />
      )}
      {state === 'germinating' && (
        <div className="w-2 h-2 rounded-full bg-[var(--color-sage)]" />
      )}
      {state === 'sprouted' && (
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--color-forest)" strokeWidth="1.2" strokeLinecap="round">
          <path d="M6 11V5" />
          <path d="M6 7c-2-.5-3-2-2-3.5 1 0 2 1 2 3.5z" fill="var(--color-forest)" fillOpacity="0.2" />
          <path d="M6 5.5c2-.5 3-2 2-3.5-1 0-2 1-2 3.5z" fill="var(--color-forest)" fillOpacity="0.2" />
        </svg>
      )}
    </button>
  )
}
