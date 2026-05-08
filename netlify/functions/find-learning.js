// netlify/functions/find-learning.js
// Learning recognition AI for the Journal screen.
// Receives a parent's description of the day, returns subject tags + portfolio narrative.
// The API key never leaves the server.

import { INSIGHT_MODEL } from './model-constants.js'

const SYSTEM_PROMPT = `You are Daybook's learning recognition AI for homeschool and unschool families.
Given a parent's description of what their child did, identify the genuine educational value.
Respond ONLY with valid JSON — no markdown, no preamble:
{"title":"3-6 word descriptive title, e.g. Gulf Coast Zoo Field Trip","subjects":["3-6 concise learning area labels"],"emojis":["one emoji per subject"],"narrative":"2-3 sentence portfolio-ready description, third person, warm but professional","hours":1.5}`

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
      model: INSIGHT_MODEL,
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: text }],
    }),
  })

  if (!res.ok) {
    return {
      statusCode: 502,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Upstream API error' }),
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
