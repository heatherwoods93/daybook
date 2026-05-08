// src/components/screens/Journal/Journal.jsx
// The learning journal screen.
// Contains JournalInput and the entry list.

import './Journal.css'
import { useApp } from '../../../context/AppContext'
import JournalInput from './JournalInput'
import EntryCard from './EntryCard'

export default function Journal() {
  const { journalEntries } = useApp()

  return (
    <main className="screen">
      <JournalInput />

      <div className="section-header">Recent Entries</div>

      <div className="journal__entries">
        {journalEntries.map(entry => (
          <EntryCard key={entry.id} entry={entry} />
        ))}
      </div>
    </main>
  )
}
