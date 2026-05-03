// src/components/screens/Portfolio/Portfolio.jsx

import './Portfolio.css'
import { useApp } from '../../../context/AppContext'
import { PORTFOLIO_ENTRIES } from '../../../data/entries'
import PortfolioEntry from './PortfolioEntry'

export default function Portfolio() {
  const { activeChild } = useApp()

  return (
    <main className="screen">
      {/* Header banner */}
      <div className="card card--dark portfolio__header">
        <div>
          <h2 className="font-brand portfolio__name">
            {activeChild.name}'s Portfolio
          </h2>
          <p className="text-sm" style={{ color: 'var(--text-inverse-muted)', marginTop: 4 }}>
            9th Grade · 2024–2025 · {PORTFOLIO_ENTRIES.length} entries
          </p>
        </div>

        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          <button className="button button--primary button--sm">
            ✨ Generate narrative
          </button>
          <button className="button button--ghost-inverse button--sm">
            📄 Export PDF
          </button>
        </div>
      </div>

      <div className="section-header">Entries</div>

      <div className="portfolio__entries">
        {PORTFOLIO_ENTRIES.map(entry => (
          <PortfolioEntry key={entry.id} entry={entry} />
        ))}
      </div>
    </main>
  )
}
