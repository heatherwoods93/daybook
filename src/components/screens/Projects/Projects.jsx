// src/components/screens/Projects/Projects.jsx
// Project overview and project detail screen.

import '../Today/Today.css'
import './Projects.css'
import '../../../styles/layout.css'
import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  CalendarCheck,
  Check,
  ClipboardList,
  ExternalLink,
  Edit3,
  FileText,
  Film,
  FolderPlus,
  FolderOpen,
  MoreHorizontal,
  NotebookPen,
  Paperclip,
  Plus,
  Upload,
} from 'lucide-react'
import { ACTIVE_PROJECTS, PROJECT_PLAN_WEEKS } from '../../../data/projects'
import { getLocalFile, saveLocalFile } from '../../../utils/localFileStore'
import SectionPanel from '../../common/SectionPanel'
import ProjectCard from '../Today/ProjectCard'
import ResourcePill from '../Today/ResourcePill'

//SECTION - STATIC CONFIG

const PLAN_SELECTED_WEEK_ID = 'week-2'

const PLAN_RESOURCE_ICONS = {
  reference: FileText,
  folder: FolderOpen,
  document: FileText,
  link: ExternalLink,
  drive: FolderOpen,
  video: Film,
  doc: FileText,
}

const PROJECT_ACTIVITY_TYPE_ICONS = {
  activity: ClipboardList,
  artifact: FileText,
  journal: NotebookPen,
  resource: FolderPlus,
  plan: CalendarCheck,
}

const PROJECT_NOTE_SEED = {
  format: 'markdown',
  content: '- Need to revisit food chains\n- Maya wants to compare sharks and rays\n- Find a short video on reef habitats',
}

const EMPTY_RESOURCE_DRAFT = {
  type: 'reference',
  title: '',
  sourceLabel: '',
}

const EMPTY_ATTACHMENT_DRAFT = {
  title: '',
  file: null,
}

const PROJECT_ACTIVITY_EVENTS = [
  {
    id: 'activity-may-16',
    dateLabel: { day: 'Monday', date: 'May 16' },
    type: 'Activity',
    typeKey: 'activity',
    body: 'Watched shark documentary and paused to compare reef habitats with open ocean hunting grounds.',
    meta: ['Science', '45 min'],
    accent: 'var(--color-sage-mid)',
  },
  {
    id: 'journal-may-14',
    dateLabel: { day: 'Tuesday', date: 'May 14' },
    type: 'Reflection',
    typeKey: 'journal',
    body: 'Maya wondered why some sharks stay near reefs while others migrate through open ocean.',
    meta: ['Observation'],
    accent: 'var(--color-coral)',
  },
  {
    id: 'activity-may-12',
    dateLabel: { day: 'Wednesday', date: 'May 12' },
    type: 'Milestone',
    typeKey: 'artifact',
    body: 'Completed outline for the shark habitat comparison notes.',
    meta: ['Writing', 'Research'],
    accent: 'var(--color-tangerine)',
  },
  {
    id: 'activity-may-9',
    dateLabel: { day: 'Friday', date: 'May 9' },
    type: 'Activity',
    typeKey: 'activity',
    body: 'Toured the local shark aquarium and sketched questions about rays, reef tanks, and feeding behavior.',
    meta: ['Field trip', 'Observation'],
    accent: 'var(--color-sage-mid)',
  },
  {
    id: 'journal-may-7',
    dateLabel: { day: 'Wednesday', date: 'May 7' },
    type: 'Activity',
    typeKey: 'artifact',
    body: 'Started a food web sketch with plankton, reef fish, rays, and reef sharks.',
    meta: ['Science', 'Drawing'],
    accent: 'var(--color-terracotta)',
  },
]

//!SECTION

//SECTION - <PROJECTS SCREEN COMPONENT>

