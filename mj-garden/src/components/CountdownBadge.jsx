export default function CountdownBadge() {
  const transplantDay = new Date('2026-05-15')
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const diff = Math.ceil((transplantDay - today) / (1000 * 60 * 60 * 24))

  if (diff <= 0) return null

  return (
    <div className="text-center py-2">
      <p style={{ fontFamily: 'var(--font-hand)', fontSize: '20px' }} className="text-[var(--color-sage)]">
        {diff} days until the balcony opens
      </p>
    </div>
  )
}
