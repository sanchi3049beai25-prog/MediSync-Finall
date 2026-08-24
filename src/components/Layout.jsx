import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

// FUNCTIONAL COMPONENT: Layout is the shared shell (Navbar + Footer) for
// every route. <Outlet /> is where react-router injects whichever page
// matched the current URL (Home, DoctorsPage, etc).
function Layout() {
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
