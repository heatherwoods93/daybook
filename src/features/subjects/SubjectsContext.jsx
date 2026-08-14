import { createContext, useContext, useMemo, useState } from 'react'
import {
  archiveSubjectRecord,
  createSubjectRecord,
  loadSubjects,
  replaceSubjectRecords,
  updateSubjectRecord,
} from './subjectRepository.js'

const SubjectsContext = createContext(null)

export function SubjectsProvider({ children }) {
  const [initial] = useState(loadSubjects)
  const [subjects, setSubjects] = useState(initial.subjects)
  const [storageError, setStorageError] = useState(initial.error)
  const [recoveryNeeded, setRecoveryNeeded] = useState(Boolean(initial.error))

  function runMutation(mutation) {
    if (recoveryNeeded) {
      setStorageError('Choose “Use starter Subjects” before making changes to unreadable saved data.')
      return null
    }
    try {
      const result = mutation(subjects)
      setSubjects(result.subjects)
      setStorageError('')
      return result.subject
    } catch (error) {
      setStorageError(error instanceof Error ? error.message : 'Subjects could not be saved.')
      return null
    }
  }

  function recoverSubjects() {
    try {
      replaceSubjectRecords(subjects)
      setRecoveryNeeded(false)
      setStorageError('')
      return true
    } catch {
      setStorageError('Starter Subjects could not be saved in this browser.')
      return false
    }
  }

  const value = useMemo(() => ({
    subjects,
    storageError,
    recoveryNeeded,
    recoverSubjects,
    listActiveSubjects: childId => subjects.filter(subject => subject.childId === childId && !subject.archivedAt),
    findActiveSubject: (childId, subjectId) => subjects.find(subject => (
      subject.childId === childId
      && !subject.archivedAt
      && (subject.id === subjectId || subject.legacySlug === subjectId)
    )),
    createSubject: input => runMutation(current => createSubjectRecord(current, input)),
    updateSubject: (subjectId, changes) => runMutation(current => updateSubjectRecord(current, subjectId, changes)),
    archiveSubject: subjectId => runMutation(current => archiveSubjectRecord(current, subjectId)),
  }), [recoveryNeeded, storageError, subjects])

  return <SubjectsContext.Provider value={value}>{children}</SubjectsContext.Provider>
}

export function useSubjects() {
  const context = useContext(SubjectsContext)
  if (!context) throw new Error('useSubjects must be used inside SubjectsProvider')
  return context
}
