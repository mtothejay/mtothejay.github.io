import { useState, useMemo } from 'react'
import plantsData from '../../data/plants.json'
import StampCard from '../../components/StampCard'
import PlantDetail from '../../components/PlantDetail'

const filters = ['all', 'herb', 'flower', 'medicinal', 'edible', 'direct-sow']

export default function PlantsPage() {
  const [activeFilters, setActiveFilters] = useState(['all'])
  const [selectedPlant, setSelectedPlant] = useState(null)

  function toggleFilter(f) {
    if (f === 'all') {
      setActiveFilters(['all'])
      return
    }
    setActiveFilters(prev => {
      const without = prev.filter(x => x !== 'all' && x !== f)
      if (prev.includes(f)) {
        return without.length === 0 ? ['all'] : without
      }
      return [...without, f]
    })
  }

  const filtered = useMemo(() => {
    if (activeFilters.includes('all')) return plantsData
    return plantsData.filter(p => {
      if (activeFilters.includes('direct-sow') && p.startWeek === 'direct-sow') return true
      return p.types.some(t => activeFilters.includes(t))
    })
  }, [activeFilters])

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-2xl text-[var(--color-forest)]" style={{ fontFamily: 'var(--font-display)' }}>
          the plants
        </h1>
        <p className="text-[var(--color-text-soft)] mt-0.5" style={{ fontFamily: 'var(--font-hand)', fontSize: '17px' }}>
          {filtered.length} {filtered.length === plantsData.length ? 'varieties' : `of ${plantsData.length}`} for the 2026 season
        </p>
      </header>

      {/* Filter pills */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 -mx-1 px-1">
        {filters.map(f => (
          <button
            key={f}
            onClick={() => toggleFilter(f)}
            className={`flex-shrink-0 px-3 py-1 rounded-full text-xs transition-all duration-[350ms] ${
              activeFilters.includes(f)
                ? 'bg-[var(--color-sage)] text-white'
                : 'bg-[var(--color-cream)] text-[var(--color-text-soft)] border border-[rgba(92,122,94,0.15)]'
            }`}
            style={{ fontFamily: 'var(--font-hand)', fontSize: '14px' }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Stamp card grid */}
      <div className="grid grid-cols-2 gap-3">
        {filtered.map(plant => (
          <StampCard
            key={plant.plantKey}
            plant={plant}
            onTap={setSelectedPlant}
          />
        ))}
      </div>

      {/* Plant detail */}
      {selectedPlant && (
        <PlantDetail
          plantKey={selectedPlant}
          onClose={() => setSelectedPlant(null)}
        />
      )}
    </div>
  )
}
