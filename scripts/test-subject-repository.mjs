import assert from 'node:assert/strict'

const values = new Map()
globalThis.window = {
  localStorage: {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  },
}

const {
  archiveSubjectRecord,
  createSubjectRecord,
  loadSubjects,
  replaceSubjectRecords,
  updateSubjectRecord,
} = await import('../src/features/subjects/subjectRepository.js')

const initial = loadSubjects()
assert.equal(initial.error, '')
assert.ok(initial.subjects.length > 0)
assert.ok(initial.subjects.every(subject => subject.childId && subject.id && !subject.archivedAt))

const mayaCreated = createSubjectRecord(initial.subjects, {
  childId: 'maya',
  name: 'Science',
  colorKey: 'science',
  usualDays: ['monday', 'monday', 'invalid'],
}).subject
const afterMaya = loadSubjects().subjects
const eliCreated = createSubjectRecord(afterMaya, {
  childId: 'eli',
  name: 'Science',
  colorKey: 'science',
  usualDays: [],
}).subject

assert.notEqual(mayaCreated.id, eliCreated.id)
assert.equal(mayaCreated.name, eliCreated.name)
assert.deepEqual(mayaCreated.usualDays, ['monday'])

const renamed = updateSubjectRecord(loadSubjects().subjects, eliCreated.id, {
  name: 'General Science',
  usualDays: ['tuesday', 'thursday'],
}).subject
assert.equal(renamed.id, eliCreated.id)
assert.equal(renamed.childId, 'eli')

const archived = archiveSubjectRecord(loadSubjects().subjects, renamed.id).subject
assert.ok(archived.archivedAt)
assert.equal(loadSubjects().subjects.find(subject => subject.id === renamed.id)?.archivedAt, archived.archivedAt)

values.set('daybook:subjects', '{bad json')
const malformed = loadSubjects()
assert.ok(malformed.error)
assert.ok(malformed.subjects.length > 0)
assert.equal(values.get('daybook:subjects'), '{bad json')
replaceSubjectRecords(malformed.subjects)
assert.equal(loadSubjects().error, '')

console.log('Subject repository checks passed.')
