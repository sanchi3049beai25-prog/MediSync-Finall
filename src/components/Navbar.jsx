import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

const links = [
  { label: 'Departments', to: '/departments' },
  { label: 'Doctors', to: '/doctors' },
  { label: 'About', to: '/about' },
]

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__logo" onClick={() => setOpen(false)}>
          <span className="navbar__logo-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22">
              <path d="M2 12h4l2-6 4 12 3-9 2 3h5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          MediSync
        </Link>

        <nav className="navbar__links">
          {links.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) => (isActive ? 'navbar__link-active' : '')}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__actions">
          <a href="tel:+911800112233" className="navbar__emergency">
            <span className="navbar__emergency-dot" aria-hidden="true"></span>
            Emergency: 1800-11-2233
          </a>
          <Link to="/appointment" className="btn btn--primary btn--sm">Book Appointment</Link>
        </div>

        <button
          className="navbar__toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {open && (
        <div className="navbar__mobile">
          {links.map((link) => (
            <NavLink key={link.label} to={link.to} onClick={() => setOpen(false)}>
              {link.label}
            </NavLink>
          ))}
          <Link to="/appointment" className="btn btn--primary" onClick={() => setOpen(false)}>
            Book Appointment
          </Link>
        </div>
      )}
    </header>
  )
}

export default Navbar
