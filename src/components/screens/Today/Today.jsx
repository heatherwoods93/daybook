// src/components/screens/Today/Today.jsx
// The home / dashboard screen.
// Composed from small, focused sub-components.

import { useState } from 'react'
import './Today.css'
import { useApp } from '../../../context/AppContext'
import { SUBJECTS_BY_CHILD } from '../../../data/subjects'
import { TODAYS_SCHEDULE } from '../../../data/schedule'
import SubjectCard from './SubjectCard'
import ProgressStrip from './ProgressStrip'
import ScheduleWidget from './ScheduleWidget'
import AttendanceWidget from './AttendanceWidget'

export default function Today() {
  const { activeChild } = useApp()

  // Local state for subject done-ness
  // In a real app this comes from a database and useSubjects hook
  const initialSubjects = SUBJECTS_BY_CHILD[activeChild.id] ?? []
  const [subjects, setSubjects] = useState(initialSubjects)

  // Toggle a subject's done state
  function handleToggleDone(subjectId) {
    setSubjects(prev =>
      prev.map(s => s.id === subjectId ? { ...s, done: !s.done } : s)
    )
  }

  const doneCount = subjects.filter(s => s.done).length
  const totalCount = subjects.length
  const progressPct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0

  return (
    <main className="screen">

      {/* Greeting banner */}
      <div className="card card--dark greeting-banner">
        <div>
          <p className="greeting-banner__text">
            Good morning, <em>{activeChild.name}'s</em> school day ☀️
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

      {/* Progress strip */}
      <ProgressStrip
        doneCount={doneCount}
        totalCount={totalCount}
        progressPct={progressPct}
      />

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
