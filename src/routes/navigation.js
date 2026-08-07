import {
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  FolderOpen,
  Home,
  NotebookPen,
} from 'lucide-react'

export const NAVIGATION_GROUPS = [
  {
    id: 'plan',
    label: 'Plan',
    items: [
      { id: 'today', label: 'Today', shortLabel: 'Today', path: '/parent/today', relativePath: 'today', icon: Home, mobilePrimary: true, showConversationalInput: false },
      { id: 'planner', label: 'Weekly Plan', shortLabel: 'Planner', path: '/parent/planner', relativePath: 'planner', icon: CalendarDays, mobilePrimary: true, showConversationalInput: true },
      { id: 'projects', label: 'Projects', shortLabel: 'Projects', path: '/parent/projects', relativePath: 'projects', icon: FolderOpen, mobilePrimary: false, showConversationalInput: false },
      { id: 'subjects', label: 'Subjects', shortLabel: 'Subjects', path: '/parent/subjects', relativePath: 'subjects', icon: BookOpen, mobilePrimary: false, showConversationalInput: true },
      { id: 'attendance', label: 'Attendance', shortLabel: 'Attendance', path: '/parent/attendance', relativePath: 'attendance', icon: ClipboardCheck, mobilePrimary: false, showConversationalInput: true },
    ],
  },
  {
    id: 'record',
    label: 'Record',
    items: [
      { id: 'journal', label: 'Log a Day', shortLabel: 'Journal', path: '/parent/journal', relativePath: 'journal', icon: NotebookPen, mobilePrimary: true, showConversationalInput: false },
      { id: 'portfolio', label: 'Portfolio', shortLabel: 'Portfolio', path: '/parent/portfolio', relativePath: 'portfolio', icon: FolderOpen, mobilePrimary: true, showConversationalInput: true },
    ],
  },
]

export const DESTINATIONS = NAVIGATION_GROUPS.flatMap(group => group.items)
export const MOBILE_DESTINATIONS = DESTINATIONS.filter(item => item.mobilePrimary)

export function getDestinationById(id) {
  return DESTINATIONS.find(item => item.id === id)
}

export function getDestinationForPath(pathname) {
  return DESTINATIONS.find(item => (
    pathname === item.path || pathname.startsWith(`${item.path}/`)
  ))
}

export function isDestinationActive(pathname, destination) {
  return pathname === destination.path || pathname.startsWith(`${destination.path}/`)
}
