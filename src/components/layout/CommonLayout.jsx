import { useContext } from 'react'
import { Outlet } from 'react-router'
import { ThemeContext } from '../../context/ThemeContext.js'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

function CommonLayout() {
  const { theme } = useContext(ThemeContext)

  return (
    <div className={`page theme-${theme}`}>
      <Navbar />
      <main className="main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default CommonLayout
