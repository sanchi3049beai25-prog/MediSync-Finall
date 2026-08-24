import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

// FUNCTIONAL COMPONENT: Layout is the shared shell (Navbar + Footer) for
// every route. <Outlet /> is where react-router injects whichever page
// matched the current URL (Home, DoctorsPage, etc).
function Layout() {
  const location = useLocation()

  // useEffect + DOM manipulation: whenever the route changes, scroll the
  // real browser window back to the top (window.scrollTo is a native DOM API).
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default Layout
