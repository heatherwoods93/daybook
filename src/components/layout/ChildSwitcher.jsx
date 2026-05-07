// src/components/layout/ChildSwitcher.jsx
// Renders the list of children in the sidebar.
// Selecting one updates activeChildId in AppContext.

import { CHILDREN } from '../../data/children'
import { useApp } from '../../context/AppContext'

// Styles are co-located in Sidebar.css since this is tightly
// coupled to the sidebar layout. Move to its own CSS if it grows.

export default function ChildSwitcher() {
  const { activeChildId, setActiveChildId } = useApp()

  return (
    <div className="sidebar-section child-switcher">
      <div className="sidebar-section__label">Children</div>

      <div className="child-switcher__list">
        {CHILDREN.map(child => (
          <button
            key={child.id}
            className={`sidebar-row child-switcher__btn ${activeChildId === child.id ? 'child-switcher__btn--active' : ''}`}
            onClick={() => setActiveChildId(child.id)}
          >
            {/* Avatar */}
            <div
              className="avatar"
              style={{ background: child.color }}
            >
              {child.initial}
            </div>

            {/* Name + grade */}
            <div className="child-switcher__info">
              <div className={`sidebar-row__label child-switcher__name ${activeChildId !== child.id ? 'child-switcher__name--inactive' : ''}`}>
                {child.name}
              </div>
              <div className="sidebar-row__meta child-switcher__grade">{child.grade}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
