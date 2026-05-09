import {
  BookOpen,
  FlaskConical,
  Landmark,
  PenLine,
  Ruler,
} from 'lucide-react'
import ResourcePill from './ResourcePill'

//ANCHOR - Subject icon map

const SUBJECT_ICONS = {
  Math: Ruler,
  Science: FlaskConical,
  'Language Arts': BookOpen,
  Composition: PenLine,
  History: Landmark,
}

//SECTION - <CARD COMPONENT>

export default function SubjectContinuityCard({ subject, onOpen }) {
  const Icon = SUBJECT_ICONS[subject.subjectArea] ?? BookOpen

  function handleKeyDown(event) {
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    onOpen?.()
  }

  return (
    <article
      className="today-card subject-continuity-card"
      role="link"
      tabIndex={0}
      style={{
        '--today-card-accent': subject.accentColor,
        '--subject-accent': subject.accentColor,
      }}
      onClick={onOpen}
      onKeyDown={handleKeyDown}
    >
      <div className="today-card__stripe subject-continuity-card__stripe" aria-hidden="true" />

      {/*ANCHOR - header */}
      <div className="today-card__header subject-continuity-card__header">
        <div className="today-card__mark subject-continuity-card__icon" aria-hidden="true">
          <Icon size={18} strokeWidth={1.75} />
        </div>

        <div>
          <p className="today-card__label">{subject.title}</p>
          <h3 className="today-card__title">{subject.currentUnit}</h3>
          <span className="today-card__meta">{subject.weekLabel} · {subject.subjectArea}</span>
        </div>
      </div>

      {/*ANCHOR - previous */}
      <div className="subject-continuity-card__previous">
        <span>Previous</span>
        <p>{subject.previousUnit}</p>
      </div>

      {/*ANCHOR - resource buttons */}
      <div className="today-card__resources subject-continuity-card__resources" aria-label={`${subject.title} resources`}>
        {subject.resources.map(resource => (
          <ResourcePill key={resource.id} resource={resource} />
        ))}
      </div>
    </article>
  )
}
//!SECTION
