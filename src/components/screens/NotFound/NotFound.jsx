import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import './NotFound.css'

export default function NotFound() {
  return (
    <main className="not-found" aria-labelledby="not-found-title">
      <div className="not-found__content">
        <p className="not-found__eyebrow">Page not found</p>
        <h1 id="not-found-title">This page isn&apos;t in Daybook.</h1>
        <p>The link may be outdated, or the address may have been entered incorrectly.</p>
        <Link className="button button--primary not-found__link" to="/parent/today">
          <ArrowLeft size={16} strokeWidth={1.9} aria-hidden="true" />
          Return to Today
        </Link>
      </div>
    </main>
  )
}
