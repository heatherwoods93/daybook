// src/components/layout/NavMenu.jsx
// Sidebar navigation. Clicking a nav item sets activeScreen in context.

import './NavMenu.css'
import { useApp } from '../../context/AppContext'

// Navigation structure — add new screens here
const NAV_GROUPS = [
  {
    label: 'Planner',
    items: [
      { id: 'today',      label: 'Today',       icon: '🏠' },
      { id: 'planner',    label: 'Weekly Plan',  icon: '📅' },
      { id: 'subjects',   label: 'Subjects',     icon: '📚' },
      { id: 'attendance', label: 'Attendance',   icon: '✅' },
    ],
  },
  {
    label: 'Journal',
    items: [
      { id: 'journal',   label: 'Log a Day', icon: '✏️' },
      { id: 'portfolio', label: 'Portfolio',  icon: '🗂️' },
    ],
  },
]

export default function NavMenu() {
  const { activeScreen, setActiveScreen, setActiveSubjectId } = useApp()

  function navigate(screen) {
    setActiveSubjectId(null)
    setActiveScreen(screen)
  }

  return (
    <nav className="nav-menu">
      {NAV_GROUPS.map(group => (
        <div key={group.label}>
          <div className="nav-menu__group-label">{group.label}</div>

          {group.items.map(item => (
            <button
              key={item.id}
              className={`nav-menu__btn ${activeScreen === item.id ? 'nav-menu__btn--active' : ''}`}
              onClick={() => navigate(item.id)}
            >
              <span className="nav-menu__icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>
      ))}
    </nav>
  )
}
