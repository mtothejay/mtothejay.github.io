// Simplified botanical line-drawn plant icons
// Each icon is a thin-stroke SVG in the style of ref-01 (kitchen garden) and ref-02 (botanical stamps)

const icons = {
  // Herbs
  'basil-sweet': BasilIcon,
  'basil-tulsi': BasilIcon,
  'basil-thai': BasilIcon,
  'oregano': HerbSprigIcon,
  'thyme': ThymeIcon,
  'chives': ChivesIcon,
  'parsley': ParsleyIcon,
  'cilantro': ParsleyIcon,
  'dill': DillIcon,
  'rosemary': RosemaryIcon,
  'shiso': LeafIcon,
  'mint': MintIcon,

  // Flowers
  'pansy': FlowerIcon,
  'delphinium': TallFlowerIcon,
  'lupine': TallFlowerIcon,
  'aster': DaisyIcon,
  'alyssum': SmallFlowersIcon,
  'nasturtium': NasturtiumIcon,
  'marigold': DaisyIcon,
  'snapdragon': TallFlowerIcon,
  'calendula': DaisyIcon,

  // Edibles
  'tomato-sweetie': TomatoIcon,
  'arugula': LeafIcon,
  'swiss-chard': LeafIcon,
  'spinach': LeafIcon,
  'lettuce': LettuceIcon,
  'kale': KaleIcon,

  // Medicinal
  'valerian': TallFlowerIcon,
  'yarrow': YarrowIcon,
  'lavender': LavenderIcon,
  'echinacea': DaisyIcon,
  'chamomile': DaisyIcon,
}

export function PlantIcon({ plantKey, size = 40 }) {
  const Icon = icons[plantKey] || HerbSprigIcon
  return <Icon size={size} />
}

function BasilIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="var(--color-sage)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 36V18" />
      <path d="M20 28c-5 0-9-3-8-7 3 0 6 2 8 7z" fill="var(--color-sage)" fillOpacity="0.08" />
      <path d="M20 22c5 0 9-3 8-7-3 0-6 2-8 7z" fill="var(--color-sage)" fillOpacity="0.08" />
      <path d="M20 16c-4 0-7-3-6-6 2.5 0 5 1.5 6 6z" fill="var(--color-sage)" fillOpacity="0.08" />
      <path d="M20 16c4 0 7-3 6-6-2.5 0-5 1.5-6 6z" fill="var(--color-sage)" fillOpacity="0.08" />
    </svg>
  )
}

function HerbSprigIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="var(--color-sage)" strokeWidth="1.3" strokeLinecap="round">
      <path d="M20 36V12" />
      <path d="M20 28c-3-1-5-4-4-6 1.5 0 3.5 2 4 6z" fill="var(--color-sage)" fillOpacity="0.08" />
      <path d="M20 22c3-1 5-4 4-6-1.5 0-3.5 2-4 6z" fill="var(--color-sage)" fillOpacity="0.08" />
      <path d="M20 16c-2.5-1-4-3-3-5 1.5 0 3 1.5 3 5z" fill="var(--color-sage)" fillOpacity="0.08" />
    </svg>
  )
}

function ThymeIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="var(--color-sage)" strokeWidth="1.2" strokeLinecap="round">
      <path d="M20 36V14" />
      <path d="M20 30l-4-2M20 26l4-2M20 22l-4-2M20 18l4-2" />
      <circle cx="16" cy="28" r="1.5" fill="var(--color-sage)" fillOpacity="0.15" />
      <circle cx="24" cy="24" r="1.5" fill="var(--color-sage)" fillOpacity="0.15" />
      <circle cx="16" cy="20" r="1.5" fill="var(--color-sage)" fillOpacity="0.15" />
      <circle cx="24" cy="16" r="1.5" fill="var(--color-sage)" fillOpacity="0.15" />
    </svg>
  )
}

function ChivesIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="var(--color-sage)" strokeWidth="1.3" strokeLinecap="round">
      <path d="M14 36V12" />
      <path d="M20 36V8" />
      <path d="M26 36V14" />
      <circle cx="20" cy="6" r="3" fill="var(--color-sage)" fillOpacity="0.15" stroke="var(--color-sage)" />
    </svg>
  )
}

function ParsleyIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="var(--color-sage)" strokeWidth="1.3" strokeLinecap="round">
      <path d="M20 36V20" />
      <path d="M20 20l-6-8M20 20l0-10M20 20l6-8" />
      <path d="M14 12c-2-3-1-5 1-5s3 2 1 5z" fill="var(--color-sage)" fillOpacity="0.08" />
      <path d="M20 10c-1-4 0-6 2-6s3 2 1 6z" fill="var(--color-sage)" fillOpacity="0.08" />
      <path d="M26 12c2-3 1-5-1-5s-3 2-1 5z" fill="var(--color-sage)" fillOpacity="0.08" />
    </svg>
  )
}

function DillIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="var(--color-sage)" strokeWidth="1.2" strokeLinecap="round">
      <path d="M20 36V10" />
      <path d="M20 26l-6-4M20 26l6-4" />
      <path d="M20 20l-5-3M20 20l5-3" />
      <path d="M15 10l5 0l5 0" />
      <path d="M13 8l7 2l7-2" />
      <circle cx="15" cy="8" r="1" fill="var(--color-sage)" fillOpacity="0.2" />
      <circle cx="20" cy="7" r="1" fill="var(--color-sage)" fillOpacity="0.2" />
      <circle cx="25" cy="8" r="1" fill="var(--color-sage)" fillOpacity="0.2" />
    </svg>
  )
}

function RosemaryIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="var(--color-sage)" strokeWidth="1.3" strokeLinecap="round">
      <path d="M20 36V10" />
      <path d="M20 30c-2 0-4-1-4-3M20 26c2 0 4-1 4-3M20 22c-2 0-4-1-4-3M20 18c2 0 4-1 4-3M20 14c-2 0-3-1-3-2.5" />
    </svg>
  )
}

function MintIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="var(--color-sage)" strokeWidth="1.3" strokeLinecap="round">
      <path d="M20 36V16" />
      <path d="M20 30c-4 0-7-2-6-5 2 0 5 1 6 5z" fill="var(--color-sage)" fillOpacity="0.1" />
      <path d="M20 24c4 0 7-2 6-5-2 0-5 1-6 5z" fill="var(--color-sage)" fillOpacity="0.1" />
      <path d="M20 18c-3 0-5-2-4-4 1.5 0 3 1 4 4z" fill="var(--color-sage)" fillOpacity="0.1" />
    </svg>
  )
}

function FlowerIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="var(--color-sage)" strokeWidth="1.3" strokeLinecap="round">
      <path d="M20 36V20" />
      <path d="M20 26l-4 2M20 26l4 2" />
      <circle cx="20" cy="14" r="4" fill="var(--color-sage)" fillOpacity="0.08" />
      <circle cx="20" cy="14" r="1.5" fill="var(--color-terra)" fillOpacity="0.3" />
      <circle cx="16" cy="12" r="3" fill="var(--color-sage)" fillOpacity="0.06" />
      <circle cx="24" cy="12" r="3" fill="var(--color-sage)" fillOpacity="0.06" />
      <circle cx="17" cy="17" r="3" fill="var(--color-sage)" fillOpacity="0.06" />
      <circle cx="23" cy="17" r="3" fill="var(--color-sage)" fillOpacity="0.06" />
    </svg>
  )
}

function TallFlowerIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="var(--color-sage)" strokeWidth="1.3" strokeLinecap="round">
      <path d="M20 36V8" />
      <path d="M20 30l-3 2M20 26l3 2" />
      <ellipse cx="20" cy="6" rx="3" ry="4" fill="var(--color-sage)" fillOpacity="0.1" />
      <ellipse cx="17" cy="10" rx="2" ry="3" fill="var(--color-sage)" fillOpacity="0.06" />
      <ellipse cx="23" cy="10" rx="2" ry="3" fill="var(--color-sage)" fillOpacity="0.06" />
    </svg>
  )
}

function DaisyIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="var(--color-sage)" strokeWidth="1.3" strokeLinecap="round">
      <path d="M20 36V18" />
      <path d="M20 28l-4 2M20 24l4 2" />
      <circle cx="20" cy="12" r="3" fill="var(--color-terra)" fillOpacity="0.2" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => {
        const rad = (angle * Math.PI) / 180
        const x1 = 20 + Math.cos(rad) * 4
        const y1 = 12 + Math.sin(rad) * 4
        const x2 = 20 + Math.cos(rad) * 8
        const y2 = 12 + Math.sin(rad) * 8
        return <line key={angle} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="1" />
      })}
    </svg>
  )
}

function SmallFlowersIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="var(--color-sage)" strokeWidth="1" strokeLinecap="round">
      <path d="M12 36V22M20 36V18M28 36V24" />
      <circle cx="12" cy="20" r="2" fill="var(--color-sage)" fillOpacity="0.1" />
      <circle cx="20" cy="16" r="2" fill="var(--color-sage)" fillOpacity="0.1" />
      <circle cx="28" cy="22" r="2" fill="var(--color-sage)" fillOpacity="0.1" />
      <circle cx="16" cy="18" r="1.5" fill="var(--color-sage)" fillOpacity="0.08" />
      <circle cx="24" cy="20" r="1.5" fill="var(--color-sage)" fillOpacity="0.08" />
    </svg>
  )
}

function NasturtiumIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="var(--color-sage)" strokeWidth="1.3" strokeLinecap="round">
      <path d="M20 36C18 28 14 24 10 22" />
      <path d="M20 36C22 28 26 24 30 22" />
      <circle cx="20" cy="16" r="6" fill="var(--color-terra)" fillOpacity="0.1" />
      <circle cx="20" cy="16" r="2" fill="var(--color-terra)" fillOpacity="0.2" />
      <circle cx="10" cy="20" r="5" fill="var(--color-sage)" fillOpacity="0.06" stroke="var(--color-sage)" />
      <circle cx="30" cy="20" r="5" fill="var(--color-sage)" fillOpacity="0.06" stroke="var(--color-sage)" />
    </svg>
  )
}

function TomatoIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="var(--color-sage)" strokeWidth="1.3" strokeLinecap="round">
      <circle cx="20" cy="22" r="10" fill="var(--color-terra)" fillOpacity="0.1" />
      <path d="M16 12c2 2 6 2 8 0" />
      <path d="M20 12V8" />
      <path d="M18 9c-2-2-1-4 0-4M22 9c2-2 1-4 0-4" />
    </svg>
  )
}

function LettuceIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="var(--color-sage)" strokeWidth="1.3" strokeLinecap="round">
      <path d="M20 36V24" />
      <path d="M20 24c-6-1-10-5-8-10 3 1 7 4 8 10z" fill="var(--color-sage)" fillOpacity="0.08" />
      <path d="M20 24c6-1 10-5 8-10-3 1-7 4-8 10z" fill="var(--color-sage)" fillOpacity="0.08" />
      <path d="M20 20c-4-1-7-4-5-8 2 1 4 3 5 8z" fill="var(--color-sage)" fillOpacity="0.06" />
      <path d="M20 20c4-1 7-4 5-8-2 1-4 3-5 8z" fill="var(--color-sage)" fillOpacity="0.06" />
    </svg>
  )
}

function KaleIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="var(--color-sage)" strokeWidth="1.3" strokeLinecap="round">
      <path d="M20 36V20" />
      <path d="M20 28c-5 0-9-3-7-7 3 0 6 2 7 7z" fill="var(--color-sage)" fillOpacity="0.08" />
      <path d="M20 22c5 0 9-3 7-7-3 0-6 2-7 7z" fill="var(--color-sage)" fillOpacity="0.08" />
      {/* Ruffled edges */}
      <path d="M12 22c-1-1-1-3 0-4M28 16c1-1 1-3 0-4" strokeWidth="1" />
    </svg>
  )
}

function LeafIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="var(--color-sage)" strokeWidth="1.3" strokeLinecap="round">
      <path d="M20 36V16" />
      <path d="M20 24c-5 0-9-4-7-8 3 0 6 3 7 8z" fill="var(--color-sage)" fillOpacity="0.08" />
      <path d="M20 18c4 0 7-3 6-6-2.5 0-5 2-6 6z" fill="var(--color-sage)" fillOpacity="0.08" />
    </svg>
  )
}

function YarrowIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="var(--color-sage)" strokeWidth="1.2" strokeLinecap="round">
      <path d="M20 36V10" />
      <path d="M20 26l-4 2M20 22l4 2M20 18l-3 1.5" />
      {/* Flat-topped flower cluster */}
      <circle cx="14" cy="8" r="2" fill="var(--color-terra)" fillOpacity="0.15" />
      <circle cx="20" cy="7" r="2" fill="var(--color-terra)" fillOpacity="0.15" />
      <circle cx="26" cy="8" r="2" fill="var(--color-terra)" fillOpacity="0.15" />
      <circle cx="17" cy="10" r="1.5" fill="var(--color-terra)" fillOpacity="0.1" />
      <circle cx="23" cy="10" r="1.5" fill="var(--color-terra)" fillOpacity="0.1" />
    </svg>
  )
}

function LavenderIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="var(--color-sage)" strokeWidth="1.3" strokeLinecap="round">
      <path d="M20 36V12" />
      <path d="M20 28l-3 1.5M20 24l3 1.5" />
      <ellipse cx="20" cy="10" rx="3" ry="5" fill="var(--color-cool)" fillOpacity="0.2" stroke="var(--color-cool)" strokeWidth="1" />
      <path d="M18 8l4 0M18 10l4 0M18 12l4 0" stroke="var(--color-cool)" strokeWidth="0.8" />
    </svg>
  )
}
