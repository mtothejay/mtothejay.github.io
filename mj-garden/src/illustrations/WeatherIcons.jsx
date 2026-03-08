// Hand-drawn style weather icons matching the botanical aesthetic
// Weather codes from Open-Meteo WMO standard

export function weatherIconForCode(code, size = 40) {
  if (code === 0) return <ClearSky size={size} />
  if (code <= 2) return <PartlyCloudy size={size} />
  if (code === 3) return <Overcast size={size} />
  if (code >= 45 && code <= 48) return <Foggy size={size} />
  if (code >= 51 && code <= 55) return <Drizzle size={size} />
  if (code >= 61 && code <= 65) return <Rain size={size} />
  if (code >= 71 && code <= 75) return <Snow size={size} />
  if (code >= 80 && code <= 82) return <RainShowers size={size} />
  if (code >= 95) return <Thunderstorm size={size} />
  return <PartlyCloudy size={size} />
}

function ClearSky({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="var(--color-terra)" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="20" cy="20" r="7" fill="var(--color-terra)" fillOpacity="0.15" />
      <line x1="20" y1="5" x2="20" y2="9" />
      <line x1="20" y1="31" x2="20" y2="35" />
      <line x1="5" y1="20" x2="9" y2="20" />
      <line x1="31" y1="20" x2="35" y2="20" />
      <line x1="9.4" y1="9.4" x2="12.2" y2="12.2" />
      <line x1="27.8" y1="27.8" x2="30.6" y2="30.6" />
      <line x1="9.4" y1="30.6" x2="12.2" y2="27.8" />
      <line x1="27.8" y1="12.2" x2="30.6" y2="9.4" />
    </svg>
  )
}

function PartlyCloudy({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="15" cy="15" r="6" stroke="var(--color-terra)" fill="var(--color-terra)" fillOpacity="0.1" />
      <line x1="15" y1="4" x2="15" y2="6" stroke="var(--color-terra)" />
      <line x1="15" y1="24" x2="15" y2="26" stroke="var(--color-terra)" />
      <line x1="4" y1="15" x2="6" y2="15" stroke="var(--color-terra)" />
      <line x1="24" y1="15" x2="26" y2="15" stroke="var(--color-terra)" />
      <path d="M28 28c3 0 5-1.5 5-4s-2-4-5-4a6.5 6.5 0 0 0-12.5 1.5c-2.5 0-4 1.5-4 3.5s1.5 3 4 3H28z" stroke="var(--color-sage)" fill="var(--color-cream)" />
    </svg>
  )
}

function Overcast({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="var(--color-cool)" strokeWidth="1.5" strokeLinecap="round">
      <path d="M30 28c3 0 5-1.5 5-4s-2-4-5-4a7 7 0 0 0-13.5 1c-2.5 0-4 1.5-4 3.5s1.5 3.5 4 3.5H30z" fill="var(--color-alt)" />
      <path d="M24 20c2.5 0 4-1.2 4-3s-1.5-3-4-3a5 5 0 0 0-9.5 1c-2 0-3 1.2-3 2.5s1.2 2.5 3 2.5H24z" fill="var(--color-cream)" />
    </svg>
  )
}

function Foggy({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="var(--color-cool)" strokeWidth="1.5" strokeLinecap="round">
      <line x1="8" y1="16" x2="32" y2="16" />
      <line x1="6" y1="21" x2="34" y2="21" />
      <line x1="10" y1="26" x2="30" y2="26" />
      <line x1="8" y1="31" x2="32" y2="31" />
    </svg>
  )
}

function Drizzle({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" strokeWidth="1.5" strokeLinecap="round">
      <path d="M28 22c3 0 5-1.5 5-3.5s-2-3.5-5-3.5a6.5 6.5 0 0 0-12.5 1c-2.5 0-4 1.2-4 3s1.5 3 4 3H28z" stroke="var(--color-cool)" fill="var(--color-cream)" />
      <line x1="14" y1="26" x2="13" y2="29" stroke="var(--color-cool)" strokeDasharray="1.5 2" />
      <line x1="20" y1="26" x2="19" y2="29" stroke="var(--color-cool)" strokeDasharray="1.5 2" />
      <line x1="26" y1="26" x2="25" y2="29" stroke="var(--color-cool)" strokeDasharray="1.5 2" />
    </svg>
  )
}

function Rain({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" strokeWidth="1.5" strokeLinecap="round">
      <path d="M28 20c3 0 5-1.5 5-3.5s-2-3.5-5-3.5a6.5 6.5 0 0 0-12.5 1c-2.5 0-4 1.2-4 3s1.5 3 4 3H28z" stroke="var(--color-cool)" fill="var(--color-cool)" fillOpacity="0.1" />
      <line x1="12" y1="24" x2="10" y2="30" stroke="var(--color-cool)" />
      <line x1="18" y1="24" x2="16" y2="30" stroke="var(--color-cool)" />
      <line x1="24" y1="24" x2="22" y2="30" stroke="var(--color-cool)" />
      <line x1="30" y1="24" x2="28" y2="30" stroke="var(--color-cool)" />
    </svg>
  )
}

function Snow({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" strokeWidth="1.5" strokeLinecap="round">
      <path d="M28 20c3 0 5-1.5 5-3.5s-2-3.5-5-3.5a6.5 6.5 0 0 0-12.5 1c-2.5 0-4 1.2-4 3s1.5 3 4 3H28z" stroke="var(--color-cool)" fill="var(--color-cream)" />
      <circle cx="13" cy="27" r="1.5" fill="var(--color-cool)" fillOpacity="0.4" />
      <circle cx="20" cy="25" r="1.5" fill="var(--color-cool)" fillOpacity="0.4" />
      <circle cx="27" cy="28" r="1.5" fill="var(--color-cool)" fillOpacity="0.4" />
      <circle cx="16" cy="32" r="1.5" fill="var(--color-cool)" fillOpacity="0.4" />
      <circle cx="24" cy="33" r="1.5" fill="var(--color-cool)" fillOpacity="0.4" />
    </svg>
  )
}

function RainShowers({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="12" cy="13" r="5" stroke="var(--color-terra)" fill="var(--color-terra)" fillOpacity="0.1" />
      <path d="M28 24c3 0 5-1.5 5-3.5s-2-3.5-5-3.5a6.5 6.5 0 0 0-12.5 1c-2.5 0-4 1.2-4 3s1.5 3 4 3H28z" stroke="var(--color-cool)" fill="var(--color-cream)" />
      <line x1="15" y1="28" x2="13" y2="33" stroke="var(--color-cool)" />
      <line x1="22" y1="28" x2="20" y2="33" stroke="var(--color-cool)" />
      <line x1="29" y1="28" x2="27" y2="33" stroke="var(--color-cool)" />
    </svg>
  )
}

function Thunderstorm({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" strokeWidth="1.5" strokeLinecap="round">
      <path d="M28 18c3 0 5-1.5 5-3.5s-2-3.5-5-3.5a6.5 6.5 0 0 0-12.5 1c-2.5 0-4 1.2-4 3s1.5 3 4 3H28z" stroke="var(--color-cool)" fill="var(--color-cool)" fillOpacity="0.15" />
      <path d="M21 22l-3 6h5l-3 7" stroke="var(--color-terra)" strokeWidth="2" />
    </svg>
  )
}
