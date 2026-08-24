import { Link } from 'react-router-dom'

const departments = [
  { name: 'Cardiac Sciences', desc: 'Interventional cardiology & bypass surgery', icon: '❤' },
  { name: 'Neurosciences', desc: 'Neurology, neurosurgery & stroke care', icon: '⚡' },
  { name: 'Orthopaedics', desc: 'Joint replacement & sports medicine', icon: '🦴' },
  { name: 'Oncology', desc: 'Medical, surgical & radiation oncology', icon: '✚' },
  { name: 'Mother & Child', desc: 'Obstetrics, gynaecology & neonatology', icon: '◐' },
  { name: 'Nephrology', desc: 'Dialysis & kidney transplant care', icon: '◆' },
  { name: 'Gastroenterology', desc: 'Liver, GI surgery & endoscopy', icon: '≈' },
  { name: 'Critical Care', desc: '24/7 ICU with live vitals monitoring', icon: '▲' },
]

function Departments({ preview = false }) {
  const items = preview ? departments.slice(0, 4) : departments

  return (
    <section className="departments">
      <div className="section-head">
        <p className="eyebrow">Specialities</p>
        <h2>Every department, synced to the same system</h2>
        <p className="section-sub">
          Search a speciality to see connected doctors, live wait times and the next
          available slot at your nearest MediSync hospital.
        </p>
      </div>

      <div className="departments__grid">
        {items.map((d) => (
          <Link className="dept-card" to="/doctors" key={d.name}>
            <span className="dept-card__icon" aria-hidden="true">{d.icon}</span>
            <strong>{d.name}</strong>
            <p>{d.desc}</p>
          </Link>
        ))}
      </div>

      {preview && (
        <div style={{ textAlign: 'center', marginTop: '2.4rem' }}>
          <Link to="/departments" className="btn btn--ghost">View all departments</Link>
        </div>
      )}
    </section>
  )
}

export default Departments
