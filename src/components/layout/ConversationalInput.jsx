// src/components/layout/ConversationalInput.jsx
// Persistent input bar. The parent tells Daybook what happened;
// Haiku lightly structures the note before the Activity Log is updated.

import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import './ConversationalInput.css'
import { useApp } from '../../context/AppContext'
import {
  fallbackEntryStructure,
  resolveChildIds,
  structureEntryText,
  subjectsToActivityTagHints,
  subjectsToJournalTags,
} from '../../utils/entryStructure'

export default function ConversationalInput() {
  const navigate = useNavigate()
  const { addJournalEntry, addActivityEvent, activeChildId } = useApp()
  const [text, setText] = useState('')
  const [submittedText, setSubmittedText] = useState('')
  const [structuredEntry, setStructuredEntry] = useState(null)
  const [response, setResponse] = useState(null)
  const [addingToJournal, setAddingToJournal] = useState(false)
  const [journalAdded, setJournalAdded] = useState(false)
  const inputRef = useRef(null)

  async function handleSubmit(value) {
    const input = (value ?? text).trim()
    if (!input) return

    let structured = fallbackEntryStructure(input)
    try {
      structured = await structureEntryText(input)
    } catch {
      structured = fallbackEntryStructure(input)
    }

    const childIds = resolveChildIds(structured.childNames, [activeChildId])
    const event = addActivityEvent(structured.text, {
      childId: childIds[0] ?? activeChildId,
      source: 'manual',
      tagHints: subjectsToActivityTagHints(structured.subjects),
    })

    setSubmittedText(structured.text)
    setStructuredEntry(structured)
    setText('')
    setJournalAdded(false)
    setResponse({
      confirmation: 'Logged.',
      event,
    })
  }

  async function handleAddToJournal() {
    setAddingToJournal(true)
    try {
      let structured = structuredEntry ?? fallbackEntryStructure(submittedText)
      if (!structuredEntry) {
        try {
          structured = await structureEntryText(submittedText)
        } catch {
          structured = fallbackEntryStructure(submittedText)
        }
      }

      addJournalEntry({
        id: `je-${Date.now()}`,
        date: new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }),
        childIds: resolveChildIds(structured.childNames, [activeChildId]),
        title: structured.title,
        body: structured.text,
        tags: subjectsToJournalTags(structured.subjects),
      })

      setJournalAdded(true)
      navigate('/parent/journal')
    } catch {
      // Leave the button available so the parent can retry.
    } finally {
      setAddingToJournal(false)
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <div className="conv-input">
      <div className="conv-input__bar">
        <div className="conv-input__icon" aria-hidden="true">
          <span className="conv-input__shine" />
        </div>

        <label className="conv-input__prompt">
          <input
            ref={inputRef}
            className="conv-input__field"
            placeholder="Tell me what happened today..."
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </label>

        <button
          className="button button--primary-dark button--lg"
          onClick={() => handleSubmit()}
          disabled={!text.trim()}
          aria-label="Log activity"
        >
          Add
        </button>
      </div>
    </div>
  )
}
