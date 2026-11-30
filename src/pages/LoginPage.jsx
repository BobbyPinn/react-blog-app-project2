import { useContext, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { AuthContext } from '../context/AuthContext.js'

const USERNAME_PATTERN = /^[A-Za-z0-9_]+$/

function validate({ username, password }) {
  const errors = {}
  const name = username.trim()

  if (!name) {
    errors.username = 'Username is required.'
  } else if (name.length < 3) {
    errors.username = 'Username must be at least 3 characters.'
  } else if (!USERNAME_PATTERN.test(name)) {
    errors.username = 'Username can only use letters, numbers, and underscores.'
  }

  if (!password) {
    errors.password = 'Password is required.'
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.'
  }

  return errors
}

function LoginPage() {
  const { user, isAuthenticated, login, logout } = useContext(AuthContext)
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ username: '', password: '' })
  const [errors, setErrors] = useState({})

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: undefined })
  }

  function handleSubmit(e) {
    e.preventDefault()
    const newErrors = validate(form)
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    login(form.username, form.password)
    navigate(location.state?.from || '/blog', { replace: true })
  }

  if (isAuthenticated) {
    return (
      <section className="card panel panel-narrow">
        <h1 className="post-title">You're logged in</h1>
        <p className="confirmation" role="status">
          Signed in as <strong>{user.username}</strong>
        </p>
        <button type="button" className="btn" onClick={logout}>
          Log out
        </button>
      </section>
    )
  }

  return (
    <section className="card panel panel-narrow">
      <h1 className="post-title">Log in</h1>
      <p className="meta">Log in to leave comments on any blog post.</p>
      <p className="hint">
        This is a demo with no real accounts: any valid username and password will work.
      </p>

      <form className="stack-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="login-username">Username</label>
        <input
          id="login-username"
          name="username"
          type="text"
          autoComplete="username"
          value={form.username}
          onChange={handleChange}
          aria-invalid={Boolean(errors.username)}
          aria-describedby={errors.username ? 'login-username-error' : undefined}
        />
        {errors.username && (
          <p id="login-username-error" className="field-error">{errors.username}</p>
        )}

        <label htmlFor="login-password">Password</label>
        <input
          id="login-password"
          name="password"
          type="password"
          autoComplete="current-password"
          value={form.password}
          onChange={handleChange}
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? 'login-password-error' : undefined}
        />
        {errors.password && (
          <p id="login-password-error" className="field-error">{errors.password}</p>
        )}

        <button type="submit" className="btn">Log in</button>
      </form>
    </section>
  )
}

export default LoginPage
