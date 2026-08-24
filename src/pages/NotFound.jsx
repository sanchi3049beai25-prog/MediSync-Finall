import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="not-found">
      <p className="eyebrow">404</p>
      <h1>This page isn't synced yet</h1>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn btn--primary">Back to Home</Link>
    </section>
  )
}

export default NotFound
