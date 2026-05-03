// src/components/screens/Attendance/AttendanceCalendar.jsx
// Full-month attendance calendar.
// May 2025 starts on Thursday (offset 4 in a Sun-based week).

import './Attendance.css'

const DAY_LABELS  = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const MAY_OFFSET  = 4   // Thursday
const MAY_DAYS    = 31
const TODAY       = 2
const SCHOOL_THROUGH = 20

function getDotType(day) {
  if (day === TODAY)          return 'today'
  const dow = (day + MAY_OFFSET - 1) % 7
  if (dow === 0 || dow === 6) return 'off'
  if (day <= SCHOOL_THROUGH)  return 'school'
  return 'future'
}

export default function AttendanceCalendar() {
  return (
    <div className="attendance-calendar">
      {/* Day-of-week labels */}
      {DAY_LABELS.map((l, i) => (
        <div key={`lbl-${i}`} className="attendance-calendar__day-label">{l}</div>
      ))}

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
            className={`attendance-calendar__dot attendance-calendar__dot--${type}`}
            title={`May ${day}`}
          >
            {day}
          </div>
        )
      })}
    </div>
  )
}
