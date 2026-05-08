// src/components/screens/Today/AttendanceWidget.jsx
// Mini attendance calendar shown on the Today screen.
// May 2025 starts on Thursday (offset index 4).

{/*ANCHOR - MOCK DATA */}

const MAY_OFFSET = 4 // Thursday = index 4 in Sun-based week
const MAY_DAYS   = 31
const TODAY      = 2  // May 2
const SCHOOL_THROUGH = 20 // days marked as school (seed data)

const DAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

{/*ANCHOR - helpers */}

function getDotType(day) {
  if (day === TODAY)              return 'today'
  const dow = (day + MAY_OFFSET - 1) % 7
  if (dow === 0 || dow === 6)     return 'off'
  if (day < TODAY)                return 'school'
  if (day <= SCHOOL_THROUGH)      return 'school'
  return 'future'
}

// Maps dot type to inline style — avoids needing per-type CSS classes
// Style map

const DOT_STYLES = {
  today:  { background: 'var(--state-today)',  color: 'white' },
  school: { background: 'var(--state-done)',   color: 'white' },
  off:    { background: 'var(--color-apricot)',color: 'var(--color-mocha)' },
  future: { background: 'var(--border-subtle)',color: 'var(--text-muted)' },
}

//SECTION - ATTENDANCE WIDGET

export default function AttendanceWidget() {
  return (
    <section className="rail-section attendance-mini">
      <div className="widget__title">May Attendance</div>


      {/*ANCHOR - DAY LABELS */}

      <div className="attendance-mini__weekdays">
        {DAY_LABELS.map((l, i) => (
          <div key={i} className="text-xs text-muted weight-bold"
            style={{ textAlign: 'center', textTransform: 'uppercase' }}>
            {l}
          </div>
        ))}
      </div>

      {/*ANCHOR - calendar dots */}
      
      <div className="attendance-mini__grid">
        {/* Empty offset cells */}
        {Array.from({ length: MAY_OFFSET }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}

        {/* Day dots */}
        {Array.from({ length: MAY_DAYS }, (_, i) => i + 1).map(day => {
          const type = getDotType(day)
          return (
            <div
              key={day}
              style={{
                aspectRatio: '1',
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 9,
                fontWeight: 700,
                fontFamily: 'var(--font-ui)',
                ...DOT_STYLES[type],
              }}
            >
              {day}
            </div>
          )
        })}
      </div>

      <p className="text-sm text-secondary" style={{ marginTop: 'var(--space-3)' }}>
        <strong className="text-primary">17</strong> school days ·{' '}
        <strong className="text-primary">142</strong> this year
      </p>
    </section>
  )
}
