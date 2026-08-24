import { Link } from 'react-router-dom'

const points = [
  {
    title: 'One record, every department',
    desc: 'Labs, pharmacy, radiology and your consulting doctor all read the same live chart — no repeated forms, no lost reports.',
  },
  {
    title: 'Appointments that hold their slot',
    desc: 'Real-time doctor calendars mean the slot you book is the slot you get, with automatic reminders before you leave home.',
  },
  {
    title: 'Round-the-clock emergency sync',
    desc: 'Ambulance teams share vitals with the ER before arrival, cutting critical response time across our network.',
  },
]

// PROPS: `preview` is passed in by whichever page renders <About />.
// Home.jsx calls <About preview />, so this component shows a shortened
// version there; AboutPage.jsx calls <About /> (preview defaults to false)
// to show the full version. Same component, reused with different props.
function About({ preview = false }) {
  const items = preview ? points.slice(0, 2) : points

  return (
    <section className="about">
      <div className="about__inner">
        <div className="about__media">
          <img
            src="https://images.unsplash.com/photo-1516841273335-e39b37888115?auto=format&fit=crop&w=1100&q=80"
            alt="Medical team walking through a MediSync partner hospital corridor"
            loading="lazy"
          />
          <div className="about__badge">
            <strong>15 yrs</strong>
            <span>of connected care</span>
          </div>
        </div>

        <div className="about__copy">
          <p className="eyebrow">Why MediSync</p>
          <h2>Hospital management, built around the patient — not the paperwork</h2>
          <p className="about__lede">
            MediSync is the digital backbone behind our partner hospitals: it schedules
            doctors, tracks beds, and keeps every report synced across departments in
            real time, so your care team is never waiting on a fax.
          </p>

          <ul className="about__list">
            {items.map((p) => (
              <li key={p.title}>
                <span className="about__check" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="16" height="16">
                    <path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div>
                  <strong>{p.title}</strong>
                  <p>{p.desc}</p>
                </div>
              </li>
            ))}
          </ul>

          {preview && (
            <Link to="/about" className="btn btn--ghost" style={{ marginTop: '1.6rem' }}>
              More about MediSync
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}

export default About
