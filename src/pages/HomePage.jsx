import { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router'
import { AuthContext } from '../context/AuthContext.js'
import Spinner from '../components/layout/Spinner.jsx'

function HomePage() {
  const { user, isAuthenticated } = useContext(AuthContext)
  const [latest, setLatest] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=3')
      .then((response) => response.json())
      .then((data) => {
        setLatest(data)
        setLoading(false)
      })
      .catch((error) => console.error('Error fetching posts:', error))
  }, [])

  return (
    <div className="home">
      <section className="hero">
        <h1 className="hero-title">
          {isAuthenticated ? `Welcome back, ${user.username}` : 'Welcome to Niner Dev Notes'}
        </h1>
        <p className="hero-text">
          I'm a UNC Charlotte student writing about what I learn building React apps
          in ITIS 3135. Anyone can read the posts.{' '}
          {isAuthenticated
            ? 'You can comment on any post as you read.'
            : 'Log in to comment under your username.'}
        </p>
        <div className="hero-actions">
          <Link to="/blog" className="btn">Explore Blog</Link>
          {!isAuthenticated && (
            <Link to="/login" className="btn btn-outline">Log in</Link>
          )}
        </div>
      </section>

      <section aria-labelledby="latest-heading">
        <div className="section-head">
          <h2 id="latest-heading" className="section-title">Latest posts</h2>
          <Link to="/blog" className="read-more">All posts →</Link>
        </div>

        {loading && <Spinner label="Loading posts..." />}

        <ul className="post-list">
          {latest.map((post) => (
            <li key={post.id} className="post-card">
              <span className="post-num" aria-hidden="true">
                {String(post.id).padStart(2, '0')}
              </span>
              <div>
                <h3>
                  <Link to={`/post/${post.id}`}>{post.title}</Link>
                </h3>
                <p>{post.body.slice(0, 100)}...</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default HomePage
