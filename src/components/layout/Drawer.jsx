// src/components/layout/Drawer.jsx
// Accessible tablet/mobile navigation drawer.

import { useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { X } from 'lucide-react'
import './Drawer.css'
import { useApp } from '../../context/AppContext'
import { CHILDREN } from '../../data/children'
import { NAVIGATION_GROUPS, isDestinationActive } from '../../routes/navigation'

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

export default function Drawer() {
  const { pathname } = useLocation()
  const {
    drawerOpen,
    setDrawerOpen,
    activeChildId,
    setActiveChildId,
  } = useApp()
  const drawerRef = useRef(null)
  const closeButtonRef = useRef(null)
  const previousFocusRef = useRef(null)

  useEffect(() => {
    if (!drawerOpen) return undefined

    previousFocusRef.current = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        setDrawerOpen(false)
        return
      }

      if (event.key !== 'Tab') return

      const focusable = Array.from(
        drawerRef.current?.querySelectorAll(FOCUSABLE_SELECTOR) ?? []
      )
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocusRef.current?.focus?.()
    }
  }, [drawerOpen, setDrawerOpen])

  function closeDrawer() {
    setDrawerOpen(false)
  }

  return (
    <>
      <div
        className={`drawer__backdrop ${drawerOpen ? 'drawer__backdrop--visible' : ''}`}
        onClick={closeDrawer}
        aria-hidden="true"
      />

      <div
        id="navigation-drawer"
        ref={drawerRef}
        className={`drawer ${drawerOpen ? 'drawer--open' : ''}`}
        role="dialog"
        aria-modal={drawerOpen ? 'true' : undefined}
        aria-label="Navigation menu"
        aria-hidden={drawerOpen ? undefined : 'true'}
        inert={drawerOpen ? undefined : ''}
      >
        <div className="drawer__header">
          <div className="drawer__wordmark">Daybook</div>
          <button
            ref={closeButtonRef}
            className="drawer__close"
            type="button"
            onClick={closeDrawer}
            aria-label="Close navigation menu"
          >
            <X size={18} strokeWidth={1.7} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer__children" aria-label="Choose child">
          {CHILDREN.map(child => (
            <button
              key={child.id}
              type="button"
              className={`drawer__child ${activeChildId === child.id ? 'drawer__child--active' : ''}`}
              onClick={() => setActiveChildId(child.id)}
              aria-pressed={activeChildId === child.id}
            >
              <div className="avatar" style={{ background: child.color }}>{child.initial}</div>
              <div className="drawer__child-info">
                <div className="drawer__child-name">{child.name}</div>
                <div className="drawer__child-grade">{child.grade}</div>
              </div>
            </button>
          ))}
        </div>

        <nav className="drawer__nav" aria-label="All destinations">
          {NAVIGATION_GROUPS.map(group => (
            <div key={group.id} className="drawer__group">
              <div className="drawer__group-label">{group.label}</div>
              {group.items.map(item => {
                const Icon = item.icon
                const isActive = isDestinationActive(pathname, item)

                return (
                  <NavLink
                    key={item.id}
                    to={item.path}
                    className={`drawer__nav-btn ${isActive ? 'drawer__nav-btn--active' : ''}`}
                    onClick={closeDrawer}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <Icon className="drawer__nav-icon" size={18} strokeWidth={1.65} aria-hidden="true" />
                    {item.label}
                  </NavLink>
                )
              })}
            </div>
          ))}
        </nav>

        <div className="drawer__footer">
          <button className="drawer__footer-btn" type="button">Account</button>
          <button className="drawer__footer-btn" type="button">Settings</button>
        </div>
      </div>
    </>
  )
}
