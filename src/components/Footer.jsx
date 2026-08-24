import { Link } from 'react-router-dom'

const columns = [
  {
    title: 'For Patients',
    links: [
      { label: 'Find a Doctor', to: '/doctors' },
      { label: 'Book Appointment', to: '/appointment' },
      { label: 'Departments', to: '/departments' },
      { label: 'About MediSync', to: '/about' },
    ],
  },
  {
    title: 'Departments',
    links: [
      { label: 'Cardiac Sciences', to: '/departments' },
      { label: 'Neurosciences', to: '/departments' },
      { label: 'Orthopaedics', to: '/departments' },
      { label: 'Oncology', to: '/departments' },
    ],
  },
  {
    title: 'Hospital',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Our Doctors', to: '/doctors' },
      { label: 'Book Appointment', to: '/appointment' },
      { label: 'Home', to: '/' },
    ],
  },
]

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <span className="navbar__logo-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20">
              <path d="M2 12h4l2-6 4 12 3-9 2 3h5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div>
            <strong>MediSync</strong>
            <p>Smart hospital management, connected end to end.</p>
          </div>
        </div>

        <div className="footer__cols">
          {columns.map((col) => (
            <div key={col.title}>
              <h3>{col.title}</h3>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}><Link to={link.to}>{link.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} MediSync Healthcare. All rights reserved.</span>
        <div className="footer__social">
          <a href="#top" aria-label="Instagram">IG</a>
          <a href="#top" aria-label="Facebook">FB</a>
          <a href="#top" aria-label="LinkedIn">IN</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
