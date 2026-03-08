export default function NudgeCard({ text }) {
  return (
    <div className="rounded-[var(--radius-card)] bg-[var(--color-amber)] border border-[rgba(196,113,74,0.2)] px-4 py-3"
         style={{ boxShadow: 'var(--shadow-card)' }}>
      <p style={{ fontFamily: 'var(--font-hand)', fontSize: '18px' }} className="text-[var(--color-text)]">
        {text}
      </p>
    </div>
  )
}
