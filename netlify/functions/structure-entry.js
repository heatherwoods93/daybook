// netlify/functions/structure-entry.js
// Lightweight entry structuring for journal/activity creation.
// Uses Haiku by default. This is not the deeper "Find the Learning" layer.

import { ENTRY_MODEL } from './model-constants.js'

const SYSTEM_PROMPT = `You lightly structure parent-entered homeschool notes.
Keep the parent's original meaning, tone, specificity, and uncertainty intact.
Do not turn this into a portfolio narrative. Do not add deep reflection or analysis.

Return ONLY valid JSON with this shape:
{
  "title": "short memory-oriented title, 2-5 words preferred",
  "text": "lightly cleaned note, preserving the parent's tone and meaning",
  "subjects": ["0-4 concise subject or learning-area tags"],
  "childNames": ["0-3 child names only if obvious from the text"]
}

Guidelines:
- The title should be a memory anchor for scanning the journal timeline.
- Prefer the core activity, project, or topic as a noun phrase: "Minecraft Hotel Build", "Building a Minecraft Hotel", "Zoo Trip", "Trebuchet Build", "Lego Village Project", "Shark Documentary", "Egyptian Pyramid Build".
- Do not title entries by extracting a descriptive sentence fragment from the body.
- Avoid titles like "The Hotel Had Several Floors", "We Learned About Sharks", "An Exploration of Egypt", or anything that sounds like an essay, article, or blog post.
- Lightly reframe the title into natural activity/project phrasing; do not simply repeat the full entry when it is a sentence.
- Keep titles human and plain.
- Avoid academic, corporate, or AI-sounding titles.
- Avoid "Journal Note" unless the entry is extremely vague.
- Fix small typos or casing only when obvious.
- Do not make the note more impressive than it is.
- Tags should be plain labels like science, math, reading, writing, history, project.
- If the child or learning area is not obvious, leave it empty.`

const STOP_WORDS = new Set([
  'a',
  'an',
  'and',
  'at',
  'for',
  'in',
  'of',
  'on',
  'the',
  'to',
  'with',
])

const LEADING_WORDS = /^(we|i|they|he|she|maya|eli|nora)\s+/i
const SENTENCE_TITLE_PATTERNS = [
  /^(the|a|an)\s+.+\s+(had|has|was|were|is|are|went|did|made|built|learned)\b/i,
  /^we\s+(learned|talked|read|watched|built|made|went)\b/i,
  /^(an|a)\s+exploration\s+of\b/i,
]
const ACTIVITY_PATTERNS = [
  { pattern: /\b(?:built|building|made|created|constructed)\s+(?:a|an|the)\s+(.+?)\s+(?:in|on)\s+(minecraft)\b/i, build: ([object, material]) => `${material} ${object} Build` },
  { pattern: /\b(?:built|building|made|created|constructed)\s+(.+?)\s+(?:in|on)\s+(minecraft)\b/i, build: ([object, material]) => `${material} ${object} Build` },
  { pattern: /\b(?:went|visited|traveled)\s+(?:to|through)\s+(?:the\s+)?(.+)/i, build: ([place]) => `${place} Trip` },
  { pattern: /\bwatched\s+(?:a|an|the)?\s*(.+)/i, build: ([topic]) => topic },
  { pattern: /\bread\s+(?:a|an|the|about)?\s*(.+)/i, build: ([topic]) => `${topic} Reading` },
  { pattern: /\b(?:baked|cooked)\s+(?:a|an|the|homemade)?\s*(.+)/i, build: ([food]) => `Baking ${food}` },
  { pattern: /\bmade\s+(?:a|an|the)?\s*(homemade\s+.+|bread|cookies|cake|muffins|pizza|pasta|soup)\b/i, build: ([food]) => `Baking ${food}` },
  { pattern: /\b(?:built|made|created|constructed)\s+(?:a|an|the)\s+(.+?)\s+(?:out of|with|using)\s+(.+)/i, build: ([object, material]) => `${material} ${object} Build` },
  { pattern: /\b(?:built|made|created|constructed)\s+(.+?)\s+(?:out of|with|using)\s+(.+)/i, build: ([object, material]) => `${material} ${object} Build` },
  { pattern: /\b(?:built|building|made|created|constructed)\s+(?:a|an|the)\s+(.+)/i, build: ([object]) => `${object} Build` },
  { pattern: /\b(?:built|building|made|created|constructed)\s+(.+)/i, build: ([object]) => `${object} Build` },
]

