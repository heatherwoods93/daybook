// src/components/screens/Journal/JournalInput.jsx
// The journal input box where parents log what happened.

import { useState } from 'react'
import { useApp } from '../../../context/AppContext'
import { CHILDREN } from '../../../data/children'
import {
  fallbackEntryStructure,
  resolveChildIds,
  structureEntryText,
  subjectsToJournalTags,
} from '../../../utils/entryStructure'

export default function JournalInput() {
  const { addJournalEntry } = useApp()
  const [text, setText] = useState('')
  const [isLogging, setIsLogging] = useState(false)

  async function handleLogEntry() {
    const trimmed = text.trim()
    if (!trimmed) return

    setIsLogging(true)
    let structured = fallbackEntryStructure(trimmed)

    try {
      structured = await structureEntryText(trimmed)
    } catch {
      structured = fallbackEntryStructure(trimmed)
    } finally {
      setIsLogging(false)
    }

    addJournalEntry({
      id: `je-${Date.now()}`,
      date: new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      }),
      title: structured.title,
      childIds: resolveChildIds(
        structured.childNames,
        CHILDREN.map(child => child.id)
      ),
      body: structured.text,
      tags: subjectsToJournalTags(structured.subjects),
    })

    setText('')
  }

  return (
    <div className="journal-input">
      <h2 className="journal-input__title">What happened today?</h2>
      <p className="journal-input__hint">
        Capture moments, projects, rabbit holes, rough days, breakthroughs, or anything worth remembering.
      </p>

      <textarea
        className="textarea journal-input__textarea"
        rows={4}
        value={text}
        onChange={event => setText(event.target.value)}
        placeholder="Start with a sentence or two..."
      />

      <div className="journal-input__footer">
        <button
          className="button button--primary"
          onClick={handleLogEntry}
          disabled={!text.trim() || isLogging}
        >
          {isLogging ? 'Logging...' : 'Log'}
        </button>
      </div>
    </div>
  )
}
