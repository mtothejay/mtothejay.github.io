import { useState } from 'react'
import soilMixesData from '../data/soilMixes.json'

export default function BagCalculator() {
  const { items } = soilMixesData.shoppingList
  const [purchased, setPurchased] = useState({})

  function updatePurchased(item, qty) {
    setPurchased(prev => ({ ...prev, [item]: Math.max(0, parseInt(qty) || 0) }))
  }

  const totalNeeded = soilMixesData.shoppingList.totalCost
  const totalSpent = items.reduce((sum, item) => {
    const qty = purchased[item.item] || 0
    return sum + (qty * item.cost)
  }, 0)

  return (
    <div className="rounded-[var(--radius-card)] bg-[var(--color-cream)] border border-[rgba(92,122,94,0.2)] p-4 space-y-4"
         style={{ boxShadow: 'var(--shadow-card)' }}>
      <h3 className="text-sm text-[var(--color-forest)]" style={{ fontFamily: 'var(--font-display)' }}>
        soil shopping calculator
      </h3>

      <div className="space-y-3">
        {items.map(item => {
          const qty = purchased[item.item] || 0
          const remaining = Math.max(0, item.quantity - qty)

          return (
            <div key={item.item} className="flex items-center gap-3">
              <div className="flex-1">
                <p className="text-sm text-[var(--color-text)]">{item.item}</p>
                <p className="text-xs text-[var(--color-text-soft)]">
                  need {item.quantity} × {item.bagSize} · ${item.cost}/each
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => updatePurchased(item.item, qty - 1)}
                  className="w-7 h-7 rounded-full bg-[var(--color-linen)] text-[var(--color-text-soft)] text-sm flex items-center justify-center"
                >
                  -
                </button>
                <span className="w-6 text-center text-sm">{qty}</span>
                <button
                  onClick={() => updatePurchased(item.item, qty + 1)}
                  className="w-7 h-7 rounded-full bg-[var(--color-linen)] text-[var(--color-text-soft)] text-sm flex items-center justify-center"
                >
                  +
                </button>
              </div>
              {remaining > 0 ? (
                <span className="text-xs text-[var(--color-terra)] w-16 text-right" style={{ fontFamily: 'var(--font-hand)' }}>
                  {remaining} left
                </span>
              ) : (
                <span className="text-xs text-[var(--color-sage)] w-16 text-right" style={{ fontFamily: 'var(--font-hand)' }}>
                  done
                </span>
              )}
            </div>
          )
        })}
      </div>

      <div className="flex justify-between items-center pt-2 border-t border-[rgba(92,122,94,0.1)]">
        <span className="text-sm text-[var(--color-text-soft)]">spent so far</span>
        <span className="text-sm text-[var(--color-forest)]" style={{ fontFamily: 'var(--font-display)' }}>
          ${totalSpent} of ~${totalNeeded} CAD
        </span>
      </div>
    </div>
  )
}
