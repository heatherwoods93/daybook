// src/components/screens/Today/Today.jsx
// Home / Today screen.
// The global ConversationalInput remains the single capture surface.

//ANCHOR - Imports

import './Today.css'
import { useState } from 'react'
import {
  BookOpen,
  Calculator,
  FlaskConical,
  FolderOpen,
  Globe2,
  MoreHorizontal,
  NotebookPen,
  Palette,
  PenLine,
} from 'lucide-react'
import { useApp } from '../../../context/AppContext'
import AttendanceWidget from './AttendanceWidget'

//ANCHOR - Preview data

const PROJECTS = [
  {
    id: 'shark-research',
    title: 'Shark Research Project',
    status: 'active',
    origin: 'started by you',
    lastActive: '2 days ago',
    recent: ['Shark documentary', 'Shark facts page'],
  },
  {
    id: 'fiction-writing',
    title: 'Fiction Writing Project',
    status: 'paused',
    origin: 'long-running project',
    lastActive: 'last week',
    recent: ['Chapter outline draft'],
  },
]

const SUBJECT_TAGS = {
  algebra: 'math',
  biology: 'science',
  history: 'history',
  literature: 'language arts',
  writing: 'writing',
}

//ANCHOR - Subject display helpers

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
  if (/(literature|reading|language)/.test(name)) return 'language arts'
  if (/writing/.test(name)) return 'writing'
  if (/(history|geography|social studies)/.test(name)) return 'history'
  if (/(art|drawing|painting)/.test(name)) return 'music/art'
  if (/(music|piano|guitar)/.test(name)) return 'music/art'
  return null
}

//ANCHOR - Learning card theme helpers

function getLearningColor(kind) {
  const colors = {
    'language arts': '#a86f83',
    science: '#8f9668',
    history: '#e3a55f',
    math: '#e26d5c',
    'music/art': '#f0a07d',
    writing: '#9b7aa8',
    project: '#aa7a5f',
  }

  return colors[kind] ?? colors.project
}

function getLearningIcon(kind) {
  const icons = {
    'language arts': BookOpen,
    science: FlaskConical,
    history: Globe2,
    math: Calculator,
    'music/art': Palette,
    writing: PenLine,
    project: FolderOpen,
  }

  return icons[kind] ?? FolderOpen
}

//ANCHOR - Activity formatting

function formatActivityTime(createdAt) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(createdAt))
}

//ANCHOR - Activity log item

function ActivityLogItem({ activity, onDelete, onDismissTag, onSave }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(activity.text)
  const dismissedTagIds = activity.dismissedTagIds ?? []
  const visibleTags = activity.tags
    .filter(tag => tag.type !== 'action' && !dismissedTagIds.includes(tag.id))
    .slice(0, 3)

  //ANCHOR - Activity editing handlers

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
              Save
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

//ANCHOR - Today screen

export default function Today() {
  //ANCHOR - App state

  const {
    activeChild,
    activityEvents,
    addActivityEvent,
    deleteActivityEvent,
    dismissActivityTag,
    setActiveScreen,
    setActiveSubjectId,
    subjectsByChild,
    updateActivityEvent,
  } = useApp()
  const subjects = subjectsByChild[activeChild.id] ?? []

  //ANCHOR - Logging handlers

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

  //ANCHOR - Unified learning items

  const learningItems = [
    ...subjects.map(subject => {
      const kind = getSubjectTag(subject) ?? getSubjectLabel(subject)
      const lesson = getLessonLabel(subject)

      return {
        id: `subject-${subject.id}`,
        kind,
        title: subject.name,
        subtitle: getUnitLabel(subject) ?? getCurriculumTitle(subject),
        body: lesson,
        onLog: () => handleLogCurriculum(subject, lesson),
        onView: () => {
          setActiveSubjectId(subject.id)
          setActiveScreen('subjects')
        },
      }
    }),
    ...PROJECTS.map(project => ({
      id: `project-${project.id}`,
      kind: 'project',
      title: project.title,
      body: project.recent[project.recent.length - 1] ?? project.origin,
      onLog: () => handleLogProject(project),
    })),
  ]
  const recentActivities = activityEvents
    .filter(activity => activity.childId === activeChild.id)
    .slice(0, 6)

  return (
    <main className="screen today-screen">
      {/*ANCHOR - Today's Learning section */}
      <section className="home-section" aria-labelledby="today-learning-heading">
        <div className="home-section__header">
          <h2 id="today-learning-heading" className="home-section__title">Today's Learning</h2>

          <div className="home-section__actions">
            <button
              className="button button--ghost"
              onClick={() => setActiveScreen('planner')}
            >
              View full schedule
            </button>
            <button className="button button--primary">+ Add learning</button>
          </div>
        </div>

        <div className="learning-grid">
          {learningItems.map(item => {
            const Icon = getLearningIcon(item.kind)
            const learningColor = getLearningColor(item.kind)

            return (
              <article
                key={item.id}
                className="learning-card"
                style={{ '--learning-color': learningColor }}
              >
                <div className="learning-card__header">
                  <div className="learning-card__icon">
                    <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                  </div>

                  <div className="learning-card__heading">
                    <h3 className="learning-card__title">{item.title}</h3>
                    <p className="learning-card__subtitle">{item.subtitle}</p>
                  </div>

                  <button
                    className="learning-card__more"
                    type="button"
                    aria-label={`More options for ${item.title}`}
                  >
                    <MoreHorizontal size={18} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                </div>

                <div className="learning-card__body">
                  {item.body}
                </div>

                <div className="learning-card__actions">
                  <button
                    className="learning-card__action learning-card__action--log"
                    onClick={item.onLog}
                  >
                    Log
                  </button>
                  <button
                    className="learning-card__action learning-card__action--view"
                    onClick={item.onView}
                  >
                    View
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/*ANCHOR - Activity and attendance section */}
      <section className="home-section home-section--split" aria-labelledby="activity-heading">
        <div className="activity-panel">
          <div className="home-section__header home-section__header--compact">
            <div>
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