export default function Projects() {
  const navigate = useNavigate()
  const { projectId } = useParams()
  const activeProject = ACTIVE_PROJECTS.find(project => project.id === projectId)

  if (projectId && !activeProject) {
    return <Navigate to="/parent/projects" replace />
  }

  if (activeProject) {
    return (
      <ProjectDetail
        project={activeProject}
        onBack={() => navigate('/parent/projects')}
      />
    )
  }

  return (
    <main className="main-wrapper">
      {/*ANCHOR - Page header */}
      <header className="page-header">
        <div>
          <h1>Projects</h1>
          <p>Active learning streams, resources, and recent momentum.</p>
        </div>

        <button className="button button--primary projects-new-project" type="button">
          <Plus size={16} strokeWidth={2} aria-hidden="true" />
          New Project
        </button>
      </header>

      {/*ANCHOR - Project list */}
      <section className="projects-overview" aria-labelledby="projects-overview-heading">
        <div className="today-section-header">
          <div className="today-section-header__title-row">
            <h2 id="projects-overview-heading">Current Projects</h2>
            <span>{ACTIVE_PROJECTS.length}</span>
          </div>
        </div>

        <div className="project-stack">
          {ACTIVE_PROJECTS.map(project => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={() => navigate(`/parent/projects/${project.id}`)}
            />
          ))}
        </div>
      </section>
    </main>
  )
}

//!SECTION

//SECTION - <PROJECT DETAIL COMPONENT>

function ProjectDetail({ project, onBack }) {
  const [projectNote, setProjectNote] = useState('')
  const [noteStatus, setNoteStatus] = useState('Saved')
  const storageKey = `daybook:project-notes:${project.id}`

  useEffect(() => {
    setProjectNote(window.localStorage.getItem(storageKey) ?? PROJECT_NOTE_SEED.content)
    setNoteStatus('Saved')
  }, [storageKey])

  useEffect(() => {
    setNoteStatus('Saving...')

    const saveTimer = window.setTimeout(() => {
      window.localStorage.setItem(storageKey, projectNote)
      setNoteStatus('Saved')
    }, 500)

    return () => window.clearTimeout(saveTimer)
  }, [projectNote, storageKey])

  return (
    <main className="main-wrapper main-wrapper--project-detail">
      <button className="projects-back-button" type="button" onClick={onBack}>
        <ArrowLeft size={17} strokeWidth={1.9} aria-hidden="true" />
        Projects
      </button>

      <section
        className="project-detail-page"
        style={{
          '--today-card-accent': project.accentColor,
          '--project-accent': project.accentColor,
        }}
      >
        <div className="project-detail-page__hero">
          {/*ANCHOR - Project header */}
          <header className="project-detail-page__header">
            <div>
              <p className="today-card__label project-card__child">{project.childName}</p>
              <h1>{project.title}</h1>
              <span className="today-card__meta">{project.phase}</span>
            </div>
            <span>{project.lastWorkedOn}</span>
          </header>

          {/*ANCHOR - Project body */}
          <div className="project-detail-page__body">
            <div>
              <h2>Current Focus</h2>
              <p>{project.currentFocus}</p>
            </div>

            <div className="project-detail-page__next">
              <span>Next Step</span>
              <p>{project.nextStep}</p>
            </div>
          </div>
        </div>

        <SectionPanel
          className="project-plan-panel"
          title="Plan"
          description="Our roadmap for this project."
          action={(
            <button className="project-plan__add-week" type="button">
              <Plus size={15} strokeWidth={1.9} aria-hidden="true" />
              Add week
            </button>
          )}
        >
          <ProjectPlan key={project.id} projectId={project.id} />
        </SectionPanel>

        <SectionPanel
          className="project-notes-panel"
          title="Project Notes"
          description="Loose ideas, questions, and next bits to remember."
          action={<span className="project-notes__status">{noteStatus}</span>}
        >
          <ProjectNotesEditor
            value={projectNote}
            onChange={setProjectNote}
            ariaLabel={`${project.title} project notes`}
          />
        </SectionPanel>

        <SectionPanel
          className="project-activity-panel"
          title="Related Activity"
          description="Entries connected to this project."
          action={<button className="project-detail-page__panel-action" type="button">View all</button>}
        >
          <ProjectActivityTimeline entries={PROJECT_ACTIVITY_EVENTS} />
        </SectionPanel>

      </section>
    </main>
  )
}

//!SECTION

//SECTION - <PROJECT ACTIVITY TIMELINE COMPONENT>

function ProjectActivityTimeline({ entries }) {
  return (
    <div className="project-activity-timeline">
      {entries.map(entry => (
        <ProjectActivityTimelineItem key={entry.id} entry={entry} />
      ))}
    </div>
  )
}

