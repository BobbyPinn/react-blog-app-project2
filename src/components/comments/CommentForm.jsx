import { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthContext.js'

function CommentForm({ postId, onCommentPosted }) {
  const { user } = useContext(AuthContext)
  const [body, setBody] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!body.trim()) return

    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=UTF-8' },
      body: JSON.stringify({ postId, name: user.username, body: body.trim() }),
    })
      .then((response) => response.json())
      .then((data) => {
        onCommentPosted(data)
        setBody('')
      })
      .catch((error) => console.error('Error posting comment:', error))
  }

  return (
    <form className="stack-form comment-form" onSubmit={handleSubmit}>
      <h3>Leave a comment</h3>
      <p className="meta">Commenting as <strong>{user.username}</strong></p>

      <label htmlFor="comment-body">Comment</label>
      <textarea
        id="comment-body"
        rows="3"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        required
      />

      <button type="submit" className="btn">Submit</button>
    </form>
  )
}

export default CommentForm
