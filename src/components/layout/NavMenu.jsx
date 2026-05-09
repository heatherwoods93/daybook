// src/components/layout/NavMenu.jsx
// Sidebar navigation. Clicking a nav item sets activeScreen in context.

import './NavMenu.css'
import {
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  FolderOpen,
  Home,
  NotebookPen,
} from 'lucide-react'
import { useApp } from '../../context/AppContext'

// Navigation structure — add new screens here
const NAV_GROUPS = [
  {
    label: 'Planner',
    items: [
      { id: 'today',      label: 'Today',       icon: Home },
      { id: 'planner',    label: 'Weekly Plan',  icon: CalendarDays },
      { id: 'projects',   label: 'Projects',     icon: FolderOpen },
      { id: 'subjects',   label: 'Subjects',     icon: BookOpen },
      { id: 'attendance', label: 'Attendance',   icon: ClipboardCheck },
    ],
  },
  {
    label: 'Journal',
    items: [
      { id: 'journal',   label: 'Log a Day', icon: NotebookPen },
      { id: 'portfolio', label: 'Portfolio',  icon: FolderOpen },
    ],
  },
]

export default function NavMenu() {
  const { activeScreen, setActiveScreen, setActiveProjectId, setActiveSubjectId } = useApp()

  function navigate(screen) {
    setActiveProjectId(null)
    setActiveSubjectId(null)
    setActiveScreen(screen)
  }

  return (
    <nav className="nav-menu">
      {NAV_GROUPS.map(group => (
        <div key={group.label} className="sidebar-section nav-menu__section">
          <div className="sidebar-section__label">{group.label}</div>

          {group.items.map(item => (
            <NavMenuButton
              key={item.id}
              item={item}
              isActive={activeScreen === item.id}
              onClick={() => navigate(item.id)}
            />
          ))}
        </div>
      ))}
    </nav>
  )
}

function NavMenuButton({ item, isActive, onClick }) {
  const Icon = item.icon

  return (
    <button
      className={`sidebar-row nav-menu__btn ${isActive ? 'nav-menu__btn--active' : ''}`}
      onClick={onClick}
    >
      <Icon className="nav-menu__icon" size={17} strokeWidth={1.65} aria-hidden="true" />
      {item.label}
    </button>
  )
}
