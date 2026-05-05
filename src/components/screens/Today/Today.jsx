// src/components/screens/Today/Today.jsx
// Home / Today screen.
// This version shifts Today away from checklist/progress pressure and toward:
//   - active learning threads (Projects)
//   - curriculum position (Learning Areas)
//   - a calm activity feed (what happened)
// The global ConversationalInput remains the single capture surface.

import './Today.css'
import { useState } from 'react'
import { useApp } from '../../../context/AppContext'
import AttendanceWidget from './AttendanceWidget'

const PROJECTS = [
  {
    id: 'shark-research',
    title: 'Shark Research Project',
    status: 'active',
    origin: 'started by you',
    lastActive: '2 days ago',
    recent: ['watched shark documentary', 'started shark facts page'],
  },
  {
    id: 'fiction-writing',
    title: 'Fiction Writing',
    status: 'paused',
    origin: 'long-running project',
    lastActive: 'last week',
    recent: ['drafted chapter notes'],
  },
]

const PROJECT_SUGGESTIONS = [
  {
    id: 'minecraft-hotel',
    title: 'Minecraft Hotel Build',
    reason: 'based on recent building activity',
  },
]

const SUBJECT_TAGS = {
  algebra: 'math',
  biology: 'science',
  history: 'history',
  literature: 'language arts',
  writing: 'language arts',
}

function getSubjectLabel(subject) {
  return subject.area ?? subject.category ?? subject.name ?? 'Learning area'
}

function getCurriculumTitle(subject) {
  return subject.curriculum ?? subject.program ?? subject.title ?? subject.name ?? 'Curriculum'
}

function getUnitLabel(subject) {
  return subject.unit ?? subject.unitTitle ?? subject.currentUnit ?? null
}

function getLessonLabel(subject) {
  return subject.lesson ?? subject.currentLesson ?? subject.lessonTitle ?? subject.nextLesson ?? 'Log today\'s work'
}

function getSubjectTag(subject) {
  const idTag = SUBJECT_TAGS[subject.id]
  if (idTag) return idTag

  const name = String(subject.name ?? '').toLowerCase()
  if (/(math|algebra|geometry)/.test(name)) return 'math'
  if (/(science|biology|chemistry|physics)/.test(name)) return 'science'
  if (/(literature|reading|writing|language)/.test(name)) return 'language arts'
  if (/(history|geography|social studies)/.test(name)) return 'history'
  if (/(art|drawing|painting)/.test(name)) return 'art'
  if (/(music|piano|guitar)/.test(name)) return 'music'
  if (/(coding|technology|computer|programming)/.test(name)) return 'coding/tech'
  return null
}

function formatActivityTime(createdAt) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(createdAt))
}

function ActivityLogItem({ activity, onDelete, onDismissTag, onSave }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(activity.text)
  const dismissedTagIds = activity.dismissedTagIds ?? []
  const visibleTags = activity.tags
    .filter(tag => tag.type !== 'action' && !dismissedTagIds.includes(tag.id))
    .slice(0, 3)

  function commitEdit() {
    const trimmed = draft.trim()
    if (!trimmed) {
      setDraft(activity.text)
      setIsEditing(false)
      return
    }

    if (trimmed !== activity.text) {
      onSave(activity.id, trimmed)
    }
    setIsEditing(false)
  }

  function handleEditBlur(e) {
    if (e.currentTarget.contains(e.relatedTarget)) return
    commitEdit()
  }

  function handleEditKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault()
      commitEdit()
    }
  }

  return (
    <article className="activity-item">
      {isEditing ? (
        <div className="activity-item__edit" onBlur={handleEditBlur}>
          <div className="activity-item__edit-field">
            <input
              className="activity-item__input"
              value={draft}
              onChange={e => setDraft(e.target.value)}
              onKeyDown={handleEditKeyDown}
              autoFocus
            />
            <button
              className="activity-item__save-button"
              type="button"
              onClick={commitEdit}
              aria-label="Save activity"
            >
              ✓
            </button>
          </div>

          {visibleTags.length > 0 && (
            <div className="activity-item__tags" aria-label="Suggested tags">
              {visibleTags.map(tag => (
                <span key={tag.id} className="activity-tag">
                  {tag.label}
                  <button
                    className="activity-tag__dismiss"
                    type="button"
                    onClick={() => onDismissTag(activity.id, tag.id)}
                    aria-label={`Dismiss ${tag.label} tag`}
                  >
                    x
                  </button>
                </span>
              ))}
            </div>
          )}

          <div className="activity-item__edit-actions">
            <button
              className="activity-item__delete-button"
              type="button"
              onClick={() => onDelete(activity.id)}
            >
              Delete entry
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="activity-item__main">
            <div>
              <p>{activity.text}</p>
              <span>{formatActivityTime(activity.createdAt)}</span>
            </div>
            <button
              className="activity-item__edit-button"
              onClick={() => setIsEditing(true)}
              aria-label="Edit activity"
            >
              ✎
            </button>
          </div>

          {visibleTags.length > 0 && (
            <div className="activity-item__tags" aria-label="Suggested tags">
              {visibleTags.map(tag => (
                <span key={tag.id} className="activity-tag">{tag.label}</span>
              ))}
            </div>
          )}
        </>
      )}
    </article>
  )
}

