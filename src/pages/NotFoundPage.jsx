import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <section className="card">
      <h1 className="post-title">Page not found</h1>
      <p>Sorry, the page you're looking for doesn't exist.</p>
      <Link to="/" className="read-more">← Back to home</Link>
    </section>
  )
}

export default NotFoundPage
