// src/components/screens/Today/Today.jsx
// Project-first Today workspace.

import './Today.css'
import '../../../styles/layout.css'
import {
  CalendarDays,
  Plus,
} from 'lucide-react'
import { useApp } from '../../../context/AppContext'
import { ACTIVE_PROJECTS } from '../../../data/projects'
import ProjectCard from './ProjectCard'
import SubjectContinuityCard from './SubjectContinuityCard'
import RecentLearningCard from './RecentLearningCard'

//SECTION - MOCK DATA

//ANCHOR - mock subjects

const CORE_SUBJECTS = [
  {
    id: 'algebra',
    title: 'Algebra I',
    childName: 'Maya',
    subjectArea: 'Math',
    weekLabel: 'Week 32',
    currentUnit: 'Unit 5: Geometry',
    previousUnit: 'Unit 4 - Linear Functions',
    accentColor: '#e26d5c',
    resources: [
      { id: 'lessons', label: 'View Lessons', type: 'lessons' },
      { id: 'course', label: 'Course Link', type: 'course' },
      { id: 'grades', label: 'Grades', type: 'grades' },
      { id: 'drive', label: 'Drive Folder', type: 'drive' },
    ],
  },
  {
    id: 'biology',
    title: 'Biology',
    childName: 'Maya',
    subjectArea: 'Science',
    weekLabel: 'Week 32',
    currentUnit: 'Unit 4: Cell Division',
    previousUnit: 'Unit 3 - Cell Structure',
    accentColor: '#8f9668',
    resources: [
      { id: 'lessons', label: 'View Lessons', type: 'lessons' },
      { id: 'course', label: 'Course Link', type: 'course' },
      { id: 'notes', label: 'Notes Doc', type: 'doc' },
      { id: 'drive', label: 'Drive Folder', type: 'drive' },
    ],
  },
  {
    id: 'literature',
    title: 'Literature',
    childName: 'Maya',
    subjectArea: 'Language Arts',
    weekLabel: 'Week 32',
    currentUnit: 'Ch. 12-14: Monte Cristo',
    previousUnit: 'Ch. 9-11 - Character Map',
    accentColor: '#a86f83',
    resources: [
      { id: 'lessons', label: 'View Lessons', type: 'lessons' },
      { id: 'book', label: 'Course Link', type: 'course' },
      { id: 'notes', label: 'Notes Doc', type: 'doc' },
      { id: 'drive', label: 'Drive Folder', type: 'drive' },
    ],
  },
  {
    id: 'writing',
    title: 'Writing',
    childName: 'Maya',
    subjectArea: 'Composition',
    weekLabel: 'Week 32',
    currentUnit: 'Essay Draft: Historical Fiction',
    previousUnit: 'Outline - Compare/Contrast',
    accentColor: '#9b7aa8',
    resources: [
      { id: 'lessons', label: 'View Lessons', type: 'lessons' },
      { id: 'template', label: 'Template', type: 'template' },
      { id: 'grades', label: 'Grades', type: 'grades' },
      { id: 'drive', label: 'Drive Folder', type: 'drive' },
    ],
  },
]

//ANCHOR - mock activity

const RECENT_LEARNING = [
  {
    id: 'kennedy',
    title: 'Kennedy Space Center Tour',
    description: 'Walked through rocket exhibits and talked about launch systems, engineering tradeoffs, and astronaut training.',
    children: 'Maya, Eli',
    date: 'This week',
    tags: ['astronomy', 'engineering', 'tour'],
    accentColor: '#8f9668',
  },
  {
    id: 'bread',
    title: 'Baking Bread',
    description: 'Measured ingredients, watched the dough rise, and compared texture after baking.',
    children: 'Nora',
    date: 'Yesterday',
    tags: ['cooking', 'measurement'],
    accentColor: '#e3a55f',
  },
  {
    id: 'zoo',
    title: 'Zoo Trip',
    description: 'Followed questions about reptiles into habitat, diet, and animal care conversations.',
    children: 'Eli',
    date: '3 days ago',
    tags: ['zoology', 'observation'],
    accentColor: '#aa7a5f',
  },
]
//!SECTION

//SECTION - <TODAY SCREEN COMPONENT>

export default function Today() {
  const {
    setActiveProjectId,
    setActiveScreen,
    setActiveSubjectId,
  } = useApp()

  function openProject(projectId) {
    setActiveProjectId(projectId)
    setActiveScreen('projects')
  }

  function openSubject(subjectId) {
    setActiveProjectId(null)
    setActiveSubjectId(subjectId)
    setActiveScreen('subjects')
  }

  return (
    <main className="main-wrapper">
      {/*ANCHOR - Page Header */}
      <header className="page-header">
        <div>
          <h1>Today</h1>
          <p>Here&apos;s what we&apos;re working on.</p>
        </div>

        <div className="page-header__actions">
          <button className="today-icon-button" type="button" aria-label="Open calendar">
            <CalendarDays size={18} strokeWidth={1.8} aria-hidden="true" />
          </button>
          <button className="button button--primary today-new-project" type="button">
            <Plus size={16} strokeWidth={2} aria-hidden="true" />
            New Project
          </button>
        </div>
      </header>

      {/*ANCHOR - Projects */}
      <section className="today-projects" aria-labelledby="active-projects-heading">
        <div className="today-section-header">
          <div className="today-section-header__title-row">
            <h2 id="active-projects-heading">Active Projects</h2>
            <span>{ACTIVE_PROJECTS.length}</span>
          </div>
          <button type="button" onClick={() => setActiveScreen('projects')}>View all</button>
        </div>

        <div className="project-stack">
          {ACTIVE_PROJECTS.map(project => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={() => openProject(project.id)}
            />
          ))}
        </div>
      </section>

      {/*ANCHOR - Subjects */}
      <section className="today-core-subjects" aria-labelledby="core-subjects-heading">
        <div className="today-section-header">
          <div>
            <h2 id="core-subjects-heading">Core Subjects</h2>
          </div>
        </div>

        <div className="subject-continuity-grid">
          {CORE_SUBJECTS.map(subject => (
            <SubjectContinuityCard
              key={subject.id}
              subject={subject}
              onOpen={() => openSubject(subject.id)}
            />
          ))}
        </div>
      </section>

      {/*ANCHOR - Activity */}
      <section className="today-recent-learning" aria-labelledby="recent-learning-heading">
        <div className="today-section-header">
          <div>
            <h2 id="recent-learning-heading">Recent Activities</h2>
          </div>
          <button type="button" onClick={() => setActiveScreen('journal')}>View journal</button>
        </div>

        <div className="recent-learning-grid">
          {RECENT_LEARNING.map(item => (
            <RecentLearningCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </main>
  )
}
//!SECTION
