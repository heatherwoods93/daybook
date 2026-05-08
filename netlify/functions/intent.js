// netlify/functions/intent.js
// Conversational input intent parser.
// Receives the parent's natural-language message, returns structured actions + confirmation.
// The API key never leaves the server.

import { ENTRY_MODEL } from './model-constants.js'

const SYSTEM_PROMPT = `You are Daybook, a calm and capable homeschool assistant. The parent just typed something. Understand what happened or what they want to do, then respond.

Return ONLY valid JSON — no markdown, no preamble:
{
  "confirmation": "Brief, factual, warm. Mention what you understood. Max 2 sentences. Never say great job, reminder, don't forget, you haven't, stay on track, or gentle nudge.",
  "actions": [
    { "type": "navigate", "screen": "today" | "journal" | "planner" | "subjects" | "attendance" | "portfolio" },
    { "type": "check_subject", "subjects": ["subject names"] },
    { "type": "note_hours", "hours": 2.5 },
    { "type": "note_attendance", "status": "school" | "field_trip" | "sick" | "holiday" }
  ]
}

IMPORTANT — check_subject: ONLY include this action when the parent explicitly says a subject is done, completed, finished, or checked off. Do NOT include it when a subject is merely mentioned or touched on. "we did some biology" is NOT check_subject. "biology is done" or "finished writing" IS check_subject.

Voice: warm but not effusive. Speak like a capable friend with a perfect memory and zero opinions about how they homeschool. Never imply they're behind or should have done something differently.`

export const handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' }
  }

  const apiKey = process.env.DAYBOOK_ANTHROPIC_KEY
  if (!apiKey) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'DAYBOOK_ANTHROPIC_KEY not set' }),
    }
  }

  let text
  try {
    ;({ text } = JSON.parse(event.body))
  } catch {
    return { statusCode: 400, body: JSON.stringify({ error: 'Invalid request body' }) }
  }

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: ENTRY_MODEL,
      max_tokens: 512,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: text }],
    }),
  })

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}))
    return {
      statusCode: 502,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Upstream API error', status: res.status, detail: errBody }),
    }
  }

  const data = await res.json()
  const raw = (data.content || []).map(b => b.text || '').join('')

  try {
    const parsed = JSON.parse(raw.replace(/```json|```/g, '').trim())
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(parsed),
    }
  } catch {
    return {
      statusCode: 502,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Could not parse AI response' }),
    }
  }
}
