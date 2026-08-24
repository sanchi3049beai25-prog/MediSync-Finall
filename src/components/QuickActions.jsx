import { Link } from 'react-router-dom'

const actions = [
  {
    title: 'Book Appointment',
    desc: 'Consult a specialist within minutes',
    to: '/appointment',
    icon: (
      <svg viewBox="0 0 24 24" width="26" height="26"><path d="M4 5h16v16H4z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M4 9h16M8 3v4M16 3v4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /><path d="M9 14l2 2 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
    ),
  },
  {
    title: 'Find Departments',
    desc: 'Every specialty under one roof',
    to: '/departments',
    icon: (
      <svg viewBox="0 0 24 24" width="26" height="26"><path d="M12 21s-7-4.35-9.5-8.6C.6 8.7 2.3 4.8 6 4.2c2.1-.35 3.9.7 6 3 2.1-2.3 3.9-3.35 6-3 3.7.6 5.4 4.5 3.5 8.2C19 16.65 12 21 12 21z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
    ),
  },
  {
    title: 'Find a Doctor',
    desc: 'Search by specialty or hospital',
    to: '/doctors',
    icon: (
      <svg viewBox="0 0 24 24" width="26" height="26"><circle cx="12" cy="8" r="3.4" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M4.5 20c1.4-3.6 4.3-5.5 7.5-5.5s6.1 1.9 7.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
    ),
  },
  {
    title: 'About MediSync',
    desc: 'Why hospitals choose our platform',
    to: '/about',
    icon: (
      <svg viewBox="0 0 24 24" width="26" height="26"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M12 8h.01M11 11h1v6h1" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
    ),
  },
]

function QuickActions() {
  return (
    <section className="quick" aria-label="Quick actions">
      <div className="quick__inner">
        {actions.map((a) => (
          <Link to={a.to} className="quick__card" key={a.title}>
            <span className="quick__icon">{a.icon}</span>
            <span>
              <strong>{a.title}</strong>
              <p>{a.desc}</p>
            </span>
            <svg className="quick__arrow" viewBox="0 0 24 24" width="18" height="18">
              <path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default QuickActions
