// src/components/screens/Subjects/Subjects.jsx
// Subject list and detail view.
// The optional route parameter selects a subject detail view.

import './Subjects.css'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../../../context/AppContext'
import { SUBJECTS_BY_CHILD, LESSONS_BY_SUBJECT } from '../../../data/subjects'
import SubjectDetail from './SubjectDetail'

export default function Subjects() {
  const { activeChild } = useApp()
  const navigate = useNavigate()
  const { subjectId } = useParams()
  const subjects = SUBJECTS_BY_CHILD[activeChild.id] ?? []

  function handleBack() {
    navigate('/parent/subjects')
  }

  if (subjectId) {
    const subject = subjects.find(s => s.id === subjectId)
    const lessons = LESSONS_BY_SUBJECT[subjectId] ?? []

    if (!subject) {
      return <Navigate to="/parent/subjects" replace />
    }

    return (
      <SubjectDetail
        subject={subject}
        lessons={lessons}
        onBack={handleBack}
      />
    )
  }

  return (
    <main className="screen">
      <div className="section-header">
        {activeChild.name} · {activeChild.grade}
      </div>

      <div className="subjects-grid">
        {subjects.map(subject => (
          <div
            key={subject.id}
            className="card card--interactive"
            onClick={() => navigate(`/parent/subjects/${subject.id}`)}
          >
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
            <p className="text-sm text-muted" style={{ marginBottom: 12 }}>
              {subject.curriculum}
            </p>
            <span className="text-xs text-muted">
              {subject.progressLabel
                ?? (subject.totalLessons
                  ? `${subject.completedLessons} / ${subject.totalLessons} ${subject.unit ?? 'lessons'}`
                  : 'Ongoing')}
            </span>
          </div>
        ))}

        {/* Log learning placeholder */}
        <div className="card card--dashed" style={{ minHeight: 160 }}>
          <span style={{ fontSize: 24, opacity: 0.3 }}>＋</span>
          <span className="text-sm text-muted weight-bold">Log learning</span>
        </div>
      </div>
    </main>
  )
}
