import TrayCell from './TrayCell'
import trayData from '../data/trays.json'
import plantsData from '../data/plants.json'

function generateCellId(trayId, row, col) {
  const rowLetter = String.fromCharCode(64 + row) // A=1, B=2...
  return `${trayId}-${rowLetter}${col}`
}

function getCellZone(trayId, row) {
  const tray = trayData.trays.find(t => t.trayId === trayId)
  if (!tray) return 'light'
  for (const [zoneName, zoneInfo] of Object.entries(tray.zones)) {
    if (zoneInfo.rows.includes(row)) return zoneName
  }
  return 'light'
}

function getDefaultPlantForCell(trayId, cellId) {
  const tray = trayData.trays.find(t => t.trayId === trayId)
  if (!tray) return null

  for (const assignment of tray.defaultAssignments) {
    const [rangeStart, rangeEnd] = assignment.cellRange.split(':')
    const startRow = rangeStart.split('-')[1][0]
    const startCol = parseInt(rangeStart.split('-')[1].slice(1))
    const endRow = rangeEnd.split('-')[1][0]
    const endCol = parseInt(rangeEnd.split('-')[1].slice(1))

    const cellRow = cellId.split('-')[1][0]
    const cellCol = parseInt(cellId.split('-')[1].slice(1))

    if (cellRow >= startRow && cellRow <= endRow && cellCol >= startCol && cellCol <= endCol) {
      return assignment.plantKey
    }
  }
  return null
}

export default function TrayGrid({ trayId, trayCells, onCellTap }) {
  const tray = trayData.trays.find(t => t.trayId === trayId)
  if (!tray) return null

  const { rows, cols } = tray

  // Count stats
  let sownCount = 0
  let sproutedCount = 0
  let totalAssigned = 0

  const cells = []
  for (let r = 1; r <= rows; r++) {
    for (let c = 1; c <= cols; c++) {
      const cellId = generateCellId(trayId, r, c)
      const cellData = trayCells[cellId] || {}
      const defaultPlant = getDefaultPlantForCell(trayId, cellId)

      const mergedData = {
        plantKey: cellData.plantKey || defaultPlant,
        sownDate: cellData.sownDate || null,
        sproutedDate: cellData.sproutedDate || null,
        location: cellData.location || 'inside',
        ...cellData,
      }

      if (mergedData.plantKey) totalAssigned++
      if (mergedData.sownDate) sownCount++
      if (mergedData.sproutedDate) sproutedCount++

      cells.push({
        cellId,
        data: mergedData,
        zone: getCellZone(trayId, r),
      })
    }
  }

  const waitingCount = sownCount - sproutedCount

  return (
    <div>
      {/* Summary */}
      <p className="mb-3 text-[var(--color-text-soft)]" style={{ fontFamily: 'var(--font-hand)', fontSize: '17px' }}>
        {sownCount} of {totalAssigned} sown
        {sproutedCount > 0 && ` · ${sproutedCount} sprouted`}
        {waitingCount > 0 && ` · ${waitingCount} waiting`}
      </p>

      {/* Zone legend */}
      <div className="flex gap-3 mb-3 text-xs text-[var(--color-text-soft)]">
        {trayId === '72' && (
          <>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-sm bg-[rgba(196,113,74,0.12)]" /> heat pad
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-sm bg-[var(--color-linen)]" /> light
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-sm bg-[rgba(138,155,173,0.12)]" /> cool
            </span>
          </>
        )}
        {trayId === '16' && (
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-sm bg-[rgba(138,155,173,0.12)]" /> cool zone (no heat pad)
          </span>
        )}
      </div>

      {/* Grid */}
      <div
        className="grid gap-1.5 rounded-[var(--radius-card)] bg-[var(--color-cream)] border border-[rgba(92,122,94,0.2)] p-3"
        style={{
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          boxShadow: 'var(--shadow-card)',
        }}
      >
        {cells.map(({ cellId, data, zone }) => (
          <TrayCell
            key={cellId}
            cellId={cellId}
            cellData={data}
            zone={zone}
            onTap={onCellTap}
          />
        ))}
      </div>
    </div>
  )
}
