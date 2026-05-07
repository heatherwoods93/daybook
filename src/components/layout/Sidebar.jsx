// src/components/layout/Sidebar.jsx
// Main sidebar — logo, child switcher, navigation, add-child button.

import './Sidebar.css'
import { UserPlus } from 'lucide-react'
import ChildSwitcher from './ChildSwitcher'
import NavMenu from './NavMenu'

export default function Sidebar() {
  return (
    <aside className="sidebar">

      {/* Logo */}
      <div className="sidebar-section sidebar__logo">
        <div className="sidebar__wordmark">
          <span className="sidebar__wordmark-icon" aria-hidden="true" />
          Daybook
        </div>
      </div>

      {/* Navigation */}
      <NavMenu />

      {/* Child switcher */}
      <ChildSwitcher />

      {/* Add child */}
      <div className="sidebar-section sidebar__bottom">
        <button className="sidebar-row sidebar__add-child">
          <UserPlus className="sidebar__add-child-icon" size={16} strokeWidth={1.65} aria-hidden="true" />
          Add child
        </button>
      </div>

    </aside>
  )
}
