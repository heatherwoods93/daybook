// src/components/screens/Subjects/SubjectDetail.jsx
import './Subjects.css'

export default function SubjectDetail({ subject, lessons, onBack }) {
  if (!subject) return null

  return (
    <main className="screen">
      <button className="back-button" onClick={onBack}>
        ← Back to Subjects
      </button>

      <div className="subject-detail__header">
        <div className="subject-detail__icon">{subject.emoji}</div>
        <div>
          <h2 className="heading-lg">{subject.name}</h2>
          <p className="subject-detail__meta">{subject.curriculum}</p>
        </div>
      </div>

      <div className="section-header">Lessons & Readings</div>

      <div className="lesson-list">
        {lessons.map(lesson => (
          <LessonItem key={lesson.id} lesson={lesson} />
        ))}
      </div>

      <button className="button button--ghost">+ Add lesson</button>
    </main>
  )
}

// ── LessonItem ─────────────────────────────────────────────────
function LessonItem({ lesson }) {
  return (
    <div className={`lesson-item ${lesson.complete ? 'lesson-item--complete' : ''}`}>
      <div className="lesson-item__num">{lesson.num}</div>
      <span className="lesson-item__name">{lesson.name}</span>
      {lesson.link && (
        <span className="lesson-item__link">↗ {lesson.link}</span>
      )}
      {lesson.complete && (
        <span className="lesson-item__check">✓</span>
      )}
    </div>
  )
}
