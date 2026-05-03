// src/components/screens/Attendance/Attendance.jsx

import './Attendance.css'
import StatCard from './StatCard'
import AttendanceCalendar from './AttendanceCalendar'

const STATS = [
  { label: 'This year',  value: '142', sub: 'school days'  },
  { label: 'Goal',       value: '180', sub: 'day target'   },
  { label: 'Remaining',  value: '38',  sub: 'days to go'   },
  { label: 'Complete',   value: '79%', sub: 'of year'      },
]

export default function Attendance() {
  return (
    <main className="screen">
      {/* Stat row */}
      <div className="attendance__stats">
        {STATS.map(s => <StatCard key={s.label} {...s} />)}
      </div>

      {/* Full calendar */}
      <div className="widget" style={{ marginBottom: 'var(--space-4)' }}>
        <div className="widget__title">May 2025</div>
        <AttendanceCalendar />

        {/* Legend */}
        <div className="attendance__legend">
          <span className="attendance__legend-item">
            <span className="attendance__legend-dot" style={{ background: 'var(--state-done)' }} />
            School day
          </span>
          <span className="attendance__legend-item">
            <span className="attendance__legend-dot" style={{ background: 'var(--color-apricot)' }} />
            Off / holiday
          </span>
          <span className="attendance__legend-item">
            <span className="attendance__legend-dot" style={{ background: 'var(--state-today)' }} />
            Today
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
        <button className="button button--primary">📄 Export PDF report</button>
        <button className="button button--ghost">📊 Export spreadsheet</button>
      </div>
    </main>
  )
}
