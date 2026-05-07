// src/components/layout/ConversationalInput.jsx
// Persistent input bar. The parent tells Daybook what happened;
// the Activity Log is updated immediately, without AI.

import { useState, useRef } from 'react'
import './ConversationalInput.css'
import { useApp } from '../../context/AppContext'
import { CHILDREN } from '../../data/children'

const TAG_VARIANTS = ['coral', 'sage', 'apricot', 'wine', 'vanilla']

export default function ConversationalInput() {
  const { setActiveScreen, addJournalEntry, addActivityEvent, activeChildId } = useApp()
  const [text, setText] = useState('')
  const [submittedText, setSubmittedText] = useState('')
  const [response, setResponse] = useState(null)
  const [addingToJournal, setAddingToJournal] = useState(false)
  const [journalAdded, setJournalAdded] = useState(false)
  const inputRef = useRef(null)

  function handleSubmit(value) {
    const input = (value ?? text).trim()
    if (!input) return

    const event = addActivityEvent(input, {
      childId: activeChildId,
      source: 'manual',
    })

    setSubmittedText(input)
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
      const res = await fetch('/api/find-learning', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: submittedText }),
      })
      if (!res.ok) throw new Error()
      const parsed = await res.json()

      const tags = parsed.subjects.map((label, i) => ({
        label: `${parsed.emojis[i] ?? 'Learning'} ${label}`,
        variant: TAG_VARIANTS[i % TAG_VARIANTS.length],
      }))

      addJournalEntry({
        id: `je-${Date.now()}`,
        date: new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }),
        childIds: CHILDREN.map(c => c.id),
        title: parsed.title,
        body: parsed.narrative,
        tags,
      })

      setJournalAdded(true)
      setActiveScreen('journal')
    } catch {
      // Leave the button available so the parent can retry.
    } finally {
      setAddingToJournal(false)
    }
  }

  function dismiss() {
    setResponse(null)
    setJournalAdded(false)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <div className="conv-input">
      {response && (
        <div className="conv-input__response">
          <div className="conv-input__response-header">
            <p className="conv-input__confirmation">{response.confirmation}</p>
            <button className="conv-input__dismiss" onClick={dismiss} aria-label="Dismiss">x</button>
          </div>

          <div className="conv-input__actions">
            <button
              className="button button--ghost button--sm"
              onClick={handleAddToJournal}
              disabled={addingToJournal || journalAdded}
            >
              {addingToJournal
                ? <><span className="spinner" /> Adding...</>
                : journalAdded
                ? 'Added to journal'
                : '+ Add to journal'
              }
            </button>
          </div>
        </div>
      )}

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
          className="button button--ghost-inverse"
          onClick={() => handleSubmit()}
          disabled={!text.trim()}
          aria-label="Log activity"
        >
          Log it
        </button>
      </div>
    </div>
  )
}
