// src/components/layout/Shell.jsx
// The outermost layout wrapper.
// Desktop: sidebar left + main content right.
// Mobile: TopBar + content + ConversationalInput + BottomNav.

import './Shell.css'
import Sidebar from './Sidebar'
import TopBar from './TopBar'
import BottomNav from './BottomNav'
import Drawer from './Drawer'
import ConversationalInput from './ConversationalInput'
import { useApp } from '../../context/AppContext'

// Screen components - each represents one full page
import Today      from '../screens/Today/Today'
import Journal    from '../screens/Journal/Journal'
import Planner    from '../screens/Planner/Planner'
import Projects   from '../screens/Projects/Projects'
import Subjects   from '../screens/Subjects/Subjects'
import Attendance from '../screens/Attendance/Attendance'
import Portfolio  from '../screens/Portfolio/Portfolio'

// Map screen ids to their components
const SCREENS = {
  today:      Today,
  journal:    Journal,
  planner:    Planner,
  projects:   Projects,
  subjects:   Subjects,
  attendance: Attendance,
  portfolio:  Portfolio,
}

// Screen metadata - title and subtitle shown in the topbar
export const SCREEN_META = {
  today:      { title: 'Today',           sub: 'Friday, May 2 - Week 32 - Day B' },
  journal:    { title: 'Learning Journal', sub: 'Capture what happened lately' },
  planner:    { title: 'Weekly Plan',     sub: 'Week of April 28 - A/B rotating schedule' },
  projects:   { title: 'Projects',        sub: 'Active learning streams and resources' },
  subjects:   { title: 'Subjects',        sub: 'Maya - 9th Grade - 5 active subjects' },
  attendance: { title: 'Attendance',      sub: '142 school days - 2024-2025' },
  portfolio:  { title: 'Portfolio',       sub: 'Maya - 9th Grade - 38 entries' },
}

const SCREEN_LAYOUTS = {
  projects: ({ activeProjectId }) => ({
    hideTopbar: Boolean(activeProjectId),
  }),
}

function getScreenLayout(screenId, context) {
  return SCREEN_LAYOUTS[screenId]?.(context) ?? {}
}

export default function Shell() {
  const { activeScreen, activeProjectId } = useApp()
  const ActiveScreen = SCREENS[activeScreen] ?? Today
  const screenLayout = getScreenLayout(activeScreen, { activeProjectId })
  const showConversationalInput = !['journal', 'today', 'projects'].includes(activeScreen)

  return (
    <div className="shell">
      <Sidebar />

      <div className="shell__main">
        <div className="shell__content">
          {!screenLayout.hideTopbar && <TopBar />}
          <ActiveScreen />
        </div>
        {showConversationalInput && <ConversationalInput />}
        <BottomNav />
      </div>

      <Drawer />
    </div>
  )
}
