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

function formatActivityTime(createdAt) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(createdAt))
}

function ActivityLogItem({ activity, onSave }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(activity.text)
  const visibleTags = activity.tags.slice(0, 3)

  function handleCancel() {
    setDraft(activity.text)
    setIsEditing(false)
  }

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = draft.trim()
    if (!trimmed) return

    onSave(activity.id, trimmed)
    setIsEditing(false)
  }

  return (
    <article className="activity-item">
      {isEditing ? (
        <form className="activity-item__edit" onSubmit={handleSubmit}>
          <input
            className="input activity-item__input"
            value={draft}
            onChange={e => setDraft(e.target.value)}
            autoFocus
          />
          <div className="activity-item__actions">
            <button className="button button--primary button--sm" type="submit">Save</button>
            <button className="button button--ghost button--sm" type="button" onClick={handleCancel}>Cancel</button>
          </div>
        </form>
      ) : (
        <>
          <div className="activity-item__main">
            <div>
              <p>{activity.text}</p>
              <span>{formatActivityTime(activity.createdAt)}</span>
            </div>
            <button className="button button--ghost button--sm" onClick={() => setIsEditing(true)}>
              Edit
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
  const { activeChild, activityEvents, subjectsByChild, toggleSubject, updateActivityEvent } = useApp()
  const subjects = subjectsByChild[activeChild.id] ?? []
  const recentActivities = activityEvents
    .filter(activity => activity.childId === activeChild.id)
    .slice(0, 6)

  function handleLogCurriculum(subjectId) {
    // Temporary bridge to existing seed-state behavior.
    // Later: replace this with addActivityEvent({ source: 'curriculum_card', subjectId }).
    toggleSubject(activeChild.id, subjectId)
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
                <button className="button button--primary button--sm">Log</button>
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
                    onClick={() => handleLogCurriculum(subject.id)}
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
