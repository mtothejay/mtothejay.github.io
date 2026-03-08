export default function ChecklistItem({ task, completed, onToggle }) {
  return (
    <button
      onClick={() => onToggle?.(task.taskId)}
      className="w-full flex items-start gap-3 py-2 text-left transition-all duration-500"
    >
      {/* Custom checkbox */}
      <div className={`flex-shrink-0 w-5 h-5 mt-0.5 rounded-full border-2 transition-all duration-500 flex items-center justify-center ${
        completed
          ? 'border-[var(--color-sage)] bg-[var(--color-sage)]'
          : 'border-[rgba(92,122,94,0.3)]'
      }`}>
        {completed && (
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round">
            <path d="M2 5l2.5 2.5L8 3" />
          </svg>
        )}
      </div>

      {/* Task text */}
      <span className={`text-sm leading-relaxed transition-all duration-500 ${
        completed
          ? 'text-[var(--color-text-soft)] opacity-50'
          : 'text-[var(--color-text)]'
      }`}>
        {task.text}
      </span>
    </button>
  )
}
