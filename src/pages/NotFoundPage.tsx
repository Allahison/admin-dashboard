import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return <section className="panel not-found"><p className="page-eyebrow">PAGE NOT FOUND</p><h1>That view isn’t here.</h1><p>Try returning to your workspace overview.</p><Link className="primary-button" to="/dashboard">Back to overview</Link></section>
}
