import { useState } from 'react'
import useGardenState from '../../hooks/useGardenState'
import checklistData from '../../data/checklist.json'
import soilMixesData from '../../data/soilMixes.json'
import MonthCard from '../../components/MonthCard'
import SoilMixCard from '../../components/SoilMixCard'
import BagCalculator from '../../components/BagCalculator'
import { exportJSON } from '../../store/gardenStore'

export default function SeasonPage() {
  const { state, toggleChecklistItem } = useGardenState()
  const [showSoil, setShowSoil] = useState(false)

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl text-[var(--color-forest)]" style={{ fontFamily: 'var(--font-display)' }}>
          the season
        </h1>
        <p className="text-[var(--color-text-soft)] mt-0.5" style={{ fontFamily: 'var(--font-hand)', fontSize: '17px' }}>
          march through october, one month at a time
        </p>
      </header>

      {/* Month cards */}
      {checklistData.months.map(monthData => (
        <MonthCard
          key={monthData.month}
          monthData={monthData}
          checklistState={state.checklist}
          onToggleTask={toggleChecklistItem}
        />
      ))}

      {/* Soil & Supplies section */}
      <div className="pt-4">
        <button
          onClick={() => setShowSoil(!showSoil)}
          className="w-full text-left"
        >
          <h2 className="text-xl text-[var(--color-forest)] flex items-center gap-2"
              style={{ fontFamily: 'var(--font-display)' }}>
            soil & supplies
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="var(--color-sage)" strokeWidth="1.5" strokeLinecap="round"
                 className={`transition-transform duration-300 ${showSoil ? 'rotate-90' : ''}`}>
              <path d="M6 4l4 4-4 4" />
            </svg>
          </h2>
          <p className="text-[var(--color-text-soft)] mt-0.5" style={{ fontFamily: 'var(--font-hand)', fontSize: '16px' }}>
            7 soil recipes · ~$176 CAD total
          </p>
        </button>

        {showSoil && (
          <div className="space-y-3 mt-4">
            {soilMixesData.mixes.map(mix => (
              <SoilMixCard key={mix.mixId} mix={mix} />
            ))}
            <BagCalculator />
          </div>
        )}
      </div>

      {/* Export */}
      <div className="pt-4 pb-8">
        <button
          onClick={exportJSON}
          className="w-full py-3 rounded-full bg-[var(--color-linen)] border border-[rgba(92,122,94,0.2)] text-sm text-[var(--color-text-soft)] transition-all duration-[350ms] active:scale-[0.98]"
          style={{ fontFamily: 'var(--font-hand)', fontSize: '16px' }}
        >
          export garden data as JSON backup
        </button>
      </div>
    </div>
  )
}
