// src/components/screens/Journal/Journal.jsx
// The learning journal screen.
// Contains JournalInput (the AI-powered entry box) and the entry list.

import './Journal.css'
import { JOURNAL_ENTRIES } from '../../../data/entries'
import JournalInput from './JournalInput'
import EntryCard from './EntryCard'

export default function Journal() {
  return (
    <main className="screen">
      {/* AI-powered input box */}
      <JournalInput />

      {/* Past entries */}
      <div className="section-header">Recent Entries</div>

      <div className="journal__entries">
        {JOURNAL_ENTRIES.map(entry => (
          <EntryCard key={entry.id} entry={entry} />
        ))}
      </div>
    </main>
  )
}
