// src/components/layout/TopBar.jsx
// Top bar — shows screen title, subtitle, and global action buttons.

import './TopBar.css'
import { useApp } from '../../context/AppContext'
import { SCREEN_META } from './Shell'

export default function TopBar() {
  const { activeScreen, setActiveScreen } = useApp()
  const meta = SCREEN_META[activeScreen] ?? SCREEN_META.today

  return (
    <header className="topbar">
      <div className="topbar__left">
        <h1 className="topbar__title">{meta.title}</h1>
        <p className="topbar__sub">{meta.sub}</p>
      </div>

      <div className="topbar__actions">
        <button
          className="button button--ghost"
          onClick={() => setActiveScreen('journal')}
        >
          + Log something
        </button>
        <button className="button button--primary">
          + Add subject
        </button>
      </div>
    </header>
  )
}
