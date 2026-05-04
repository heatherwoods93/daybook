// src/components/screens/Today/Today.jsx
// The home / dashboard screen.
// Composed from small, focused sub-components.

import './Today.css'
import { useApp } from '../../../context/AppContext'
import { TODAYS_SCHEDULE } from '../../../data/schedule'
import SubjectCard from './SubjectCard'
import ScheduleWidget from './ScheduleWidget'
import AttendanceWidget from './AttendanceWidget'

export default function Today() {
  const { activeChild, subjectsByChild, toggleSubject } = useApp()
  const subjects = subjectsByChild[activeChild.id] ?? []

  function handleToggleDone(subjectId) {
    toggleSubject(activeChild.id, subjectId)
  }

  const doneCount  = subjects.filter(s => s.done).length
  const totalCount = subjects.length
  const progressPct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0

  return (
    <main className="screen">

      {/* Greeting banner — progress bar lives inside */}
      <div className="card card--dark greeting-banner">
        <div className="greeting-banner__top">
          <div>
            <p className="greeting-banner__text">
              Ready when you are.
            </p>
            <div className="greeting-banner__meta">
              <span className="greeting-banner__meta-tag">📅 Day B Schedule</span>
              <span className="greeting-banner__meta-tag">🌿 Week 32 of 36</span>
            </div>
          </div>

          <div className="greeting-banner__stat">
            <div className="greeting-banner__stat-num">{doneCount}</div>
            <div className="greeting-banner__stat-label">done today</div>
          </div>
        </div>

        <div className="greeting-banner__progress">
          <div className="greeting-banner__progress-track">
            <div
              className="greeting-banner__progress-fill"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="greeting-banner__progress-label">
            {doneCount} of {totalCount} subjects done
          </span>
        </div>
      </div>

      {/* Subjects */}
      <div className="section-header">Today's Subjects</div>

      <div className="subjects-grid">
        {subjects.map(subject => (
          <SubjectCard
            key={subject.id}
            subject={subject}
            onToggleDone={() => handleToggleDone(subject.id)}
          />
        ))}
      </div>

      {/* Widgets row */}
      <div className="widget-row">
        <ScheduleWidget schedule={TODAYS_SCHEDULE} />
        <AttendanceWidget />
      </div>

    </main>
  )
}
