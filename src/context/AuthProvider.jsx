import { useState, useEffect } from 'react'
import { AuthContext } from './AuthContext.js'

const STORAGE_KEY = 'user'

function loadUser() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return saved && typeof saved.username === 'string' ? saved : null
  } catch {
    return null
  }
}

function AuthProvider({ children }) {
  const [user, setUser] = useState(loadUser)

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
  }, [user])

  // There is no backend, so any username/password that passes the
  // LoginPage validation is accepted. The password is never stored.
  // eslint-disable-next-line no-unused-vars
  function login(username, password) {
    setUser({ username: username.trim() })
  }

  function logout() {
    setUser(null)
  }

  const value = { user, isAuthenticated: user !== null, login, logout }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthProvider
