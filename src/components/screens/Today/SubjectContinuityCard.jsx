import './SubjectContinuityCard.css'
import {
  BookOpen,
  FlaskConical,
  Landmark,
  PenLine,
  Ruler,
} from 'lucide-react'
import ResourcePill from './ResourcePill'

const SUBJECT_ICONS = {
  Math: Ruler,
  Science: FlaskConical,
  'Language Arts': BookOpen,
  Composition: PenLine,
  History: Landmark,
}

export default function SubjectContinuityCard({ subject }) {
  const Icon = SUBJECT_ICONS[subject.subjectArea] ?? BookOpen

  return (
    <article className="subject-continuity-card" style={{ '--subject-accent': subject.accentColor }}>
      <div className="subject-continuity-card__stripe" aria-hidden="true" />

      <div className="subject-continuity-card__header">
        <div className="subject-continuity-card__icon" aria-hidden="true">
          <Icon size={18} strokeWidth={1.75} />
        </div>

        <div>
          <p>{subject.title}</p>
          <h3>{subject.currentUnit}</h3>
          <span>{subject.weekLabel} · {subject.subjectArea}</span>
        </div>
      </div>

      <div className="subject-continuity-card__previous">
        <span>Previous</span>
        <p>{subject.previousUnit}</p>
      </div>

      <div className="subject-continuity-card__resources" aria-label={`${subject.title} resources`}>
        {subject.resources.map(resource => (
          <ResourcePill key={resource.id} resource={resource} />
        ))}
      </div>
    </article>
  )
}
