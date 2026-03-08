import ChecklistItem from './ChecklistItem'

// Progress vine grows as tasks complete
function ProgressVine({ progress }) {
  const width = Math.max(20, progress * 100)

  return (
    <div className="h-6 overflow-hidden">
      <svg width="100%" height="24" viewBox="0 0 300 24" preserveAspectRatio="none">
        <path
          d={`M0 18 Q${width * 0.3} 6, ${width * 0.5} 14 Q${width * 0.7} 22, ${width} 10 Q${width * 1.1} 4, ${width * 1.2} 12`}
          fill="none"
          stroke="var(--color-sage)"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.4"
          strokeDasharray={`${width * 3} 1000`}
        />
        {/* Small leaves along the vine */}
        {progress > 0.2 && (
          <path d={`M${width * 0.4} 12c-2-3-1-5 1-4s2 2 0 4z`} fill="var(--color-sage)" fillOpacity="0.15" />
        )}
        {progress > 0.5 && (
          <path d={`M${width * 0.7} 16c2-3 1-5-1-4s-2 2 0 4z`} fill="var(--color-sage)" fillOpacity="0.15" />
        )}
        {progress > 0.8 && (
          <circle cx={width * 0.9} cy="10" r="2.5" fill="var(--color-sage)" fillOpacity="0.12" />
        )}
      </svg>
    </div>
  )
}

export default function MonthCard({ monthData, checklistState, onToggleTask }) {
  const totalTasks = monthData.tasks.length
  const completedTasks = monthData.tasks.filter(t => checklistState[t.taskId]?.completed).length
  const progress = totalTasks > 0 ? completedTasks / totalTasks : 0

  return (
    <div className="rounded-[var(--radius-card)] bg-[var(--color-cream)] border border-[rgba(92,122,94,0.2)] p-5 space-y-4"
         style={{ boxShadow: 'var(--shadow-card)' }}>
      {/* Header */}
      <div>
        <h2 className="text-xl text-[var(--color-forest)]" style={{ fontFamily: 'var(--font-display)' }}>
          {monthData.title}
        </h2>
        <p className="text-[var(--color-terra)]" style={{ fontFamily: 'var(--font-hand)', fontSize: '18px' }}>
          "{monthData.subtitle}"
        </p>
      </div>

      {/* Narrative */}
      <p className="text-sm text-[var(--color-text)] leading-relaxed"
         style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
        {monthData.narrative}
      </p>

      {/* Checklist */}
      <div className="space-y-0.5">
        {monthData.tasks.map(task => (
          <ChecklistItem
            key={task.taskId}
            task={task}
            completed={checklistState[task.taskId]?.completed || false}
            onToggle={onToggleTask}
          />
        ))}
      </div>

      {/* Progress vine */}
      <ProgressVine progress={progress} />

      {/* Progress label */}
      {completedTasks > 0 && (
        <p className="text-xs text-[var(--color-text-soft)] text-center" style={{ fontFamily: 'var(--font-hand)', fontSize: '13px' }}>
          {completedTasks} of {totalTasks} done
        </p>
      )}
    </div>
  )
}
