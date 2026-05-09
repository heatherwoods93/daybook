// src/components/layout/Drawer.jsx
// Mobile slide-in drawer — replaces sidebar nav on small screens.
// Opens from the right. Triggered by BottomNav "More" tab.

import './Drawer.css'
import {
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  FolderOpen,
  Home,
  NotebookPen,
  X,
} from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { CHILDREN } from '../../data/children'

const NAV_GROUPS = [
  {
    label: 'Plan',
    items: [
      { id: 'today',      icon: Home,           label: 'Today'       },
      { id: 'planner',    icon: CalendarDays,   label: 'Weekly Plan' },
      { id: 'projects',   icon: FolderOpen,     label: 'Projects'    },
      { id: 'subjects',   icon: BookOpen,       label: 'Subjects'    },
      { id: 'attendance', icon: ClipboardCheck, label: 'Attendance'  },
    ],
  },
  {
    label: 'Record',
    items: [
      { id: 'journal',   icon: NotebookPen, label: 'Log a Day' },
      { id: 'portfolio', icon: FolderOpen,  label: 'Portfolio'  },
    ],
  },
]

export default function Drawer() {
  const {
    drawerOpen, setDrawerOpen,
    activeScreen, setActiveScreen,
    activeChildId, setActiveChildId,
    setActiveProjectId,
    setActiveSubjectId,
  } = useApp()

  function navigate(screen) {
    setActiveProjectId(null)
    setActiveSubjectId(null)
    setActiveScreen(screen)
    setDrawerOpen(false)
  }

  return (
    <>
      <div
        className={`drawer__backdrop ${drawerOpen ? 'drawer__backdrop--visible' : ''}`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />

      <div
        className={`drawer ${drawerOpen ? 'drawer--open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {/* Header */}
        <div className="drawer__header">
          <div className="drawer__wordmark">Daybook</div>
          <button
            className="drawer__close"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close menu"
          >
            <X size={18} strokeWidth={1.7} aria-hidden="true" />
          </button>
        </div>

        {/* Child switcher */}
        <div className="drawer__children">
          {CHILDREN.map(child => (
            <button
              key={child.id}
              className={`drawer__child ${activeChildId === child.id ? 'drawer__child--active' : ''}`}
              onClick={() => setActiveChildId(child.id)}
            >
              <div className="avatar" style={{ background: child.color }}>{child.initial}</div>
              <div className="drawer__child-info">
                <div className="drawer__child-name">{child.name}</div>
                <div className="drawer__child-grade">{child.grade}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Navigation */}
        <nav className="drawer__nav">
          {NAV_GROUPS.map(group => (
            <div key={group.label} className="drawer__group">
              <div className="drawer__group-label">{group.label}</div>
              {group.items.map(item => {
                const Icon = item.icon

                return (
                  <button
                    key={item.id}
                    className={`drawer__nav-btn ${activeScreen === item.id ? 'drawer__nav-btn--active' : ''}`}
                    onClick={() => navigate(item.id)}
                  >
                    <Icon className="drawer__nav-icon" size={18} strokeWidth={1.65} aria-hidden="true" />
                    {item.label}
                  </button>
                )
              })}
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="drawer__footer">
          <button className="drawer__footer-btn">Account</button>
          <button className="drawer__footer-btn">Settings</button>
        </div>
      </div>
    </>
  )
}
