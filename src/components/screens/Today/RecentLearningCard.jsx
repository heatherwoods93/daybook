import { MapPin } from 'lucide-react'

// Card

export default function RecentLearningCard({ item }) {
  return (
    <article className="recent-learning-card" style={{ '--recent-accent': item.accentColor }}>
      <div className="recent-learning-card__icon" aria-hidden="true">
        <MapPin size={15} strokeWidth={1.8} />
      </div>

      <div className="recent-learning-card__content">
        {/*ANCHOR - card meta data */}
        <div className="recent-learning-card__meta">
          <span>{item.children}</span>
          <time>{item.date}</time>
        </div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>

        {/*ANCHOR - tags */}
        <div className="recent-learning-card__tags">
          {item.tags.map(tag => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </article>
  )
}
