import { useState } from 'react'
import { SUBJECT_COLOR_OPTIONS } from '../../../data/subjects'

export default function SubjectIdentityForm({ initialValues, submitLabel, onSubmit, onCancel }) {
  const [name, setName] = useState(initialValues?.name ?? '')
  const [emoji, setEmoji] = useState(initialValues?.emoji ?? '')
  const [colorKey, setColorKey] = useState(initialValues?.colorKey ?? SUBJECT_COLOR_OPTIONS[0].key)
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (!name.trim()) {
      setError('Enter a Subject name.')
      return
    }
    const saved = onSubmit({ name, emoji, colorKey })
    if (saved === false) setError('This Subject could not be saved. Your changes are still here.')
  }

  return (
    <form className="subject-identity-form" onSubmit={handleSubmit}>
      <div className="subject-field subject-field--name">
        <label htmlFor="subject-name">Subject name</label>
        <input
          id="subject-name"
          className="input"
          value={name}
          onChange={event => { setName(event.target.value); setError('') }}
          autoFocus
          aria-describedby={error ? 'subject-form-error' : undefined}
        />
      </div>
      <div className="subject-field subject-field--emoji">
        <label htmlFor="subject-emoji">Icon <span>(optional)</span></label>
        <input
          id="subject-emoji"
          className="input"
          value={emoji}
          onChange={event => setEmoji(event.target.value)}
          placeholder="📚"
        />
      </div>
      <div className="subject-field subject-field--color">
        <label htmlFor="subject-color">Color</label>
        <select id="subject-color" className="input" value={colorKey} onChange={event => setColorKey(event.target.value)}>
          {SUBJECT_COLOR_OPTIONS.map(option => <option key={option.key} value={option.key}>{option.label}</option>)}
        </select>
      </div>
      {error && <p id="subject-form-error" className="subject-form-error" role="alert">{error}</p>}
      <div className="subject-form-actions">
        <button className="button button--primary" type="submit">{submitLabel}</button>
        <button className="button button--ghost" type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}
