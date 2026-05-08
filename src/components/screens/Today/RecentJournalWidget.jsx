// Widget

export default function RecentJournalWidget({ entries, onViewJournal }) {
  return (
    <section className="today-widget" aria-labelledby="recent-journal-heading">

      {/*ANCHOR - widget header */}

      <div className="today-widget__header">
        <h2 id="recent-journal-heading">Recent Journal Entries</h2>
        <button type="button" onClick={onViewJournal}>View journal</button>
      </div>

      {/*ANCHOR - entry list */}
      
      <div className="recent-journal-list">
        {entries.slice(0, 3).map(entry => (
          <article key={entry.id} className="recent-journal-item">
            <span>{entry.date}</span>
            <h3>{entry.title}</h3>
            <p>{entry.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