function ProjectActivityTimelineItem({ entry }) {
  const Icon = PROJECT_ACTIVITY_TYPE_ICONS[entry.typeKey] ?? ClipboardList

  return (
    <article
      className="project-activity-timeline__item"
      style={{ '--activity-accent': entry.accent }}
    >
      <time className="project-activity-timeline__date">
        <strong>{entry.dateLabel.day}</strong>
        <span>{entry.dateLabel.date}</span>
      </time>

      <div className="project-activity-timeline__rail" aria-hidden="true">
        <span />
      </div>

      <div className="project-activity-timeline__content">
        <div className="project-activity-timeline__type">
          <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>{entry.type}</span>
        </div>

        <p>{entry.body}</p>

        <div className="project-activity-timeline__meta">
          {entry.meta.map(label => (
            <span key={label}>{label}</span>
          ))}
        </div>
      </div>
    </article>
  )
}

//!SECTION

//SECTION - <PROJECT NOTES COMPONENT>

function ProjectNotesEditor({ value, onChange, ariaLabel }) {
  const editorRef = useRef(null)

  useEffect(() => {
    renderMarkdownToEditor(editorRef.current, value)
  }, [value])

  function handleInput() {
    onChange(serializeEditor(editorRef.current))
  }

  function handleKeyDown(event) {
    if (event.key !== 'Enter') return

    const currentLine = getCurrentNoteLine()
    if (!currentLine) return

    event.preventDefault()

    if (currentLine.dataset.list === 'bullet' && !currentLine.textContent.trim()) {
      currentLine.dataset.list = ''
      currentLine.classList.remove('project-notes-editor__line--bullet')
      placeCaretInLine(currentLine)
      handleInput()
      return
    }

    const nextLine = createNoteLine('', currentLine.dataset.list === 'bullet')
    currentLine.after(nextLine)
    placeCaretInLine(nextLine)
    handleInput()
  }

  function toggleBulletList() {
    const line = getCurrentNoteLine() ?? editorRef.current?.querySelector('.project-notes-editor__line')
    if (!line) return

    const isBullet = line.dataset.list === 'bullet'
    line.dataset.list = isBullet ? '' : 'bullet'
    line.classList.toggle('project-notes-editor__line--bullet', !isBullet)
    placeCaretInLine(line)
    handleInput()
  }

  function getCurrentNoteLine() {
    const selection = window.getSelection()
    const node = selection?.anchorNode
    return node?.nodeType === Node.ELEMENT_NODE
      ? node.closest?.('.project-notes-editor__line')
      : node?.parentElement?.closest('.project-notes-editor__line')
  }

  return (
    <div className="project-notes">
      {/*ANCHOR - Toolbar */}
      <div className="project-notes__toolbar" aria-label="Project notes formatting">
        <button type="button" onClick={toggleBulletList} aria-label="Toggle bullet list">
          • List
        </button>
      </div>

      {/*ANCHOR - Editor */}
      <div
        ref={editorRef}
        className="project-notes-editor"
        contentEditable
        role="textbox"
        aria-label={ariaLabel}
        aria-multiline="true"
        data-placeholder="Capture loose ideas, questions, rabbit trails, and things to revisit..."
        onInput={handleInput}
        onKeyDown={handleKeyDown}
        suppressContentEditableWarning
      />
    </div>
  )
}

function renderMarkdownToEditor(editor, markdown) {
  if (!editor) return
  if (document.activeElement === editor) return

  editor.replaceChildren()

  const lines = String(markdown ?? '').split('\n')
  const visibleLines = lines.length ? lines : ['']

  visibleLines.forEach(line => {
    const isBullet = line.trimStart().startsWith('- ')
    const text = isBullet ? line.trimStart().slice(2) : line
    editor.append(createNoteLine(text, isBullet))
  })
}

function createNoteLine(text = '', isBullet = false) {
  const line = document.createElement('div')
  line.className = 'project-notes-editor__line'
  line.dataset.list = isBullet ? 'bullet' : ''
  if (isBullet) line.classList.add('project-notes-editor__line--bullet')
  line.textContent = text
  if (!text) line.append(document.createElement('br'))
  return line
}

function serializeEditor(editor) {
  if (!editor) return ''

  return Array.from(editor.querySelectorAll('.project-notes-editor__line'))
    .map(line => {
      const text = line.textContent.trimEnd()
      return line.dataset.list === 'bullet' ? `- ${text}` : text
    })
    .join('\n')
}

