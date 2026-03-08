import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/today', label: 'today', icon: SunIcon },
  { to: '/trays', label: 'trays', icon: TrayIcon },
  { to: '/balcony', label: 'balcony', icon: BalconyIcon },
  { to: '/plants', label: 'plants', icon: SprigIcon },
  { to: '/season', label: 'season', icon: BookIcon },
]

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[var(--color-cream)] border-t border-[rgba(92,122,94,0.15)]"
         style={{ paddingBottom: 'env(safe-area-inset-bottom, 0)' }}>
      <div className="max-w-[480px] mx-auto flex items-center justify-around h-16">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 py-2 px-3 transition-all duration-[350ms] ease-in-out ${
                isActive ? 'text-[var(--color-sage)]' : 'text-[var(--color-text-soft)]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon filled={isActive} />
                {isActive && (
                  <span className="text-[11px] font-[var(--font-hand)]"
                        style={{ fontFamily: 'var(--font-hand)' }}>
                    {label}
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

/* Hand-drawn style SVG nav icons */

function SunIcon({ filled }) {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="13" cy="13" r="5" fill={filled ? 'currentColor' : 'none'} opacity={filled ? 0.15 : 1} />
      {/* Sun rays — slightly irregular for hand-drawn feel */}
      <path d="M13 3.5V1.5" />
      <path d="M13 24.5V22.5" />
      <path d="M3.5 13H1.5" />
      <path d="M24.5 13H22.5" />
      <path d="M6.3 6.3L4.8 4.8" />
      <path d="M21.2 21.2L19.7 19.7" />
      <path d="M6.3 19.7L4.8 21.2" />
      <path d="M21.2 4.8L19.7 6.3" />
      {/* Small cloud overlay */}
      {filled && <path d="M17 16c2 0 3.5-1 3.5-2.5S19 11 17 11a4 4 0 0 0-7.5 1c-1.5 0-2.5 1-2.5 2s1 2.5 2.5 2.5H17z" fill="var(--color-cream)" stroke="currentColor" strokeWidth="1.2" />}
    </svg>
  )
}

function TrayIcon({ filled }) {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {/* Tray outline */}
      <rect x="3" y="6" width="20" height="14" rx="2" fill={filled ? 'currentColor' : 'none'} opacity={filled ? 0.1 : 1} />
      {/* Grid lines */}
      <line x1="9.5" y1="6" x2="9.5" y2="20" />
      <line x1="16.5" y1="6" x2="16.5" y2="20" />
      <line x1="3" y1="13" x2="23" y2="13" />
      {/* Small sprout in one cell */}
      <path d="M6 11V9.5" strokeWidth="1.2" />
      <path d="M5 10c1-1.5 2-1.5 2 0" strokeWidth="1" fill="none" />
    </svg>
  )
}

function BalconyIcon({ filled }) {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {/* Balcony railing */}
      <rect x="2" y="16" width="22" height="2" rx="1" fill={filled ? 'currentColor' : 'none'} opacity={filled ? 0.15 : 1} />
      {/* Railing bars */}
      <line x1="6" y1="16" x2="6" y2="22" />
      <line x1="13" y1="16" x2="13" y2="22" />
      <line x1="20" y1="16" x2="20" y2="22" />
      <line x1="2" y1="22" x2="24" y2="22" />
      {/* Pots on railing */}
      <path d="M4 16V12c0-1 1-2 3-2s3 1 3 2v4" fill={filled ? 'currentColor' : 'none'} opacity={filled ? 0.1 : 1} />
      <path d="M16 16V12c0-1 1-2 3-2s3 1 3 2v4" fill={filled ? 'currentColor' : 'none'} opacity={filled ? 0.1 : 1} />
      {/* Plants */}
      <path d="M7 10V7" strokeWidth="1.2" />
      <path d="M5.5 8.5c1.5-2 3-2 3 0" strokeWidth="1" />
      <path d="M19 10V7.5" strokeWidth="1.2" />
      <path d="M17.5 9c1.5-1.5 3-1.5 3 0" strokeWidth="1" />
    </svg>
  )
}

function SprigIcon({ filled }) {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {/* Main stem */}
      <path d="M13 24V8" />
      {/* Leaves — alternating, slightly asymmetric */}
      <path d="M13 18c-3-1-5-4-4-6 2 0 4 2 4 6z" fill={filled ? 'currentColor' : 'none'} opacity={filled ? 0.15 : 1} />
      <path d="M13 14c3-1 5-4 4-6-2 0-4 2-4 6z" fill={filled ? 'currentColor' : 'none'} opacity={filled ? 0.15 : 1} />
      <path d="M13 10c-2.5-1-4-3-3-5 1.5 0 3 1.5 3 5z" fill={filled ? 'currentColor' : 'none'} opacity={filled ? 0.15 : 1} />
      {/* Flower bud at top */}
      <circle cx="13" cy="5" r="2.5" fill={filled ? 'currentColor' : 'none'} opacity={filled ? 0.15 : 1} />
      <circle cx="13" cy="5" r="1" />
    </svg>
  )
}

function BookIcon({ filled }) {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {/* Open book */}
      <path d="M13 6v16" />
      <path d="M13 6C11 4 8 3 4 3v16c4 0 7 1 9 3" fill={filled ? 'currentColor' : 'none'} opacity={filled ? 0.1 : 1} />
      <path d="M13 6c2-2 5-3 9-3v16c-4 0-7 1-9 3" fill={filled ? 'currentColor' : 'none'} opacity={filled ? 0.1 : 1} />
      {/* Small leaf bookmark */}
      <path d="M17 7c1-1.5 2-1.5 2 0" strokeWidth="1" />
    </svg>
  )
}
