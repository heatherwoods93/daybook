// src/components/layout/TopBar.jsx
// Top bar — mobile shows wordmark + child avatars.
// Desktop shows screen title, subtitle, and global action buttons.

import './TopBar.css'
import { useApp } from '../../context/AppContext'
import { SCREEN_META } from './Shell'
import { CHILDREN } from '../../data/children'

export default function TopBar() {
  const { activeScreen, setActiveScreen, activeChildId, setActiveChildId } = useApp()
  const meta = SCREEN_META[activeScreen] ?? SCREEN_META.today

  return (
    <header className="topbar">
      {/* Mobile: wordmark */}
      <div className="topbar__wordmark">Daybook</div>

      {/* Desktop: title + subtitle */}
      <div className="topbar__left">
        <h1 className="topbar__title">{meta.title}</h1>
        <p className="topbar__sub">{meta.sub}</p>
      </div>

      {/* Mobile: child avatar switcher */}
      <div className="topbar__avatars">
        {CHILDREN.map(child => (
          <button
            key={child.id}
            className={`topbar__avatar-btn ${activeChildId === child.id ? 'topbar__avatar-btn--active' : ''}`}
            onClick={() => setActiveChildId(child.id)}
            aria-label={`Switch to ${child.name}`}
          >
            <div className="avatar topbar__avatar" style={{ background: child.color }}>
              {child.initial}
            </div>
          </button>
        ))}
      </div>

      {/* Desktop: action buttons */}
      <div className="topbar__actions">
        <button
          className="button button--ghost"
          onClick={() => setActiveScreen('journal')}
        >
          + Log something
        </button>
        <button className="button button--primary">
          + Log learning
        </button>
      </div>
    </header>
  )
}
