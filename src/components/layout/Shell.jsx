// src/components/layout/Shell.jsx
// Route layout for the application shell.

import { useEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import './Shell.css'
import Sidebar from './Sidebar'
import TopBar from './TopBar'
import BottomNav from './BottomNav'
import Drawer from './Drawer'
import ConversationalInput from './ConversationalInput'
import { useApp } from '../../context/AppContext'
import { getDestinationForPath } from '../../routes/navigation'

export default function Shell() {
  const { drawerOpen, setDrawerOpen } = useApp()
  const { pathname } = useLocation()
  const navigationType = useNavigationType()
  const mainContentRef = useRef(null)
  const destination = getDestinationForPath(pathname)
  const isProjectDetail = /^\/parent\/projects\/[^/]+$/.test(pathname)
  const showConversationalInput = destination?.showConversationalInput ?? false

  useEffect(() => {
    setDrawerOpen(false)

    if (navigationType !== 'POP') {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }

    mainContentRef.current?.focus({ preventScroll: true })
  }, [navigationType, pathname, setDrawerOpen])

  return (
    <div className="shell">
      <a className="skip-link" href="#main-content">Skip to main content</a>

      <div
        className="shell__frame"
        aria-hidden={drawerOpen ? 'true' : undefined}
        inert={drawerOpen ? '' : undefined}
      >
        <Sidebar />

        <div className="shell__main">
          <main
            id="main-content"
            className="shell__content"
            ref={mainContentRef}
            tabIndex={-1}
          >
            {!isProjectDetail && <TopBar />}
            <Outlet />
          </main>
          {showConversationalInput && <ConversationalInput />}
          <BottomNav />
        </div>
      </div>

      <Drawer />
    </div>
  )
}
