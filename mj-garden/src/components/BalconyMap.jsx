import containersData from '../data/containers.json'

export default function BalconyMap({ containerStates, onContainerTap }) {
  return (
    <div className="overflow-x-auto -mx-5 px-5 pb-2">
      <svg
        viewBox="0 0 420 380"
        className="min-w-[380px] w-full"
        style={{ maxWidth: '420px' }}
      >
        {/* Balcony outline — building wall at top, railing at bottom */}
        <rect x="10" y="10" width="400" height="360" rx="12" fill="none" stroke="var(--color-sage)" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.3" />

        {/* Building wall label */}
        <text x="210" y="30" textAnchor="middle" fill="var(--color-text-soft)" fontSize="11" fontFamily="var(--font-hand)">
          building wall
        </text>

        {/* Railing line */}
        <line x1="15" y1="275" x2="405" y2="275" stroke="var(--color-sage)" strokeWidth="2" opacity="0.4" />
        <text x="210" y="268" textAnchor="middle" fill="var(--color-text-soft)" fontSize="10" fontFamily="var(--font-hand)">
          railing
        </text>

        {/* Sun direction */}
        <text x="380" y="55" textAnchor="end" fill="var(--color-terra)" fontSize="10" fontFamily="var(--font-hand)" opacity="0.6">
          south
        </text>

        {/* Container shapes */}
        {containersData.map((c) => {
          const isRailing = c.mapZone === 'railing'
          const state = containerStates[c.containerId] || {}
          const wateredToday = (state.wateredDates || []).includes(new Date().toISOString().split('T')[0])

          return (
            <g key={c.containerId} onClick={() => onContainerTap?.(c.containerId)} className="cursor-pointer">
              {/* Container shape — slightly wobbly rounded rect */}
              <rect
                x={c.position.x}
                y={c.position.y}
                width={c.position.width}
                height={c.position.height}
                rx={isRailing ? 14 : 10}
                fill={wateredToday ? 'rgba(92,122,94,0.12)' : 'var(--color-cream)'}
                stroke="var(--color-sage)"
                strokeWidth="1.5"
                className="transition-all duration-[350ms]"
              />

              {/* Container label */}
              <text
                x={c.position.x + c.position.width / 2}
                y={c.position.y + c.position.height / 2 - 4}
                textAnchor="middle"
                fill="var(--color-forest)"
                fontSize={isRailing ? '10' : '11'}
                fontFamily="var(--font-hand)"
              >
                {c.emoji}
              </text>
              <text
                x={c.position.x + c.position.width / 2}
                y={c.position.y + c.position.height / 2 + 10}
                textAnchor="middle"
                fill="var(--color-text)"
                fontSize={isRailing ? '8' : '9'}
                fontFamily="var(--font-hand)"
              >
                {c.name}
              </text>

              {/* Watered indicator */}
              {wateredToday && (
                <circle
                  cx={c.position.x + c.position.width - 6}
                  cy={c.position.y + 6}
                  r="4"
                  fill="var(--color-sage)"
                  opacity="0.6"
                />
              )}
            </g>
          )
        })}
      </svg>
    </div>
  )
}
