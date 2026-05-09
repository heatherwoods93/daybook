// src/components/common/SectionPanel.jsx
// Full-width workspace section wrapper for detail pages.

import './SectionPanel.css'

export default function SectionPanel({
  title,
  description,
  action,
  children,
  className = '',
}) {
  const panelClassName = ['section-panel', className].filter(Boolean).join(' ')

  return (
    <section className={panelClassName}>
      <header className="section-panel__header">
        <div>
          <h2>{title}</h2>
          {description && <p>{description}</p>}
        </div>

        {action && (
          <div className="section-panel__action">
            {action}
          </div>
        )}
      </header>

      <div className="section-panel__content">
        {children}
      </div>
    </section>
  )
}
