import { useContext } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'
import { ThemeContext } from '../../context/ThemeContext.js'
import { AuthContext } from '../../context/AuthContext.js'

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext)
  const { user, isAuthenticated, logout } = useContext(AuthContext)
  const navigate = useNavigate()
  const nextTheme = theme === 'light' ? 'dark' : 'light'

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="brand">Niner Dev Notes</Link>
        <nav className="nav" aria-label="Main">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/blog">Blog Posts</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          {isAuthenticated ? (
            <>
              <span className="nav-user">Hi, {user.username}</span>
              <button type="button" className="theme-toggle" onClick={handleLogout}>
                Log out
              </button>
            </>
          ) : (
            <Link to="/login" className="nav-login">Log in</Link>
          )}
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${nextTheme} mode`}
          >
            {theme === 'light' ? 'Dark' : 'Light'}
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
