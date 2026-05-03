// src/components/layout/Sidebar.jsx
// Main sidebar — logo, child switcher, navigation, add-child button.

import './Sidebar.css'
import ChildSwitcher from './ChildSwitcher'
import NavMenu from './NavMenu'

export default function Sidebar() {
  return (
    <aside className="sidebar">

      {/* Logo */}
      <div className="sidebar__logo">
        <div className="sidebar__wordmark">
          <div className="sidebar__logo-icon">📖</div>
          Daybook
        </div>
        <div className="sidebar__tagline">Learning happens everywhere</div>
      </div>

      {/* Child switcher */}
      <ChildSwitcher />

      {/* Navigation */}
      <NavMenu />

      {/* Add child */}
      <div className="sidebar__bottom">
        <button className="sidebar__add-child">
          ＋ Add child
        </button>
      </div>

    </aside>
  )
}
