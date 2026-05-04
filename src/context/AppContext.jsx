// src/context/AppContext.jsx
// Global app state — active child, active screen, shared actions.
// Wrap the entire app in <AppProvider> so any component can access
// context without prop-drilling.

import React, { createContext, useContext, useState } from 'react'
import { CHILDREN } from '../data/children'
import { JOURNAL_ENTRIES } from '../data/entries'
import { SUBJECTS_BY_CHILD } from '../data/subjects'

// ── Context shape ──────────────────────────────────────────────
const AppContext = createContext(null)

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
