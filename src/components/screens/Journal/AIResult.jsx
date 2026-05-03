// src/components/screens/Journal/AIResult.jsx
// Displays the AI-parsed learning tags and narrative.
// Props:
//   data      — { tags, narrative, hours }
//   errorNote — optional string shown when falling back to demo data

export default function AIResult({ data, errorNote }) {
  return (
    <div className="ai-result animate-fade-up">
      <div className="ai-result__header">
        <span className="badge badge--inverse">Daybook AI</span>
        <span className="ai-result__title">Learning found in your entry</span>
      </div>

      {errorNote && (
        <p className="text-xs text-muted" style={{ marginBottom: 'var(--space-3)' }}>
          {errorNote}
        </p>
      )}

      {/* Learning tags */}
      <div className="ai-result__tags">
        {data.tags.map((tag, i) => (
          <span key={i} className={`tag tag--${tag.variant}`}>
            {tag.label}
          </span>
        ))}
      </div>

      {/* Portfolio-ready narrative */}
      <p className="ai-result__narrative">{data.narrative}</p>

      {/* Actions */}
      <div className="ai-result__actions">
        <button className="button button--primary button--sm">Save to Journal</button>
        <button className="button button--ghost button--sm">Add to Portfolio</button>
        <button className="button button--ghost button--sm">
          Log {data.hours}h attendance
        </button>
      </div>
    </div>
  )
}
