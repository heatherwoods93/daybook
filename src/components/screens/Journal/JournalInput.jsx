// src/components/screens/Journal/JournalInput.jsx
// The dark input box where parents log what happened.
// Calls the Anthropic API and renders an AIResult on success.

import { useState } from 'react'
import { CHILDREN } from '../../../data/children'
import AIResult from './AIResult'

// Tag variant cycle — maps response subjects to tag colour classes
const TAG_VARIANTS = ['coral', 'sage', 'apricot', 'wine', 'vanilla']

export default function JournalInput() {
  const [text, setText] = useState('')
  const [selectedChildIds, setSelectedChildIds] = useState(
    CHILDREN.map(c => c.id) // all selected by default
  )
  const [aiData, setAiData] = useState(null)   // null = not yet run
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  function toggleChild(id) {
    setSelectedChildIds(prev =>
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    )
  }

  async function handleFindLearning() {
    if (!text.trim()) return
    setLoading(true)
    setError(null)
    setAiData(null)

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: `You are Daybook's learning recognition AI for homeschool and unschool families.
Given a parent's description of what their child did, identify the genuine educational value.
Respond ONLY with valid JSON — no markdown, no preamble:
{"subjects":["3-6 concise learning area labels"],"emojis":["one emoji per subject"],"narrative":"2-3 sentence portfolio-ready description, third person, warm but professional","hours":1.5}`,
          messages: [{ role: 'user', content: text }],
        }),
      })

      const data = await res.json()
      const raw = data.content.map(b => b.text ?? '').join('')
      const parsed = JSON.parse(raw.replace(/```json|```/g, '').trim())

      // Attach a variant colour to each subject
      const tags = parsed.subjects.map((label, i) => ({
        label: `${parsed.emojis[i] ?? '📚'} ${label}`,
        variant: TAG_VARIANTS[i % TAG_VARIANTS.length],
      }))

      setAiData({ tags, narrative: parsed.narrative, hours: parsed.hours ?? 1 })

    } catch {
      // Fallback demo data so the UI isn't broken without an API key
      setAiData({
        tags: [
          { label: '🧬 Biology',              variant: 'coral'   },
          { label: '🌿 Ecology',              variant: 'sage'    },
          { label: '🗺️ Geography',            variant: 'apricot' },
          { label: '🎨 Nature Journaling',    variant: 'wine'    },
          { label: '🔍 Self-Directed Research',variant: 'vanilla' },
        ],
        narrative: 'Students engaged in field-based science study at the Gulf Coast Zoo, demonstrating genuine curiosity and strong observational skills across multiple disciplines. Nora developed scientific documentation skills through nature journaling, while Eli demonstrated intrinsic motivation by independently researching reptilian thermoregulation following the visit.',
        hours: 2,
      })
      setError('API unavailable — showing demo result.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className="card card--dark journal-input">
        <h2 className="journal-input__title">What did you learn today?</h2>
        <p className="journal-input__hint">
          Describe your day in your own words — a field trip, a video, a game, a rabbit hole.
          Daybook finds the learning in it.
        </p>

        <textarea
          className="textarea textarea--inverse"
          rows={4}
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="We spent the morning at the Gulf Coast zoo. The kids were fascinated by the alligator exhibit and we ended up having a long conversation about reptile biology and bayou ecosystems..."
        />

        <div className="journal-input__footer">
          {/* Child chips */}
          <div className="journal-input__chips">
            {CHILDREN.map(child => (
              <button
                key={child.id}
                className={`chip ${selectedChildIds.includes(child.id) ? 'chip--active' : ''}`}
                style={selectedChildIds.includes(child.id)
                  ? { background: child.color, borderColor: child.color }
                  : {}}
                onClick={() => toggleChild(child.id)}
              >
                {child.name}
              </button>
            ))}
          </div>

          <button
            className="button button--primary"
            onClick={handleFindLearning}
            disabled={loading || !text.trim()}
          >
            {loading
              ? <><span className="spinner" />Finding…</>
              : '✨ Find the learning'
            }
          </button>
        </div>
      </div>

      {/* AI result — only shown after a run */}
      {aiData && (
        <AIResult data={aiData} errorNote={error} />
      )}
    </>
  )
}
