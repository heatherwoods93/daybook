// src/components/screens/Portfolio/PortfolioEntry.jsx
// A single portfolio entry card.
// Reuses the same visual pattern as EntryCard in Journal,
// with an additional title field.

import { CHILDREN } from '../../../data/children'

export default function PortfolioEntry({ entry }) {
  const entryChildren = entry.childIds
    .map(id => CHILDREN.find(c => c.id === id))
    .filter(Boolean)

  return (
    <article className="entry-card">
      <div className="entry-card__header">
        <span className="entry-card__date">
          {entry.date}
          {entry.title && (
            <span className="text-secondary"> — {entry.title}</span>
          )}
        </span>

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

      <p className="entry-card__body">{entry.body}</p>

      <div className="entry-card__tags">
        {entry.tags.map((tag, i) => (
          <span key={i} className={`tag tag--${tag.variant}`}>
            {tag.label}
          </span>
        ))}
      </div>
    </article>
  )
}
