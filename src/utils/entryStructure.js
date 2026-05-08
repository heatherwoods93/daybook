import { CHILDREN } from '../data/children'

export const JOURNAL_TAG_VARIANTS = ['coral', 'sage', 'apricot', 'wine', 'vanilla']
const USE_AI_ENTRY_STRUCTURING = false

export function fallbackEntryStructure(text, enrichment = null) {
  return {
    title: enrichment?.titleCandidate || 'Journal note',
    text: String(text ?? '').trim(),
    subjects: enrichment?.tags ?? [],
    childNames: enrichment?.detectedChildren ?? [],
    enrichment,
  }
}

async function classifyEntryText(text) {
  const { classifyEntry } = await import('../lib/nlp/classifyEntry.js')
  return classifyEntry(text)
}

export async function structureEntryText(text) {
  const trimmed = String(text ?? '').trim()
  if (!trimmed) return fallbackEntryStructure('')
  const enrichment = await classifyEntryText(trimmed)

  if (!USE_AI_ENTRY_STRUCTURING) {
    return fallbackEntryStructure(trimmed, enrichment)
  }

  const res = await fetch('/api/structure-entry', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: trimmed, enrichment }),
  })

  if (!res.ok) return fallbackEntryStructure(trimmed, enrichment)

  const parsed = await res.json()
  return {
    title: parsed.title || enrichment.titleCandidate || 'Journal note',
    text: parsed.text || trimmed,
    subjects: Array.isArray(parsed.subjects) && parsed.subjects.length > 0
      ? parsed.subjects
      : enrichment.tags,
    childNames: Array.isArray(parsed.childNames) && parsed.childNames.length > 0
      ? parsed.childNames
      : enrichment.detectedChildren,
    enrichment,
  }
}

export function resolveChildIds(childNames, fallbackIds = CHILDREN.map(child => child.id)) {
  const names = new Set(
    (childNames ?? [])
      .map(name => String(name).trim().toLowerCase())
      .filter(Boolean)
  )

  if (names.size === 0) return fallbackIds

  const childIds = CHILDREN
    .filter(child => names.has(child.name.toLowerCase()))
    .map(child => child.id)

  return childIds.length > 0 ? childIds : fallbackIds
}

export function subjectsToJournalTags(subjects) {
  return (subjects ?? [])
    .map(subject => String(subject).trim())
    .filter(Boolean)
    .slice(0, 5)
    .map((label, index) => ({
      label,
      variant: JOURNAL_TAG_VARIANTS[index % JOURNAL_TAG_VARIANTS.length],
    }))
}

export function subjectsToActivityTagHints(subjects) {
  return (subjects ?? [])
    .map(subject => String(subject).trim())
    .filter(Boolean)
    .slice(0, 4)
    .map(label => ({ label, type: 'domain' }))
}
