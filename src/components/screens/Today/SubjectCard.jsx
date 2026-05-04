// src/components/screens/Today/SubjectCard.jsx
// Subject card on the Today screen.
// Header tap → SubjectDetail. Lesson checkbox marks subject done.

import './SubjectCard.css'
import { useApp } from '../../../context/AppContext'

export default function SubjectCard({ subject, onToggleDone }) {
  const { setActiveScreen, setActiveSubjectId } = useApp()

  function openDetail(e) {
    e.stopPropagation()
    setActiveSubjectId(subject.id)
    setActiveScreen('subjects')
  }

  return (
    <div className={`subject-card ${subject.done ? 'subject-card--done' : ''}`}>
      <div className="card__stripe" style={{ background: `var(${subject.colorVar})` }} />

      {/* Header — tap to open SubjectDetail */}
      <button className="subject-card__header" onClick={openDetail}>
        <span className="subject-card__emoji">{subject.emoji}</span>
        <h3 className="subject-card__name">{subject.name}</h3>
        {subject.done && (
          <span className="badge badge--done subject-card__badge">Done</span>
        )}
      </button>

      {/* Lesson checkbox */}
      {subject.currentLesson ? (
        <label className="subject-card__lesson">
          <input
            type="checkbox"
            className="subject-card__checkbox"
            checked={subject.done}
            onChange={onToggleDone}
          />
          <span className="subject-card__lesson-text">{subject.currentLesson}</span>
        </label>
      ) : (
        <p className="subject-card__empty">Nothing planned</p>
      )}
    </div>
  )
}
