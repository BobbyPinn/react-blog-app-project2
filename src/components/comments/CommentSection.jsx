import { useContext, useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { AuthContext } from '../../context/AuthContext.js'
import CommentForm from './CommentForm.jsx'
import Spinner from '../layout/Spinner.jsx'

function CommentSection({ postId }) {
  const { isAuthenticated } = useContext(AuthContext)
  const location = useLocation()
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
      .then((response) => response.json())
      .then((data) => {
        setComments(data)
        setLoading(false)
      })
      .catch((error) => console.error('Error fetching comments:', error))
  }, [postId])

  function addComment(newComment) {
    setComments([...comments, { ...newComment, id: Date.now() }])
  }

  return (
    <section className="card">
      <h2>Comments ({comments.length})</h2>

      {loading && <Spinner label="Loading comments..." />}

      {!loading && comments.length === 0 && (
        <p className="empty">No comments yet. Be the first to comment!</p>
      )}

      <ul className="comment-list">
        {comments.map((c) => (
          <li key={c.id} className="comment">
            <span className="avatar" aria-hidden="true">
              {c.name.charAt(0).toUpperCase()}
            </span>
            <div>
              <p className="comment-name">{c.name}</p>
              <p>{c.body}</p>
            </div>
          </li>
        ))}
      </ul>

      {isAuthenticated ? (
        <CommentForm postId={postId} onCommentPosted={addComment} />
      ) : (
        <div className="comment-form login-prompt">
          <p>You need to be logged in to leave a comment.</p>
          <Link to="/login" state={{ from: location.pathname }} className="btn">
            Log in to comment
          </Link>
        </div>
      )}
    </section>
  )
}

export default CommentSection
