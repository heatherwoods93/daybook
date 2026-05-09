// src/components/layout/BottomNav.jsx
// Mobile-only bottom tab bar. Hidden on desktop (≥768px).
// "More" tab opens the slide-in Drawer.

import './BottomNav.css'
import { useApp } from '../../context/AppContext'

const TABS = [
  {
    id: 'today',
    label: 'Today',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H15v-6H9v6H4a1 1 0 01-1-1V9.5z" />
      </svg>
    ),
  },
  {
    id: 'planner',
    label: 'Planner',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="16" y1="2" x2="16" y2="6" />
      </svg>
    ),
  },
  {
    id: 'journal',
    label: 'Journal',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z" />
        <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" />
      </svg>
    ),
  },
  {
    id: 'portfolio',
    label: 'Portfolio',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z" />
      </svg>
    ),
  },
]

const MORE_ICON = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="3" y1="6"  x2="21" y2="6"  />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
)

export default function BottomNav() {
  const { activeScreen, setActiveScreen, drawerOpen, setDrawerOpen, setActiveProjectId, setActiveSubjectId } = useApp()

  function navigate(screen) {
    setActiveProjectId(null)
    setActiveSubjectId(null)
    setActiveScreen(screen)
  }

  return (
    <nav className="bottomnav" aria-label="Main navigation">
      {TABS.map(tab => (
        <button
          key={tab.id}
          className={`bottomnav__tab ${activeScreen === tab.id ? 'bottomnav__tab--active' : ''}`}
          onClick={() => navigate(tab.id)}
          aria-current={activeScreen === tab.id ? 'page' : undefined}
        >
          <span className="bottomnav__icon">{tab.icon}</span>
          <span className="bottomnav__label">{tab.label}</span>
        </button>
      ))}

      <button
        className={`bottomnav__tab ${drawerOpen ? 'bottomnav__tab--active' : ''}`}
        onClick={() => setDrawerOpen(true)}
        aria-label="More options"
      >
        <span className="bottomnav__icon">{MORE_ICON}</span>
        <span className="bottomnav__label">More</span>
      </button>
    </nav>
  )
}
