import { useState, useRef, useEffect } from 'react'

const departments = [
  'Cardiac Sciences',
  'Neurosciences',
  'Orthopaedics',
  'Oncology',
  'Mother & Child',
  'Nephrology',
  'Gastroenterology',
  'Critical Care',
]

const initialForm = { name: '', phone: '', department: departments[0], date: '' }

// JSX + STATE: this whole form is controlled by React state — every input's
// `value` comes from `form`, and every keystroke calls `handleChange`, which
// updates `form` via setForm. That's what makes it a "controlled component".
function AppointmentForm() {
  // State: keeps the form's input values and the submitted/not-submitted flag
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  // Ref: a direct handle to the actual <input> DOM node, so we can call the
  // browser's native .focus() on it — a small, explicit DOM manipulation
  // example that sits alongside React's normal state-driven rendering.
  const nameInputRef = useRef(null)

  // useEffect: runs once after the form first mounts, and focuses the name
  // field so the patient can start typing immediately.
  useEffect(() => {
    nameInputRef.current?.focus()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleBookAnother = () => {
    setForm(initialForm)
    setSubmitted(false)
    // Move focus back to the name field for the next booking (DOM manipulation again)
    nameInputRef.current?.focus()
  }

  return (
    <section className="book">
      <div className="book__inner">
        <div className="book__copy">
          <p className="eyebrow">Book an Appointment</p>
          <h2>Get a confirmed slot, synced to your doctor's calendar</h2>
          <p>
            Fill in a few details and our care team will confirm your appointment
            by phone within 30 minutes — no queues, no repeated forms.
          </p>
          <ul className="book__mini-list">
            <li>Instant confirmation via SMS</li>
            <li>Free rescheduling up to 2 hours before</li>
            <li>Reports available on the patient app right after your visit</li>
          </ul>
        </div>

        <form className="book__form" onSubmit={handleSubmit}>
          {submitted ? (
            <div className="book__success">
              <strong>Request received ✓</strong>
              <p>
                Thanks, {form.name || 'there'}! Our team will call {form.phone || 'you'} shortly
                to confirm your {form.department} appointment
                {form.date ? ` for ${form.date}` : ''}.
              </p>
              <button type="button" className="btn btn--ghost btn--sm" onClick={handleBookAnother}>
                Book another
              </button>
            </div>
          ) : (
            <>
              <label>
                Full name
                <input
                  ref={nameInputRef}
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </label>
              <label>
                Phone number
                <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" required />
              </label>
              <label>
                Department
                <select name="department" value={form.department} onChange={handleChange}>
                  {departments.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </label>
              <label>
                Preferred date
                <input type="date" name="date" value={form.date} onChange={handleChange} />
              </label>
              <button type="submit" className="btn btn--primary">Request Appointment</button>
            </>
          )}
        </form>
      </div>
    </section>
  )
}

export default AppointmentForm
