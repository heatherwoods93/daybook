// src/components/layout/TopBar.jsx
// Top bar: desktop shows ambient readiness, mobile keeps wordmark + child avatars.

import './TopBar.css'
import { CalendarDays, Leaf, Menu, NotebookPen, Sun } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { CHILDREN } from '../../data/children'

function AmbientItem({ icon, label, sub }) {
  return (
    <div className="topbar__ambient-item">
      {icon}
      <div>
        <strong>{label}</strong>
        <span>{sub}</span>
      </div>
    </div>
  )
}

export default function TopBar() {
  const { activeChildId, setActiveChildId, activeChild, drawerOpen, setDrawerOpen } = useApp()

  return (
    <header className="topbar topbar--ambient">
      <button
        className="topbar__menu"
        type="button"
        onClick={() => setDrawerOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={drawerOpen}
        aria-controls="navigation-drawer"
      >
        <Menu size={20} strokeWidth={1.8} aria-hidden="true" />
      </button>

      <div className="topbar__wordmark">Daybook</div>

      <div className="topbar__ambient-left">
        <Sun className="topbar__ambient-icon" aria-hidden="true" />
        <div>
          <h1 className="topbar__ambient-title">Good morning, {activeChild.name}</h1>
          <p className="topbar__ambient-sub">Ready when you are.</p>
        </div>
      </div>

      <div className="topbar__ambient-right">
        <AmbientItem
          icon={<CalendarDays className="topbar__ambient-item-icon" aria-hidden="true" />}
          label="May 15, 2025"
          sub="Thursday"
        />
        <AmbientItem
          icon={<Leaf className="topbar__ambient-item-icon" aria-hidden="true" />}
          label="Week 32"
          sub="Spring term"
        />
        <AmbientItem
          icon={<NotebookPen className="topbar__ambient-item-icon" aria-hidden="true" />}
          label="This week"
          sub="4 days logged"
        />
      </div>

      <div className="topbar__avatars">
        {CHILDREN.map(child => (
          <button
            key={child.id}
            type="button"
            className={`topbar__avatar-btn ${activeChildId === child.id ? 'topbar__avatar-btn--active' : ''}`}
            onClick={() => setActiveChildId(child.id)}
            aria-label={`Switch to ${child.name}`}
            aria-pressed={activeChildId === child.id}
          >
            <div className="avatar topbar__avatar" style={{ background: child.color }}>
              {child.initial}
            </div>
          </button>
        ))}
      </div>
    </header>
  )
}
