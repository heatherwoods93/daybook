// src/components/layout/NavMenu.jsx
// Desktop navigation derived from the shared route configuration.

import { NavLink, useLocation } from 'react-router-dom'
import './NavMenu.css'
import { NAVIGATION_GROUPS, isDestinationActive } from '../../routes/navigation'

export default function NavMenu() {
  const { pathname } = useLocation()

  return (
    <nav className="nav-menu" aria-label="Primary navigation">
      {NAVIGATION_GROUPS.map(group => (
        <div key={group.id} className="sidebar-section nav-menu__section">
          <div className="sidebar-section__label">{group.label}</div>

          {group.items.map(item => (
            <NavMenuLink
              key={item.id}
              item={item}
              isActive={isDestinationActive(pathname, item)}
            />
          ))}
        </div>
      ))}
    </nav>
  )
}

function NavMenuLink({ item, isActive }) {
  const Icon = item.icon

  return (
    <NavLink
      to={item.path}
      className={`sidebar-row nav-menu__btn ${isActive ? 'nav-menu__btn--active' : ''}`}
      aria-current={isActive ? 'page' : undefined}
    >
      <Icon className="nav-menu__icon" size={17} strokeWidth={1.65} aria-hidden="true" />
      {item.label}
    </NavLink>
  )
}
