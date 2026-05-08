// src/components/screens/Journal/EntryCard.jsx
// A single past journal entry.
// Props:
//   entry — entry object from entries.js

import { CHILDREN } from '../../../data/children'

export default function EntryCard({ entry }) {
  const tags = entry.tags ?? []
  // Resolve full child objects from ids
  const entryChildren = entry.childIds
    .map(id => CHILDREN.find(c => c.id === id))
    .filter(Boolean)

  return (
    <article className="entry-card">
      <div className="entry-card__header">
        <span className="entry-card__date">{entry.date}</span>

        <div className="entry-card__avatars">
          {entryChildren.map(child => (
            <div
              key={child.id}
              className="avatar avatar--sm"
              style={{ background: child.color }}
              title={child.name}
            >
              {child.initial}
            </div>
          ))}
        </div>
      </div>

      {entry.title && <h3 className="entry-card__title">{entry.title}</h3>}
      <p className="entry-card__body">{entry.body}</p>

      {tags.length > 0 && (
        <div className="entry-card__tags">
          {tags.map((tag, i) => (
            <span key={i} className={`tag tag--${tag.variant}`}>
              {tag.label}
            </span>
          ))}
        </div>
      )}
    </article>
  )
}
