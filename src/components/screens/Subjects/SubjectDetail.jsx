import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Pencil } from 'lucide-react'
import { useSubjects } from '../../../features/subjects/SubjectsContext'
import { getSubjectColorVar } from '../../../data/subjects'
import SubjectIdentityForm from './SubjectIdentityForm'

const WEEKDAYS = [
  ['monday', 'Mon'], ['tuesday', 'Tue'], ['wednesday', 'Wed'], ['thursday', 'Thu'],
  ['friday', 'Fri'], ['saturday', 'Sat'], ['sunday', 'Sun'],
]

export default function SubjectDetail({ subject, childName }) {
  const navigate = useNavigate()
  const { archiveSubject, recoverSubjects, recoveryNeeded, storageError, updateSubject } = useSubjects()
  const [isEditing, setIsEditing] = useState(false)
  const [confirmArchive, setConfirmArchive] = useState(false)
  const accent = `var(${getSubjectColorVar(subject.colorKey)})`

  function handleIdentitySave(values) {
    const saved = updateSubject(subject.id, values)
    if (!saved) return false
    setIsEditing(false)
    return true
  }

  function toggleDay(day) {
    const usualDays = subject.usualDays.includes(day)
      ? subject.usualDays.filter(value => value !== day)
      : [...subject.usualDays, day]
    updateSubject(subject.id, { usualDays })
  }

  function handleArchive() {
    if (!archiveSubject(subject.id)) return
    navigate('/parent/subjects', { replace: true })
  }

  return (
    <main className="screen subject-detail">
      <Link className="back-button" to="/parent/subjects">
        <ArrowLeft size={18} aria-hidden="true" /> Back to Subjects
      </Link>

      <header className="subject-detail__header" style={{ '--subject-detail-accent': accent }}>
        <div className="subject-detail__icon" aria-hidden="true">{subject.emoji || '📚'}</div>
        <div className="subject-detail__heading">
          <p className="subject-detail__eyebrow">Subject</p>
          <h1 className="heading-lg">{subject.name}</h1>
        </div>
        {!isEditing && (
          <button className="button button--ghost" type="button" onClick={() => setIsEditing(true)}>
            <Pencil size={16} aria-hidden="true" /> Edit Subject
          </button>
        )}
      </header>

      {storageError && (
        <div className="subjects-notice" role="alert">
          <p>{storageError}</p>
          {recoveryNeeded && <button className="button button--ghost button--sm" type="button" onClick={recoverSubjects}>Use starter Subjects</button>}
        </div>
      )}

      {isEditing && (
        <section className="subjects-form-panel" aria-labelledby="edit-subject-heading">
          <h2 id="edit-subject-heading" className="heading-sm">Subject identity</h2>
          <SubjectIdentityForm
            initialValues={subject}
            submitLabel="Save changes"
            onSubmit={handleIdentitySave}
            onCancel={() => setIsEditing(false)}
          />
        </section>
      )}

      <section className="subject-schedule" aria-labelledby="usual-days-heading">
        <div>
          <h2 id="usual-days-heading" className="heading-sm">Usual school days</h2>
          <p>Use this as a planning guide. Selecting a day does not create daily work.</p>
        </div>
        <div className="subject-weekdays" aria-label="Usual school days">
          {WEEKDAYS.map(([day, label]) => {
            const selected = subject.usualDays.includes(day)
            return (
              <button
                key={day}
                className={`subject-weekday ${selected ? 'subject-weekday--selected' : ''}`}
                type="button"
                aria-pressed={selected}
                onClick={() => toggleDay(day)}
              >
                {label}
              </button>
            )
          })}
        </div>
      </section>

      <section className="subject-planning-placeholder" aria-labelledby="planning-heading">
        <h2 id="planning-heading" className="heading-sm">Daily planning</h2>
        <p>Dated plans and resource links will be added in the next feature.</p>
      </section>

      <section className="subject-archive" aria-labelledby="archive-heading">
        <div>
          <h2 id="archive-heading" className="heading-sm">Remove from active Subjects</h2>
          <p>Archiving keeps the Subject record while removing it from {childName}&apos;s active list.</p>
        </div>
        {confirmArchive ? (
          <div className="subject-archive__confirm">
            <p>Archive {subject.name}?</p>
            <button className="button button--ghost subject-archive__button" type="button" onClick={handleArchive}>Yes, archive</button>
            <button className="button button--ghost" type="button" onClick={() => setConfirmArchive(false)}>Cancel</button>
          </div>
        ) : (
          <button className="button button--ghost subject-archive__button" type="button" onClick={() => setConfirmArchive(true)}>Archive Subject</button>
        )}
      </section>
    </main>
  )
}