function placeCaretInLine(line) {
  const selection = window.getSelection()
  const range = document.createRange()
  range.selectNodeContents(line)
  range.collapse(false)
  selection.removeAllRanges()
  selection.addRange(range)
}

//!SECTION

//SECTION - <PROJECT PLAN COMPONENT>

function ProjectPlan({ projectId }) {
  const planStorageKey = `daybook:project-plan:${projectId}`
  const [weeks, setWeeks] = useState(() => loadProjectPlanWeeks(planStorageKey))
  const [newGoalText, setNewGoalText] = useState('')
  const [resourceTargetGoalId, setResourceTargetGoalId] = useState(null)
  const [resourceDraft, setResourceDraft] = useState(EMPTY_RESOURCE_DRAFT)
  const [attachmentTargetGoalId, setAttachmentTargetGoalId] = useState(null)
  const [attachmentDraft, setAttachmentDraft] = useState(EMPTY_ATTACHMENT_DRAFT)
  const [attachmentStatus, setAttachmentStatus] = useState('')
  const selectedWeek = weeks.find(week => week.id === PLAN_SELECTED_WEEK_ID) ?? weeks[0]

  useEffect(() => {
    window.localStorage.setItem(planStorageKey, JSON.stringify(weeks))
  }, [planStorageKey, weeks])

  function updateSelectedWeek(updater) {
    setWeeks(prev => prev.map(week =>
      week.id === selectedWeek.id ? updater(week) : week
    ))
  }

  function handleGoalComplete(goal) {
    updateSelectedWeek(week => ({
      ...week,
      goals: week.goals.map(item =>
        item.id === goal.id ? { ...item, completed: !item.completed } : item
      ),
    }))

    // TODO: Later, create or update a meaningful project activity event,
    // e.g. "Completed goal: Watch reef documentary". Avoid plan/admin noise.
  }

  function handleAddGoal() {
    const text = newGoalText.trim()
    if (!text) return

    updateSelectedWeek(week => ({
      ...week,
      goals: [
        ...week.goals,
        {
          id: `goal-${Date.now()}`,
          text,
          completed: false,
          resourceIds: [],
          attachments: [],
        },
      ],
    }))
    setNewGoalText('')
  }

  function openResourceForm(goalId = 'week') {
    setResourceTargetGoalId(goalId)
    setResourceDraft({ ...EMPTY_RESOURCE_DRAFT })
  }

  function closeResourceForm() {
    setResourceTargetGoalId(null)
    setResourceDraft({ ...EMPTY_RESOURCE_DRAFT })
  }

  function handleAddResource() {
    const title = resourceDraft.title.trim()
    if (!title) return

    const resource = {
      id: `resource-${Date.now()}`,
      type: resourceDraft.type,
      title,
      sourceLabel: resourceDraft.sourceLabel.trim() || getResourceTypeLabel(resourceDraft.type),
    }

    updateSelectedWeek(week => ({
      ...week,
      resources: [...week.resources, resource],
      goals: week.goals.map(goal =>
        goal.id === resourceTargetGoalId
          ? { ...goal, resourceIds: [...goal.resourceIds, resource.id] }
          : goal
      ),
    }))
    closeResourceForm()
  }

  function handleAttachGoal(goal) {
    setAttachmentTargetGoalId(goal.id)
    setAttachmentDraft({ ...EMPTY_ATTACHMENT_DRAFT })
    setAttachmentStatus('')
    closeResourceForm()
  }

  function closeAttachmentForm() {
    setAttachmentTargetGoalId(null)
    setAttachmentDraft({ ...EMPTY_ATTACHMENT_DRAFT })
    setAttachmentStatus('')
  }

  async function handleSaveAttachment(goal) {
    if (!attachmentDraft.file) {
      setAttachmentStatus('Choose a file first.')
      return
    }

    const file = attachmentDraft.file
    const id = createLocalId('attachment')
    const storageKey = `project:${projectId}:goal:${goal.id}:attachment:${id}`

    try {
      setAttachmentStatus('Saving...')
      await saveLocalFile(storageKey, file)

      const attachment = {
        id,
        title: attachmentDraft.title.trim(),
        fileName: file.name,
        fileType: file.type || 'application/octet-stream',
        fileSize: file.size,
        storageKey,
        createdAt: new Date().toISOString(),
      }

      updateSelectedWeek(week => ({
        ...week,
        goals: week.goals.map(item =>
          item.id === goal.id
            ? { ...item, attachments: [...(item.attachments ?? []), attachment] }
            : item
        ),
      }))
      closeAttachmentForm()
    } catch (error) {
      console.error('Unable to save local attachment', error)
      setAttachmentStatus('Could not save attachment.')
    }
  }

  async function handleOpenAttachment(attachment) {
    try {
      const file = await getLocalFile(attachment.storageKey)
      if (!file) {
        console.warn(`Missing local attachment blob: ${attachment.storageKey}`)
        return
      }

      const objectUrl = URL.createObjectURL(file)
      window.open(objectUrl, '_blank', 'noopener,noreferrer')
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 60000)
    } catch (error) {
      console.error('Unable to open local attachment', error)
    }
  }

  function handleEditGoal(goal) {
    // TODO: Add lightweight inline goal editing after the plan workflow settles.
    console.info(`Edit placeholder for goal: ${goal.text}`)
  }

  return (
    <div className="project-plan">
      {/*ANCHOR - Week selector */}
      <div className="project-plan__weeks" aria-label="Project weeks">
        {weeks.map((week, index) => (
          <button
            key={week.id}
            className={[
              'project-plan__week',
              week.status === 'complete' ? 'project-plan__week--completed' : '',
              week.id === selectedWeek.id ? 'project-plan__week--active' : '',
            ].filter(Boolean).join(' ')}
            type="button"
            aria-current={week.id === selectedWeek.id ? 'true' : undefined}
          >
            <span className="project-plan__week-topline">
              Week {index + 1}
              {week.status === 'complete' && (
                <span className="project-plan__week-check" aria-label="Completed">
                  <Check size={11} strokeWidth={2.2} aria-hidden="true" />
                </span>
              )}
            </span>
            <span>{week.dateRange}</span>
            <strong>{week.title}</strong>
          </button>
        ))}
      </div>

      {/*ANCHOR - Selected week */}
      <div className="project-plan__selected-week">
        <h3>Week 2 - {selectedWeek.title}</h3>

        <div className="project-plan__selected-grid">
          <div className="project-plan__goals">
            <div className="project-plan__goal-list">
              {selectedWeek.goals.map(goal => (
                <PlanGoalRow
                  key={goal.id}
                  goal={goal}
                  resources={selectedWeek.resources}
                  onToggle={() => handleGoalComplete(goal)}
                  onEdit={() => handleEditGoal(goal)}
                  onAddResource={() => openResourceForm(goal.id)}
                  onAttach={() => handleAttachGoal(goal)}
                  isAddingResource={resourceTargetGoalId === goal.id}
                  resourceDraft={resourceDraft}
                  onResourceDraftChange={setResourceDraft}
                  onCancelResource={closeResourceForm}
                  onSaveResource={handleAddResource}
                  isAddingAttachment={attachmentTargetGoalId === goal.id}
                  attachmentDraft={attachmentDraft}
                  attachmentStatus={attachmentStatus}
                  onAttachmentDraftChange={setAttachmentDraft}
                  onCancelAttachment={closeAttachmentForm}
                  onSaveAttachment={() => handleSaveAttachment(goal)}
                  onOpenAttachment={handleOpenAttachment}
                />
              ))}
            </div>

            <div className="project-plan__add-goal-row">
              <Plus size={15} strokeWidth={1.9} aria-hidden="true" />
              <input
                value={newGoalText}
                onChange={event => setNewGoalText(event.target.value)}
                onKeyDown={event => {
                  if (event.key === 'Enter') handleAddGoal()
                }}
                placeholder="Add a goal, idea, or next step..."
              />
              {newGoalText.trim() && (
                <button type="button" onClick={handleAddGoal}>Add goal</button>
              )}
            </div>
          </div>

          <div className="project-plan__resources">
            <div className="project-plan__resources-header">
              <h4>References</h4>
              <button type="button" onClick={() => openResourceForm('week')}>+ Add resource</button>
            </div>

            {resourceTargetGoalId === 'week' && (
              <PlanResourceForm
                draft={resourceDraft}
                onChange={setResourceDraft}
                onCancel={closeResourceForm}
                onSave={handleAddResource}
              />
            )}

            <div className="project-plan__resource-list">
              {selectedWeek.resources.map(resource => (
                <PlanResourceRow
                  key={resource.id}
                  resource={resource}
                  linkedGoals={selectedWeek.goals.filter(goal => goal.resourceIds.includes(resource.id))}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PlanGoalRow({
  goal,
  resources,
  onToggle,
  onEdit,
  onAddResource,
  onAttach,
  isAddingResource,
  resourceDraft,
  onResourceDraftChange,
  onCancelResource,
  onSaveResource,
  isAddingAttachment,
  attachmentDraft,
  attachmentStatus,
  onAttachmentDraftChange,
  onCancelAttachment,
  onSaveAttachment,
  onOpenAttachment,
}) {
  const linkedResources = resources.filter(resource => goal.resourceIds.includes(resource.id))
  const attachments = goal.attachments ?? []

  return (
    <div className={`project-plan__goal-row ${goal.completed ? 'project-plan__goal-row--completed' : ''}`}>
      <button
        className="project-plan__goal-check"
        type="button"
        aria-pressed={goal.completed}
        aria-label={`${goal.completed ? 'Mark incomplete' : 'Mark complete'}: ${goal.text}`}
        onClick={onToggle}
      >
        {goal.completed && <Check size={12} strokeWidth={2.3} aria-hidden="true" />}
      </button>

      <div className="project-plan__goal-content">
        <span>{goal.text}</span>
        {linkedResources.length > 0 && (
          <div className="project-plan__goal-resources" aria-label="Linked resources">
            {linkedResources.map(resource => (
              <PlanGoalResourcePill key={resource.id} resource={resource} />
            ))}
          </div>
        )}

        {attachments.length > 0 && (
          <div className="project-plan__goal-attachments" aria-label="Attached work">
            {attachments.map(attachment => (
              <PlanGoalAttachmentPill
                key={attachment.id}
                attachment={attachment}
                onOpen={() => onOpenAttachment(attachment)}
              />
            ))}
          </div>
        )}

        {isAddingResource && (
          <PlanResourceForm
            className="project-plan__goal-inline-form"
            draft={resourceDraft}
            onChange={onResourceDraftChange}
            onCancel={onCancelResource}
            onSave={onSaveResource}
          />
        )}

        {isAddingAttachment && (
          <PlanAttachmentForm
            draft={attachmentDraft}
            status={attachmentStatus}
            onChange={onAttachmentDraftChange}
            onCancel={onCancelAttachment}
            onSave={onSaveAttachment}
          />
        )}
      </div>

      <div className="project-plan__goal-actions">
        <button
          className="project-plan__goal-edit"
          type="button"
          aria-label={`Edit goal: ${goal.text}`}
          onClick={onEdit}
        >
          <Edit3 size={14} strokeWidth={1.8} aria-hidden="true" />
        </button>

        <div className="project-plan__goal-action-row">
          <button type="button" onClick={onAddResource}>+ Resource</button>
          <button type="button" onClick={onAttach}>Attach</button>
        </div>
      </div>
    </div>
  )
}

function PlanGoalAttachmentPill({ attachment, onOpen }) {
  const label = attachment.title || attachment.fileName

  return (
    <button
      className="project-plan__goal-attachment"
      type="button"
      onClick={onOpen}
      title={attachment.fileName}
    >
      <Paperclip size={13} strokeWidth={1.8} aria-hidden="true" />
      <span>{label}</span>
      <em>{formatFileSize(attachment.fileSize)}</em>
    </button>
  )
}

function PlanAttachmentForm({ draft, status, onChange, onCancel, onSave }) {
  function updateDraft(field, value) {
    onChange({ ...draft, [field]: value })
  }

  return (
    <div className="project-plan__attachment-form">
      {/* TODO: Replace local IndexedDB blobs with backend storage when project sharing is added. */}
      <div className="project-plan__attachment-fields">
        <label>
          <span>Attachment title</span>
          <input
            value={draft.title}
            onChange={event => updateDraft('title', event.target.value)}
            placeholder="Optional title"
          />
        </label>

        <label className="project-plan__attachment-file">
          <span>Attached work</span>
          <input
            type="file"
            onChange={event => updateDraft('file', event.target.files?.[0] ?? null)}
          />
        </label>
      </div>

      {draft.file && (
        <p className="project-plan__attachment-selected">
          Attachment: {draft.file.name} · {formatFileSize(draft.file.size)}
        </p>
      )}

      <div className="project-plan__attachment-actions">
        <button type="button" onClick={onSave}>Save attachment</button>
        <button type="button" onClick={onCancel}>Cancel</button>
        {status && <span>{status}</span>}
      </div>
    </div>
  )
}

function PlanGoalResourcePill({ resource }) {
  const Icon = PLAN_RESOURCE_ICONS[resource.type] ?? FileText

  return (
    <button
      className={`project-plan__goal-resource project-plan__goal-resource--${resource.type}`}
      type="button"
    >
      <Icon size={13} strokeWidth={1.8} aria-hidden="true" />
      {resource.title}
    </button>
  )
}

function loadProjectPlanWeeks(storageKey) {
  try {
    const storedPlan = window.localStorage.getItem(storageKey)
    if (storedPlan) return normalizeProjectPlanWeeks(JSON.parse(storedPlan))
  } catch (error) {
    console.warn('Unable to load saved project plan', error)
  }

  return normalizeProjectPlanWeeks(PROJECT_PLAN_WEEKS)
}

function normalizeProjectPlanWeeks(weeks) {
  return weeks.map(week => ({
    ...week,
    goals: week.goals.map(goal => ({
      ...goal,
      resourceIds: goal.resourceIds ?? [],
      attachments: goal.attachments ?? [],
    })),
    resources: week.resources ?? [],
  }))
}

function createLocalId(prefix) {
  const id = window.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`
  return `${prefix}-${id}`
}

function formatFileSize(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function PlanResourceForm({ className = '', draft, onChange, onCancel, onSave }) {
  function updateDraft(field, value) {
    onChange({ ...draft, [field]: value })
  }

  function handleUploadPlaceholder() {
    // TODO: Upload storage will be handled in a later local-only IndexedDB workflow.
    console.info('Upload placeholder for project plan resource')
  }

  return (
    <div className={['project-plan__resource-form', className].filter(Boolean).join(' ')}>
      <label>
        <span>Title</span>
        <input
          value={draft.title}
          onChange={event => updateDraft('title', event.target.value)}
          placeholder="Title"
        />
      </label>

      <label>
        <span>Source / link</span>
        <input
          value={draft.sourceLabel}
          onChange={event => updateDraft('sourceLabel', event.target.value)}
          placeholder="Source or link"
        />
      </label>

      <label>
        <span>Type</span>
        <select
          value={draft.type}
          onChange={event => updateDraft('type', event.target.value)}
        >
          <option value="reference">Reference</option>
          <option value="video">Video</option>
          <option value="document">Notes</option>
          <option value="link">Link</option>
          <option value="folder">File / Folder</option>
        </select>
      </label>

      <div className="project-plan__resource-form-actions">
        <button type="button" onClick={handleUploadPlaceholder}>
          <Upload size={13} strokeWidth={1.8} aria-hidden="true" />
          Upload
        </button>
        <button type="button" onClick={onSave}>Save</button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </div>
    </div>
  )
}

function getResourceTypeLabel(type) {
  const labels = {
    reference: 'Reference',
    video: 'Video',
    document: 'Notes',
    link: 'Link',
    folder: 'File/Folder',
  }

  return labels[type] ?? 'Resource'
}

function PlanResourceRow({ resource, linkedGoals = [] }) {
  const Icon = PLAN_RESOURCE_ICONS[resource.type] ?? FileText

  return (
    <div className="project-plan__resource-row">
      <div className="project-plan__resource-icon" aria-hidden="true">
        <Icon size={17} strokeWidth={1.75} />
      </div>

      <div className="project-plan__resource-text">
        <strong>{resource.title}</strong>
        <span>{resource.sourceLabel}</span>
        {linkedGoals.length > 0 && (
          <em>Used for: {linkedGoals.map(goal => goal.text).join(', ')}</em>
        )}
      </div>

      <div className="project-plan__resource-actions">
        <button type="button" aria-label={`Open ${resource.title}`}>
          <ExternalLink size={15} strokeWidth={1.75} aria-hidden="true" />
        </button>
        <button type="button" aria-label={`More options for ${resource.title}`}>
          <MoreHorizontal size={16} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

//!SECTION
