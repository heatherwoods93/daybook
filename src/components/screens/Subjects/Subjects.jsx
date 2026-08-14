import './Subjects.css'
import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { useApp } from '../../../context/AppContext'
import { useSubjects } from '../../../features/subjects/SubjectsContext'
import { getSubjectColorVar } from '../../../data/subjects'
import SubjectDetail from './SubjectDetail'
import SubjectIdentityForm from './SubjectIdentityForm'

export default function Subjects() {
  const { activeChild } = useApp()
  const { subjectId } = useParams()
  const {
    createSubject,
    findActiveSubject,
    listActiveSubjects,
    recoverSubjects,
    recoveryNeeded,
    storageError,
  } = useSubjects()
  const [isAdding, setIsAdding] = useState(false)
  const subjects = listActiveSubjects(activeChild.id)

  if (subjectId) {
    const subject = findActiveSubject(activeChild.id, subjectId)
    if (!subject) return <Navigate to="/parent/subjects" replace />
    if (subject.id !== subjectId) {
      return <Navigate to={`/parent/subjects/${subject.id}`} replace />
    }
    return <SubjectDetail key={subject.id} subject={subject} childName={activeChild.name} />
  }

  function handleCreate(values) {
    const created = createSubject({ ...values, childId: activeChild.id, usualDays: [] })
    if (!created) return false
    setIsAdding(false)
    return true
  }

  return (
    <main className="screen subjects-page">
      <header className="subjects-page__header">
        <div>
          <p className="subjects-page__eyebrow">{activeChild.name} · {activeChild.grade}</p>
          <h1 className="heading-lg">Subjects</h1>
          <p className="subjects-page__intro">Keep {activeChild.name}&apos;s usual areas of study in one place.</p>
        </div>
        {!isAdding && (
          <button className="button button--primary" type="button" onClick={() => setIsAdding(true)}>
            <Plus size={18} aria-hidden="true" />
            Add Subject
          </button>
        )}
      </header>

      {storageError && (
        <div className="subjects-notice" role="alert">
          <p>{storageError}</p>
          {recoveryNeeded && <button className="button button--ghost button--sm" type="button" onClick={recoverSubjects}>Use starter Subjects</button>}
        </div>
      )}

      {isAdding && (
        <section className="subjects-form-panel" aria-labelledby="add-subject-heading">
          <h2 id="add-subject-heading" className="heading-sm">Add a Subject for {activeChild.name}</h2>
          <SubjectIdentityForm
            submitLabel="Add Subject"
            onSubmit={handleCreate}
            onCancel={() => setIsAdding(false)}
          />
        </section>
      )}

      {subjects.length > 0 ? (
        <div className="subjects-grid" aria-label={`${activeChild.name}'s Subjects`}>
          {subjects.map(subject => (
            <Link
              key={subject.id}
              className="card card--interactive subject-card"
              to={`/parent/subjects/${subject.id}`}
              style={{ '--subject-card-accent': `var(${getSubjectColorVar(subject.colorKey)})` }}
            >
              <span className="card__stripe subject-card__stripe" aria-hidden="true" />
              <span className="subject-card__emoji" aria-hidden="true">{subject.emoji || '📚'}</span>
              <h2 className="heading-sm">{subject.name}</h2>
              <p>{formatUsualDays(subject.usualDays)}</p>
            </Link>
          ))}
        </div>
      ) : !isAdding && (
        <section className="subjects-empty">
          <span className="subjects-empty__icon" aria-hidden="true">📚</span>
          <h2 className="heading-sm">No Subjects yet</h2>
          <p>Add the first Subject you want to plan for {activeChild.name}.</p>
          <button className="button button--primary" type="button" onClick={() => setIsAdding(true)}>
            Add Subject
          </button>
        </section>
      )}
    </main>
  )
}

function formatUsualDays(days) {
  if (!days.length) return 'No usual days selected'
  return days.map(day => day.slice(0, 3)).join(' · ')
}
