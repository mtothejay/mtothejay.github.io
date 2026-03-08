import { useState } from 'react'

export default function WateringButton({ containerId, wateredDates = [], onWater }) {
  const [animating, setAnimating] = useState(false)
  const today = new Date().toISOString().split('T')[0]
  const wateredToday = wateredDates.includes(today)

  const lastWatered = wateredDates[wateredDates.length - 1]
  let lastWateredLabel = null
  if (lastWatered) {
    const diff = Math.floor((new Date(today) - new Date(lastWatered)) / (1000 * 60 * 60 * 24))
    if (diff === 0) lastWateredLabel = 'watered today'
    else if (diff === 1) lastWateredLabel = 'watered yesterday'
    else lastWateredLabel = `watered ${diff} days ago`
  }

  function handleTap() {
    if (wateredToday) return
    setAnimating(true)
    onWater?.(containerId)
    setTimeout(() => setAnimating(false), 800)
  }

  return (
    <div className="flex flex-col items-center gap-1.5">
      <button
        onClick={handleTap}
        disabled={wateredToday}
        className={`relative w-14 h-14 rounded-full border-2 transition-all duration-500 active:scale-[0.96] overflow-hidden ${
          wateredToday
            ? 'border-[var(--color-sage)] bg-[var(--color-sage)]'
            : 'border-[var(--color-sage)] bg-[var(--color-cream)]'
        }`}
      >
        {/* Watercolour wash animation */}
        {animating && (
          <div className="absolute inset-0 rounded-full animate-ping bg-[var(--color-sage)] opacity-20" />
        )}

        {/* Droplet icon */}
        <svg width="24" height="24" viewBox="0 0 24 24" className="mx-auto" fill="none" strokeWidth="1.5" strokeLinecap="round">
          <path
            d="M12 3C12 3 5 11 5 15.5C5 19.1 8.1 22 12 22C15.9 22 19 19.1 19 15.5C19 11 12 3 12 3Z"
            stroke={wateredToday ? 'white' : 'var(--color-sage)'}
            fill={wateredToday ? 'rgba(255,255,255,0.3)' : 'none'}
          />
        </svg>
      </button>
      {lastWateredLabel && (
        <p className="text-xs text-[var(--color-text-soft)]" style={{ fontFamily: 'var(--font-hand)', fontSize: '13px' }}>
          {lastWateredLabel}
        </p>
      )}
    </div>
  )
}