function toTitleCase(text) {
  return String(text ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word, index) => {
      const lower = word.toLowerCase()
      if (index > 0 && STOP_WORDS.has(lower)) return lower
      return lower.charAt(0).toUpperCase() + lower.slice(1)
    })
    .join(' ')
}

function cleanTitleFragment(text) {
  return String(text ?? '')
    .replace(/[^\w\s'-]/g, '')
    .replace(LEADING_WORDS, '')
    .replace(/\b(today|yesterday|lately)\b/gi, '')
    .replace(/\blegos\b/gi, 'Lego')
    .replace(/\s+/g, ' ')
    .trim()
}

function makeFallbackTitle(text) {
  const cleaned = cleanTitleFragment(text)
  if (!cleaned) return 'Journal Note'

  for (const { pattern, build } of ACTIVITY_PATTERNS) {
    const match = cleaned.match(pattern)
    if (!match) continue

    const title = build(match.slice(1).map(cleanTitleFragment))
      .replace(/\s+/g, ' ')
      .trim()

    if (title) return toTitleCase(title).split(/\s+/).slice(0, 5).join(' ')
  }

  const words = cleaned.split(/\s+/).filter(Boolean).slice(0, 5)
  if (words.length === 0) return 'Journal note'

  return toTitleCase(words.join(' '))
}

function isAwkwardSentenceTitle(title) {
  const normalized = String(title ?? '').trim()
  if (!normalized) return true

  return SENTENCE_TITLE_PATTERNS.some(pattern => pattern.test(normalized))
}

function normalizeTitle(title, sourceText) {
  const cleanedTitle = cleanTitleFragment(title)
  const fallbackTitle = makeFallbackTitle(sourceText)

  if (!cleanedTitle || isAwkwardSentenceTitle(cleanedTitle)) {
    return fallbackTitle
  }

  const words = cleanedTitle.split(/\s+/).filter(Boolean)
  if (words.length > 6) return fallbackTitle

  return toTitleCase(words.slice(0, 5).join(' '))
}

function makeEntryResponse(entry) {
  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(entry),
  }
}

function makeFallbackResponse(text, reason) {
  return makeEntryResponse({
    title: makeFallbackTitle(text),
    text,
    subjects: [],
    childNames: [],
    structured: false,
    reason,
    model: ENTRY_MODEL,
  })
}

export const handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' }
  }

  let text
  let enrichment = null
  try {
    ;({ text, enrichment = null } = JSON.parse(event.body))
  } catch {
    return { statusCode: 400, body: JSON.stringify({ error: 'Invalid request body' }) }
  }

  const trimmed = String(text ?? '').trim()
  if (!trimmed) {
    return { statusCode: 400, body: JSON.stringify({ error: 'Text is required' }) }
  }

  const apiKey = process.env.DAYBOOK_ANTHROPIC_KEY
  if (!apiKey) {
    console.warn('structure-entry falling back: DAYBOOK_ANTHROPIC_KEY not set')
    return makeFallbackResponse(trimmed, 'missing_api_key')
  }

  let res
  const userContent = enrichment
    ? `Entry text:
${trimmed}

Deterministic NLP context, for light guidance only:
${JSON.stringify({
  titleCandidate: enrichment.titleCandidate,
  likelySubjects: enrichment.likelySubjects,
  detectedProjects: enrichment.detectedProjects,
  detectedChildren: enrichment.detectedChildren,
  confidence: enrichment.confidence,
})}`
    : trimmed

  try {
    res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: ENTRY_MODEL,
        max_tokens: 500,
        system: SYSTEM_PROMPT,
        messages: [{ role: 'user', content: userContent }],
      }),
    })
  } catch (error) {
    console.error('structure-entry upstream request failed', error)
    return makeFallbackResponse(trimmed, 'upstream_unreachable')
  }

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}))
    console.error('structure-entry upstream API error', {
      model: ENTRY_MODEL,
      status: res.status,
      detail: errBody,
    })
    return makeFallbackResponse(trimmed, `upstream_${res.status}`)
  }

  const data = await res.json()
  const raw = (data.content || []).map(block => block.text || '').join('')

  try {
    const parsed = JSON.parse(raw.replace(/```json|```/g, '').trim())
    return makeEntryResponse({
      title: normalizeTitle(parsed.title, trimmed),
      text: parsed.text || trimmed,
      subjects: Array.isArray(parsed.subjects) ? parsed.subjects : [],
      childNames: Array.isArray(parsed.childNames) ? parsed.childNames : [],
      structured: true,
      model: ENTRY_MODEL,
    })
  } catch {
    console.error('structure-entry parse error', { model: ENTRY_MODEL, raw })
    return makeFallbackResponse(trimmed, 'parse_error')
  }
}
