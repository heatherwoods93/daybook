import {
  ChevronRight,
  MoreHorizontal,
} from 'lucide-react'
import ResourcePill from './ResourcePill'

// Card

export default function ProjectCard({ project, onOpen }) {
  function handleKeyDown(event) {
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    onOpen?.()
  }

  return (
    <article
      className="today-card project-card"
      role="link"
      tabIndex={0}
      style={{
        '--today-card-accent': project.accentColor,
        '--project-accent': project.accentColor,
      }}
      onClick={onOpen}
      onKeyDown={handleKeyDown}
    >
      <div className="today-card__stripe project-card__stripe" aria-hidden="true" />

      
      {/*ANCHOR - desktop card cover image */}

      <div className="project-card__media" aria-hidden="true">
        {project.thumbnail ? (
          <img src={project.thumbnail} alt="" />
        ) : (
          <span>{project.title.slice(0, 1)}</span>
        )}
      </div>


      <div className="project-card__main">

        {/*ANCHOR - card header */}

        <div className="today-card__header project-card__topline">
          <div className="today-card__mark project-card__compact-mark" aria-hidden="true">
            {project.title.slice(0, 1)}
          </div>

          <div>
            <p className="today-card__label project-card__child">{project.childName}</p>
            <h3 className="today-card__title project-card__title">{project.title}</h3>
            <p className="today-card__meta project-card__phase">{project.phase}</p>
          </div>
        </div>


        {/*ANCHOR - current lesson */}

        <div className="project-card__section">
          <h4>Current Focus</h4>
          <p>{project.currentFocus}</p>
        </div>


        {/*ANCHOR - next lesson */}

        <div className="project-card__next">
          <ChevronRight size={17} strokeWidth={1.9} aria-hidden="true" />
          <div>
            <span>Next Step</span>
            <p>{project.nextStep}</p>
          </div>
        </div>

        
        {/*ANCHOR - resource buttons */}

        <div className="today-card__resources project-card__resources" aria-label={`${project.title} resources`}>
          {project.resources.map(resource => (
            <ResourcePill key={resource.id} resource={resource} />
          ))}
        </div>
        
      </div>


      {/*ANCHOR - recent activity */}

      <aside className="project-card__aside" aria-label={`${project.title} recent activity`}>
        <button
          className="project-card__menu"
          type="button"
          aria-label={`More options for ${project.title}`}
          onClick={event => event.stopPropagation()}
        >
          <MoreHorizontal size={18} strokeWidth={1.8} aria-hidden="true" />
        </button>

        <div>
          <h4>Recent Activity</h4>
          <ul>
            {project.recentActivity.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <p className="project-card__last">
          <span>Last worked on</span>
          {project.lastWorkedOn}
        </p>
      </aside>
    </article>
  )
}
