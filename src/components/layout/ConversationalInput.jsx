// src/components/layout/ConversationalInput.jsx
// Persistent AI input bar — lives at the bottom of every screen.
// The parent tells it what happened; it confirms what it understood.

import { useState, useRef } from 'react'
import './ConversationalInput.css'
import { useApp } from '../../context/AppContext'

const VALID_SCREENS = ['today', 'journal', 'planner', 'subjects', 'attendance', 'portfolio']


export default function ConversationalInput() {
  const { setActiveScreen } = useApp()
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [response, setResponse] = useState(null)
  const inputRef = useRef(null)

  async function handleSubmit(value) {
    const input = (value ?? text).trim()
    if (!input || loading) return

    setLoading(true)
    setResponse(null)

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
      })
      setResponse(parsed)

    } catch {
      setResponse({
        confirmation: "I couldn't connect just now. You can keep logging and I'll sync when we're back.",
        actions: [],
        suggestions: ['Open journal', 'View today', 'Check attendance'],
      })
    } finally {
      setLoading(false)
      setText('')
    }
  }

  function handleSuggestion(suggestion) {
    handleSubmit(suggestion)
  }

  function dismiss() {
    setResponse(null)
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

          {response.suggestions?.length > 0 && (
            <div className="conv-input__suggestions">
              {response.suggestions.map(s => (
                <button
                  key={s}
                  className="chip chip--light"
                  onClick={() => handleSuggestion(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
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
