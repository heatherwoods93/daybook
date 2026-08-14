import { SUBJECT_COLOR_OPTIONS, SUBJECT_SEEDS } from '../../data/subjects.js'

const STORAGE_KEY = 'daybook:subjects'
const SCHEMA_VERSION = 1
const WEEKDAYS = new Set(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'])
const COLOR_KEYS = new Set(SUBJECT_COLOR_OPTIONS.map(option => option.key))

function makeId() {
  if (globalThis.crypto?.randomUUID) return `subject_${globalThis.crypto.randomUUID()}`
  return `subject_${Date.now()}_${Math.random().toString(16).slice(2)}`
}

function normalizeSubject(subject) {
  const name = String(subject?.name ?? '').trim()
  const childId = String(subject?.childId ?? '').trim()
  const id = String(subject?.id ?? '').trim()
  if (!id || !childId || !name) return null

  return {
    id,
    childId,
    name,
    emoji: String(subject.emoji ?? '').trim().slice(0, 8),
    colorKey: COLOR_KEYS.has(subject.colorKey) ? subject.colorKey : 'math',
    usualDays: Array.from(new Set(subject.usualDays ?? [])).filter(day => WEEKDAYS.has(day)),
    archivedAt: subject.archivedAt ? String(subject.archivedAt) : null,
    ...(subject.legacySlug ? { legacySlug: String(subject.legacySlug) } : {}),
  }
}

function seedRecords() {
  return SUBJECT_SEEDS.map(subject => ({ ...subject, usualDays: [...subject.usualDays] }))
}

export function loadSubjects() {
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (!stored) return { subjects: seedRecords(), error: '' }

  try {
    const parsed = JSON.parse(stored)
    if (parsed?.version !== SCHEMA_VERSION) {
      return { subjects: seedRecords(), error: 'Saved Subjects use an unsupported version.' }
    }
    if (!Array.isArray(parsed.subjects)) throw new Error('Invalid Subject store')
    const subjects = parsed.subjects.map(normalizeSubject)
    if (subjects.some(subject => !subject)) throw new Error('Invalid Subject record')
    const ids = new Set(subjects.map(subject => subject.id))
    if (ids.size !== subjects.length) throw new Error('Duplicate Subject IDs')
    return { subjects, error: '' }
  } catch {
    return {
      subjects: seedRecords(),
      error: 'Saved Subjects could not be read. Starter Subjects are shown without replacing the saved data.',
    }
  }
}

function persist(subjects) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: SCHEMA_VERSION, subjects }))
}

export function replaceSubjectRecords(subjects) {
  persist(subjects)
  return subjects
}

export function createSubjectRecord(subjects, input) {
  const subject = normalizeSubject({ ...input, id: makeId(), archivedAt: null })
  if (!subject) throw new Error('A Subject name and child are required.')
  const next = [...subjects, subject]
  persist(next)
  return { subjects: next, subject }
}

export function updateSubjectRecord(subjects, subjectId, changes) {
  let updated = null
  const next = subjects.map(subject => {
    if (subject.id !== subjectId) return subject
    updated = normalizeSubject({ ...subject, ...changes, id: subject.id, childId: subject.childId })
    if (!updated) throw new Error('A Subject name is required.')
    return updated
  })
  if (!updated) throw new Error('That Subject is no longer available.')
  persist(next)
  return { subjects: next, subject: updated }
}

export function archiveSubjectRecord(subjects, subjectId) {
  return updateSubjectRecord(subjects, subjectId, { archivedAt: new Date().toISOString() })
}
