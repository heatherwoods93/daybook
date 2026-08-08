// src/components/layout/BottomNav.jsx
// Fixed mobile primary navigation plus the drawer trigger.

import { Menu } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import './BottomNav.css'
import { useApp } from '../../context/AppContext'
import { MOBILE_DESTINATIONS, isDestinationActive } from '../../routes/navigation'

export default function BottomNav() {
  const { pathname } = useLocation()
  const { drawerOpen, setDrawerOpen } = useApp()

  return (
    <nav className="bottomnav" aria-label="Mobile primary navigation">
      {MOBILE_DESTINATIONS.map(item => {
        const Icon = item.icon
        const isActive = isDestinationActive(pathname, item)

        return (
          <NavLink
            key={item.id}
            to={item.path}
            className={`bottomnav__tab ${isActive ? 'bottomnav__tab--active' : ''}`}
            aria-current={isActive ? 'page' : undefined}
          >
            <span className="bottomnav__icon">
              <Icon aria-hidden="true" />
            </span>
            <span className="bottomnav__label">{item.shortLabel}</span>
          </NavLink>
        )
      })}

      <button
        className={`bottomnav__tab ${drawerOpen ? 'bottomnav__tab--active' : ''}`}
        type="button"
        onClick={() => setDrawerOpen(true)}
        aria-label="Open all navigation"
        aria-expanded={drawerOpen}
        aria-controls="navigation-drawer"
      >
        <span className="bottomnav__icon"><Menu aria-hidden="true" /></span>
        <span className="bottomnav__label">More</span>
      </button>
    </nav>
  )
}
