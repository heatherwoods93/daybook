// src/components/screens/Today/SubjectCard.jsx
// A single subject card on the Today screen.
// Props:
//   subject   — subject data object from subjects.js
//   onToggleDone — callback to flip the done state

import { useApp } from '../../../context/AppContext'

export default function SubjectCard({ subject, onToggleDone }) {
  const { setActiveScreen } = useApp()

  // Build the progress label
  const progressLabel = subject.progressLabel
    ?? (subject.totalLessons
      ? `${subject.completedLessons} / ${subject.totalLessons} ${subject.unit ?? 'lessons'}`
      : null)

  return (
    <div
      className={`card card--interactive ${subject.done ? 'card--done' : ''}`}
      onClick={() => setActiveScreen('subjects')}
    >
      {/* Coloured stripe — color comes from CSS variable */}
      <div
        className="card__stripe"
        style={{ background: `var(${subject.colorVar})` }}
      />

      <span style={{ fontSize: 22, display: 'block', marginBottom: 10 }}>
        {subject.emoji}
      </span>

      <h3 className="heading-sm" style={{ marginBottom: 3 }}>
        {subject.name}
      </h3>

      <p className="text-sm text-muted" style={{ lineHeight: 'var(--leading-snug)', marginBottom: 12 }}>
        {subject.currentLesson}
      </p>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {progressLabel && (
          <span className="text-xs text-muted">{progressLabel}</span>
        )}

        <button
          className={`check-button ${subject.done ? 'check-button--checked' : ''}`}
          onClick={e => { e.stopPropagation(); onToggleDone() }}
          aria-label={subject.done ? 'Mark incomplete' : 'Mark complete'}
        >
          {subject.done ? '✓' : ''}
        </button>
      </div>
    </div>
  )
}
