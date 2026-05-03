// src/components/screens/Today/ScheduleWidget.jsx
// Renders today's schedule as a list inside a widget card.
// Props:
//   schedule — array of schedule block objects from schedule.js

export default function ScheduleWidget({ schedule }) {
  return (
    <div className="widget">
      <div className="widget__title">Today's Schedule</div>

      <div>
        {schedule.map((block, i) => (
          <div
            key={block.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-3)',
              padding: '9px 0',
              borderBottom: i < schedule.length - 1 ? '1px solid var(--border-subtle)' : 'none',
            }}
          >
            <span className="text-sm text-muted" style={{ width: 42, flexShrink: 0 }}>
              {block.time}
            </span>

            {/* Colour pip */}
            <div style={{
              width: 7, height: 7,
              borderRadius: 'var(--radius-full)',
              background: block.color,
              flexShrink: 0,
            }} />

            <span className="text-base weight-bold text-primary" style={{ flex: 1 }}>
              {block.name}
            </span>

            <span className="text-sm text-muted">{block.duration}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