export default function Today() {
  const {
    activeChild,
    activityEvents,
    addActivityEvent,
    deleteActivityEvent,
    dismissActivityTag,
    subjectsByChild,
    updateActivityEvent,
  } = useApp()
  const subjects = subjectsByChild[activeChild.id] ?? []
  const recentActivities = activityEvents
    .filter(activity => activity.childId === activeChild.id)
    .slice(0, 6)

  function handleLogProject(project) {
    addActivityEvent(`Worked on ${project.title}`, {
      childId: activeChild.id,
      projectId: project.id,
      source: 'project_card',
    })
  }

  function handleLogCurriculum(subject, lesson) {
    const subjectTag = getSubjectTag(subject)

    addActivityEvent(`Worked on ${subject.name}: ${lesson}`, {
      childId: activeChild.id,
      source: 'curriculum_card',
      subjectId: subject.id,
      tagHints: subjectTag ? [{ label: subjectTag, type: 'domain' }] : [],
    })
  }

  return (
    <main className="screen today-screen">
      <section className="card card--dark home-banner" aria-labelledby="today-heading">
        <div>
          <p className="home-banner__eyebrow">Today</p>
          <h1 id="today-heading" className="home-banner__title">Ready when you are.</h1>
          <p className="home-banner__copy">
            Projects, curriculum, and recent activity are gathered here. Add anything from the bar below when it happens.
          </p>
        </div>

        <div className="home-banner__chips" aria-label="Current school context">
          <span className="home-banner__chip">📅 Day B</span>
          <span className="home-banner__chip">🌿 Week 32</span>
        </div>
      </section>

      <section className="home-section" aria-labelledby="projects-heading">
        <div className="home-section__header">
          <div>
            <p className="section-kicker">Ongoing</p>
            <h2 id="projects-heading" className="home-section__title">Projects</h2>
          </div>
          <button className="button button--ghost button--sm">+ Add project</button>
        </div>

        <div className="projects-grid">
          {PROJECTS.map(project => (
            <article key={project.id} className={`project-card project-card--${project.status}`}>
              <div className="project-card__header">
                <div>
                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__meta">{project.origin} · last active {project.lastActive}</p>
                </div>
                {project.status === 'paused' && (
                  <span className="badge badge--outline">Paused</span>
                )}
              </div>

              <ul className="project-card__recent" aria-label={`Recent activity for ${project.title}`}>
                {project.recent.map(item => <li key={item}>{item}</li>)}
              </ul>

              <div className="project-card__actions">
                <button
                  className="button button--primary button--sm"
                  onClick={() => handleLogProject(project)}
                >
                  Log
                </button>
                <button className="button button--ghost button--sm">View</button>
              </div>
            </article>
          ))}
        </div>

        {PROJECT_SUGGESTIONS.length > 0 && (
          <details className="project-suggestions">
            <summary>Possible projects ({PROJECT_SUGGESTIONS.length})</summary>
            <div className="project-suggestions__list">
              {PROJECT_SUGGESTIONS.map(suggestion => (
                <article key={suggestion.id} className="project-suggestion-card">
                  <div>
                    <h3>{suggestion.title}</h3>
                    <p>{suggestion.reason}</p>
                  </div>
                  <div className="project-suggestion-card__actions">
                    <button className="button button--ghost button--sm">Add</button>
                    <button className="button button--ghost button--sm">Dismiss</button>
                  </div>
                </article>
              ))}
            </div>
          </details>
        )}
      </section>

      <section className="home-section" aria-labelledby="learning-areas-heading">
        <div className="home-section__header">
          <div>
            <p className="section-kicker">Curriculum</p>
            <h2 id="learning-areas-heading" className="home-section__title">Learning Areas</h2>
          </div>
          <button className="button button--ghost button--sm">+ Add area</button>
        </div>

        <div className="learning-grid">
          {subjects.map(subject => {
            const area = getSubjectLabel(subject)
            const curriculum = getCurriculumTitle(subject)
            const unit = getUnitLabel(subject)
            const lesson = getLessonLabel(subject)

            return (
              <article key={subject.id} className="learning-card">
                <div className="learning-card__topline">
                  <span className="learning-card__tag">{area}</span>
                  {subject.done && <span className="badge badge--done">Logged</span>}
                </div>

                <h3 className="learning-card__title">{curriculum}</h3>
                {unit && <p className="learning-card__unit">{unit}</p>}

                <div className="learning-card__lesson">
                  <span className="learning-card__lesson-label">Current lesson</span>
                  <span className="learning-card__lesson-title">{lesson}</span>
                </div>

                <div className="learning-card__actions">
                  <button
                    className="button button--primary button--sm"
                    onClick={() => handleLogCurriculum(subject, lesson)}
                  >
                    Log
                  </button>
                  <button className="button button--ghost button--sm">Adjust</button>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="home-section home-section--split" aria-labelledby="activity-heading">
        <div className="activity-panel">
          <div className="home-section__header home-section__header--compact">
            <div>
              <p className="section-kicker">Captured</p>
              <h2 id="activity-heading" className="home-section__title">Activity Log</h2>
            </div>
          </div>

          <div className="activity-list">
            {recentActivities.length > 0 ? (
              recentActivities.map(activity => (
                <ActivityLogItem
                  key={activity.id}
                  activity={activity}
                  onDelete={deleteActivityEvent}
                  onDismissTag={dismissActivityTag}
                  onSave={updateActivityEvent}
                />
              ))
            ) : (
              <p className="activity-list__empty">
                Activity you log from the bar below will gather here.
              </p>
            )}
          </div>
        </div>

        <AttendanceWidget />
      </section>
    </main>
  )
}
