// src/components/layout/ConversationalInput.jsx
// Persistent AI input bar — lives at the bottom of every screen.
// The parent tells it what happened; it confirms and offers to log it.

import { useState, useRef } from 'react'
import './ConversationalInput.css'
import { useApp } from '../../context/AppContext'
import { CHILDREN } from '../../data/children'

const VALID_SCREENS = ['today', 'journal', 'planner', 'subjects', 'attendance', 'portfolio']
const TAG_VARIANTS  = ['coral', 'sage', 'apricot', 'wine', 'vanilla']

export default function ConversationalInput() {
  const { setActiveScreen, addJournalEntry, checkSubject, activeChildId } = useApp()
  const [text, setText]                       = useState('')
  const [submittedText, setSubmittedText]     = useState('')
  const [loading, setLoading]                 = useState(false)
  const [response, setResponse]               = useState(null)
  const [addingToJournal, setAddingToJournal] = useState(false)
  const [journalAdded, setJournalAdded]       = useState(false)
  const inputRef = useRef(null)

  async function handleSubmit(value) {
    const input = (value ?? text).trim()
    if (!input || loading) return

    setLoading(true)
    setResponse(null)
    setJournalAdded(false)
    setSubmittedText(input)
    setText('')

    try {
      const res = await fetch('/api/intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: input }),
      })
      if (!res.ok) throw new Error('Function error')
      const parsed = await res.json()

      parsed.actions?.forEach(action => {
        if (action.type === 'navigate' && VALID_SCREENS.includes(action.screen)) {
          setActiveScreen(action.screen)
        }
        if (action.type === 'check_subject') {
          action.subjects?.forEach(name => checkSubject(activeChildId, name))
        }
      })
      setResponse(parsed)

    } catch {
      setResponse({
        confirmation: "I couldn't connect just now. You can keep logging and I'll sync when we're back.",
        actions: [],
      })
    } finally {
      setLoading(false)
    }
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
        label: `${parsed.emojis[i] ?? '📚'} ${label}`,
        variant: TAG_VARIANTS[i % TAG_VARIANTS.length],
      }))

      addJournalEntry({
        id:       `je-${Date.now()}`,
        date:     new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }),
        childIds: CHILDREN.map(c => c.id),
        title:    parsed.title,
        body:     parsed.narrative,
        tags,
      })

      setJournalAdded(true)
      setActiveScreen('journal')

    } catch {
      // leave button available so parent can retry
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
            <button className="conv-input__dismiss" onClick={dismiss} aria-label="Dismiss">✕</button>
          </div>

          <div className="conv-input__actions">
            <button
              className="button button--ghost button--sm"
              onClick={handleAddToJournal}
              disabled={addingToJournal || journalAdded}
            >
              {addingToJournal
                ? <><span className="spinner" /> Adding…</>
                : journalAdded
                ? '✓ Added to journal'
                : '+ Add to journal'
              }
            </button>
          </div>
        </div>
      )}

      <div className="conv-input__bar">
        <input
          ref={inputRef}
          className="input conv-input__field"
          placeholder="we read for an hour and did some math..."
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
        />
        <button
          className="button button--primary conv-input__submit"
          onClick={() => handleSubmit()}
          disabled={loading || !text.trim()}
          aria-label="Send"
        >
          {loading
            ? <span className="spinner" />
            : <span className="conv-input__arrow">↵</span>
          }
        </button>
      </div>
    </div>
  )
}
