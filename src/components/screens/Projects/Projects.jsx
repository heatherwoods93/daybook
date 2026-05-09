// src/components/screens/Projects/Projects.jsx
// Project overview and project detail screen.

import '../Today/Today.css'
import './Projects.css'
import {
  ArrowLeft,
  Check,
  ExternalLink,
  FileText,
  Film,
  FolderOpen,
  MoreHorizontal,
  Plus,
} from 'lucide-react'
import { useApp } from '../../../context/AppContext'
import { ACTIVE_PROJECTS, PROJECT_PLAN_WEEKS } from '../../../data/projects'
import SectionPanel from '../../common/SectionPanel'
import ProjectCard from '../Today/ProjectCard'
import ResourcePill from '../Today/ResourcePill'

//SECTION - STATIC CONFIG

const PLAN_SELECTED_WEEK_ID = 'week-2'

const PLAN_RESOURCE_ICONS = {
  drive: FolderOpen,
  video: Film,
  doc: FileText,
}

//!SECTION

//SECTION - <PROJECTS SCREEN COMPONENT>

export default function Projects() {
  const { activeProjectId, setActiveProjectId } = useApp()
  const activeProject = ACTIVE_PROJECTS.find(project => project.id === activeProjectId)

  if (activeProject) {
    return (
      <ProjectDetail
        project={activeProject}
        onBack={() => setActiveProjectId(null)}
      />
    )
  }

  return (
    <main className="screen projects-screen">
      {/*ANCHOR - Page header */}
      <header className="projects-page-header">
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
              onOpen={() => setActiveProjectId(project.id)}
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
  return (
    <main className="screen projects-screen">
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

        <div className="project-detail-page__sections">
          <SectionPanel
            title="Plan"
            description="Our roadmap for this project."
            action={(
              <button className="project-plan__add-week" type="button">
                <Plus size={15} strokeWidth={1.9} aria-hidden="true" />
                Add week
              </button>
            )}
          >
            <ProjectPlan />
          </SectionPanel>

          <SectionPanel
            title="Project Notes"
            description="Loose ideas, questions, and next bits to remember."
            action={<button className="project-detail-page__panel-action" type="button">+ Add note</button>}
          >
            <div className="project-detail-page__notes">
              <p>No project notes yet.</p>
            </div>
          </SectionPanel>

          <SectionPanel
            title="Related Activity"
            description="Recent momentum connected to this project."
            action={<button className="project-detail-page__panel-action" type="button">View all</button>}
          >
            <div className="project-detail-page__activity">
              <ul>
                {project.recentActivity.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </SectionPanel>
        </div>

      </section>
    </main>
  )
}

//!SECTION

//SECTION - <PROJECT PLAN COMPONENT>

function ProjectPlan() {
  const selectedWeek = PROJECT_PLAN_WEEKS.find(week => week.id === PLAN_SELECTED_WEEK_ID) ?? PROJECT_PLAN_WEEKS[0]

  return (
    <div className="project-plan">
      {/*ANCHOR - Week selector */}
      <div className="project-plan__weeks" aria-label="Project weeks">
        {PROJECT_PLAN_WEEKS.map(week => (
          <button
            key={week.id}
            className={[
              'project-plan__week',
              week.status === 'completed' ? 'project-plan__week--completed' : '',
              week.id === selectedWeek.id ? 'project-plan__week--active' : '',
            ].filter(Boolean).join(' ')}
            type="button"
            aria-current={week.id === selectedWeek.id ? 'true' : undefined}
          >
            <span className="project-plan__week-topline">
              {week.label}
              {week.status === 'completed' && (
                <span className="project-plan__week-check" aria-label="Completed">
                  <Check size={11} strokeWidth={2.2} aria-hidden="true" />
                </span>
              )}
            </span>
            <span>{week.dateRange}</span>
            <strong>{week.focus}</strong>
          </button>
        ))}
      </div>

      {/*ANCHOR - Selected week */}
      <div className="project-plan__selected-week">
        <h3>{selectedWeek.label} - {selectedWeek.focus}</h3>

        <div className="project-plan__selected-grid">
          <div className="project-plan__goals">
            <h4>Goals</h4>
            <ul>
              {selectedWeek.goals.map(goal => (
                <li key={goal}>{goal}</li>
              ))}
            </ul>
          </div>

          <div className="project-plan__resources">
            <div className="project-plan__resources-header">
              <h4>Resources</h4>
              <button type="button">+ Add resource</button>
            </div>

            <div className="project-plan__resource-list">
              {selectedWeek.resources.map(resource => (
                <PlanResourceRow key={resource.id} resource={resource} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PlanResourceRow({ resource }) {
  const Icon = PLAN_RESOURCE_ICONS[resource.type] ?? FileText

  return (
    <div className="project-plan__resource-row">
      <div className="project-plan__resource-icon" aria-hidden="true">
        <Icon size={17} strokeWidth={1.75} />
      </div>

      <div className="project-plan__resource-text">
        <strong>{resource.label}</strong>
        <span>{resource.source}</span>
      </div>

      <div className="project-plan__resource-actions">
        <button type="button" aria-label={`Open ${resource.label}`}>
          <ExternalLink size={15} strokeWidth={1.75} aria-hidden="true" />
        </button>
        <button type="button" aria-label={`More options for ${resource.label}`}>
          <MoreHorizontal size={16} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

//!SECTION
