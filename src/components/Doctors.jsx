import { Link } from 'react-router-dom'

const doctors = [
  {
    name: 'Dr. Ananya Rao',
    role: 'Senior Cardiologist, 18 yrs exp.',
    photo: 'https://images.unsplash.com/photo-1758691463384-771db2f192b3?auto=format&fit=crop&w=400&q=80',
  },
  { name: 'Dr. Karan Mehta', role: 'Neurosurgeon, 14 yrs exp.', initials: 'KM' },
  { name: 'Dr. Priya Nair', role: 'Paediatrician, 11 yrs exp.', initials: 'PN' },
  { name: 'Dr. Sameer Iqbal', role: 'Orthopaedic Surgeon, 16 yrs exp.', initials: 'SI' },
  { name: 'Dr. Leela Menon', role: 'Oncologist, 12 yrs exp.', initials: 'LM' },
  { name: 'Dr. Arjun Das', role: 'Nephrologist, 9 yrs exp.', initials: 'AD' },
]

function Doctors({ preview = false }) {
  const items = preview ? doctors.slice(0, 4) : doctors

  return (
    <section className="doctors">
      <div className="section-head">
        <p className="eyebrow">Find a Doctor</p>
        <h2>{preview ? 'Meet a few of the specialists on MediSync' : 'All MediSync doctors'}</h2>
        <p className="section-sub">
          Every profile shows live availability, patient ratings and years of
          experience — pulled straight from hospital records.
        </p>
      </div>

      <div className="doctors__grid">
        {items.map((doc) => (
          <div className="doctor-card" key={doc.name}>
            <div className="doctor-card__avatar">
              {doc.photo ? (
                <img src={doc.photo} alt={doc.name} loading="lazy" />
              ) : (
                <span>{doc.initials}</span>
              )}
            </div>
            <strong>{doc.name}</strong>
            <p>{doc.role}</p>
            <Link to="/appointment" className="doctor-card__link">View slots →</Link>
          </div>
        ))}
      </div>

      {preview && (
        <div style={{ textAlign: 'center', marginTop: '2.4rem' }}>
          <Link to="/doctors" className="btn btn--ghost">View all doctors</Link>
        </div>
      )}
    </section>
  )
}

export default Doctors
