import { CHILDREN } from '../data/children'

export const JOURNAL_TAG_VARIANTS = ['coral', 'sage', 'apricot', 'wine', 'vanilla']

export function fallbackEntryStructure(text) {
  return {
    title: 'Journal note',
    text: String(text ?? '').trim(),
    subjects: [],
    childNames: [],
  }
}

export async function structureEntryText(text) {
  const trimmed = String(text ?? '').trim()
  if (!trimmed) return fallbackEntryStructure('')

  const res = await fetch('/api/structure-entry', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: trimmed }),
  })

  if (!res.ok) throw new Error('Could not structure entry')

  const parsed = await res.json()
  return {
    title: parsed.title || 'Journal note',
    text: parsed.text || trimmed,
    subjects: Array.isArray(parsed.subjects) ? parsed.subjects : [],
    childNames: Array.isArray(parsed.childNames) ? parsed.childNames : [],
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
