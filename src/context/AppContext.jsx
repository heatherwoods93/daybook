// src/context/AppContext.jsx
// Global app state — active child, active screen, shared actions.
// Wrap the entire app in <AppProvider> so any component can access
// context without prop-drilling.

import React, { createContext, useContext, useState } from 'react'
import { CHILDREN } from '../data/children'
import { JOURNAL_ENTRIES } from '../data/entries'
import { SUBJECTS_BY_CHILD } from '../data/subjects'
import { tagActivity } from '../utils/tagActivity'

// ── Context shape ──────────────────────────────────────────────
const AppContext = createContext(null)

const SEEDED_ACTIVITY_EVENTS = [
  {
    id: 'activity-1',
    text: 'watched shark documentary',
    createdAt: '2025-05-02T15:30:00.000Z',
    childId: CHILDREN[0].id,
    source: 'manual',
    tags: tagActivity('watched shark documentary'),
  },
  {
    id: 'activity-2',
    text: 'Khan Academy geometry lesson logged',
    createdAt: '2025-05-02T14:15:00.000Z',
    childId: CHILDREN[0].id,
    source: 'manual',
    tags: tagActivity('Khan Academy geometry lesson logged'),
  },
  {
    id: 'activity-3',
    text: 'read two chapters independently',
    createdAt: '2025-05-02T11:00:00.000Z',
    childId: CHILDREN[0].id,
    source: 'manual',
    tags: tagActivity('read two chapters independently'),
  },
]

// ── Provider ───────────────────────────────────────────────────
export function AppProvider({ children }) {
  // Which screen is currently visible
  const [activeScreen, setActiveScreen] = useState('today')

  // Mobile drawer open/closed
  const [drawerOpen, setDrawerOpen] = useState(false)

  // Subject to show in detail view (null = grid view)
  const [activeSubjectId, setActiveSubjectId] = useState(null)

  // Which child's data is being viewed
  const [activeChildId, setActiveChildId] = useState(CHILDREN[0].id)

  // Derive the full active child object from the id
  const activeChild = CHILDREN.find(c => c.id === activeChildId) ?? CHILDREN[0]

  // Journal entries — seeded from flat data, updated by AI logging
  const [journalEntries, setJournalEntries] = useState(JOURNAL_ENTRIES)

  function addJournalEntry(entry) {
    setJournalEntries(prev => [entry, ...prev])
  }

  // Activity Log — source of truth for what happened.
  const [activityEvents, setActivityEvents] = useState(SEEDED_ACTIVITY_EVENTS)

  function addActivityEvent(text, options = {}) {
    const trimmed = String(text ?? '').trim()
    if (!trimmed) return null

    const event = {
      id: `activity-${Date.now()}`,
      text: trimmed,
      createdAt: new Date().toISOString(),
      childId: options.childId ?? activeChildId,
      source: options.source ?? 'manual',
      tags: tagActivity(trimmed),
    }

    setActivityEvents(prev => [event, ...prev])
    return event
  }

  function updateActivityEvent(eventId, text) {
    const trimmed = String(text ?? '').trim()
    if (!trimmed) return

    setActivityEvents(prev => prev.map(event =>
      event.id === eventId
        ? { ...event, text: trimmed, tags: tagActivity(trimmed) }
        : event
    ))
  }

  // Subjects — keyed by child id, done state updated by check-offs
  const [subjectsByChild, setSubjectsByChild] = useState(SUBJECTS_BY_CHILD)

  function toggleSubject(childId, subjectId) {
    setSubjectsByChild(prev => ({
      ...prev,
      [childId]: (prev[childId] ?? []).map(s =>
        s.id === subjectId ? { ...s, done: !s.done } : s
      ),
    }))
  }

  function checkSubject(childId, subjectName) {
    const lower = subjectName.toLowerCase()
    setSubjectsByChild(prev => ({
      ...prev,
      [childId]: (prev[childId] ?? []).map(s =>
        s.name.toLowerCase().includes(lower) || lower.includes(s.name.toLowerCase())
          ? { ...s, done: true }
          : s
      ),
    }))
  }

  const value = {
    activeScreen,
    setActiveScreen,
    drawerOpen,
    setDrawerOpen,
    activeSubjectId,
    setActiveSubjectId,
    activeChildId,
    setActiveChildId,
    activeChild,
    activityEvents,
    addActivityEvent,
    updateActivityEvent,
    journalEntries,
    addJournalEntry,
    subjectsByChild,
    toggleSubject,
    checkSubject,
  }

  // Note: using `children` as the prop name clashes with our CHILDREN data
  // import, so the JSX prop is named `children` (React convention) and the
  // data import uses the CHILDREN alias.
  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

// ── Hook ───────────────────────────────────────────────────────
// Usage: const { activeScreen, setActiveScreen } = useApp()
export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>')
  return ctx
}
