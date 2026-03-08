import { useState } from 'react'
import useGardenState from '../../hooks/useGardenState'
import TrayGrid from '../../components/TrayGrid'
import GerminationDrawer from '../../components/GerminationDrawer'

export default function TraysPage() {
  const { state, updateTrayCell } = useGardenState()
  const [activeTray, setActiveTray] = useState('72')
  const [selectedCell, setSelectedCell] = useState(null)

  function handleCellTap(cellId) {
    setSelectedCell(cellId)
  }

  function handleUpdate(cellId, updates) {
    updateTrayCell(cellId, updates)
  }

  const cellData = selectedCell ? (state.trays[selectedCell] || {}) : null

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-2xl text-[var(--color-forest)]" style={{ fontFamily: 'var(--font-display)' }}>
          the seedling trays
        </h1>
      </header>

      {/* Tray selector pills */}
      <div className="flex gap-2">
        {['72', '16'].map((id) => (
          <button
            key={id}
            onClick={() => setActiveTray(id)}
            className={`px-4 py-1.5 rounded-full text-sm transition-all duration-[350ms] ${
              activeTray === id
                ? 'bg-[var(--color-sage)] text-white'
                : 'bg-[var(--color-cream)] text-[var(--color-text-soft)] border border-[rgba(92,122,94,0.2)]'
            }`}
            style={{ fontFamily: 'var(--font-hand)', fontSize: '16px' }}
          >
            {id}-cell tray
          </button>
        ))}
      </div>

      {/* Tray grid */}
      <TrayGrid
        trayId={activeTray}
        trayCells={state.trays}
        onCellTap={handleCellTap}
      />

      {/* Germination drawer */}
      {selectedCell && (
        <GerminationDrawer
          cellId={selectedCell}
          cellData={{
            ...(state.trays[selectedCell] || {}),
            plantKey: state.trays[selectedCell]?.plantKey || getDefaultPlant(selectedCell),
          }}
          onClose={() => setSelectedCell(null)}
          onUpdate={handleUpdate}
        />
      )}
    </div>
  )
}

// Helper to get default plant from tray assignments
import trayData from '../../data/trays.json'

function getDefaultPlant(cellId) {
  const trayId = cellId.split('-')[0]
  const tray = trayData.trays.find(t => t.trayId === trayId)
  if (!tray) return null

  for (const assignment of tray.defaultAssignments) {
    const [rangeStart, rangeEnd] = assignment.cellRange.split(':')
    const startRow = rangeStart.split('-')[1][0]
    const startCol = parseInt(rangeStart.split('-')[1].slice(1))
    const endRow = rangeEnd.split('-')[1][0]
    const endCol = parseInt(rangeEnd.split('-')[1].slice(1))

    const parts = cellId.split('-')
    const cellRow = parts[1][0]
    const cellCol = parseInt(parts[1].slice(1))

    if (cellRow >= startRow && cellRow <= endRow && cellCol >= startCol && cellCol <= endCol) {
      return assignment.plantKey
    }
  }
  return null
}
