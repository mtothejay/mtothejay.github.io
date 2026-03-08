import { PlantIcon } from '../illustrations/PlantIcons'

// Scalloped stamp border SVG path
function ScallopedBorder() {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 130" preserveAspectRatio="none">
      <path
        d="M5 8 Q8 3, 15 5 Q20 2, 25 5 Q30 2, 35 5 Q40 2, 45 5 Q50 2, 55 5 Q60 2, 65 5 Q70 2, 75 5 Q78 2, 82 5 Q86 2, 90 5 Q95 3, 95 8 Q98 13, 95 18 Q98 23, 95 28 Q98 33, 95 38 Q98 43, 95 48 Q98 53, 95 58 Q98 63, 95 68 Q98 73, 95 78 Q98 83, 95 88 Q98 93, 95 98 Q98 103, 95 108 Q98 113, 95 118 Q98 123, 95 125 Q92 128, 85 125 Q80 128, 75 125 Q70 128, 65 125 Q60 128, 55 125 Q50 128, 45 125 Q40 128, 35 125 Q30 128, 25 125 Q20 128, 15 125 Q8 128, 5 125 Q2 123, 5 118 Q2 113, 5 108 Q2 103, 5 98 Q2 93, 5 88 Q2 83, 5 78 Q2 73, 5 68 Q2 63, 5 58 Q2 53, 5 48 Q2 43, 5 38 Q2 33, 5 28 Q2 23, 5 18 Q2 13, 5 8Z"
        fill="none"
        stroke="var(--color-sage)"
        strokeWidth="0.8"
        opacity="0.4"
      />
    </svg>
  )
}

function getZoneLabel(zone) {
  switch (zone) {
    case 'heat': return 'heat pad'
    case 'cool': return 'cool'
    case 'dark': return 'dark'
    case 'light': return 'light'
    default: return zone
  }
}

function getZoneColor(zone) {
  switch (zone) {
    case 'heat': return 'var(--color-terra)'
    case 'cool': return 'var(--color-cool)'
    case 'dark': return 'var(--color-text-soft)'
    default: return 'var(--color-sage)'
  }
}

export default function StampCard({ plant, onTap }) {
  return (
    <button
      onClick={() => onTap?.(plant.plantKey)}
      className="relative rounded-[var(--radius-card)] bg-[var(--color-cream)] p-4 text-center transition-all duration-[350ms] active:scale-[0.97]"
      style={{ boxShadow: 'var(--shadow-card)' }}
    >
      <ScallopedBorder />

      {/* Plant illustration */}
      <div className="w-16 h-16 mx-auto mb-2 flex items-center justify-center">
        <PlantIcon plantKey={plant.plantKey} size={48} />
      </div>

      {/* Name */}
      <p className="text-sm text-[var(--color-forest)] leading-tight" style={{ fontFamily: 'var(--font-display)' }}>
        {plant.commonName}
      </p>
      <p className="text-[10px] italic text-[var(--color-text-soft)] mt-0.5 truncate">
        {plant.latinName}
      </p>

      {/* Type pills */}
      <div className="flex flex-wrap justify-center gap-1 mt-2">
        {plant.types.slice(0, 2).map(t => (
          <span key={t} className="px-1.5 py-0 rounded-full text-[9px] bg-[var(--color-linen)] text-[var(--color-text-soft)]">
            {t}
          </span>
        ))}
      </div>

      {/* Zone */}
      <p className="mt-1.5 text-[10px]"
         style={{ fontFamily: 'var(--font-hand)', fontSize: '12px', color: getZoneColor(plant.sowingZone) }}>
        {getZoneLabel(plant.sowingZone)}
      </p>
    </button>
  )
}
