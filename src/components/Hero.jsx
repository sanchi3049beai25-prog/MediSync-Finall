import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="hero">
      <div className="hero__pulse" aria-hidden="true">
        <svg viewBox="0 0 1200 80" preserveAspectRatio="none">
          <path
            className="hero__pulse-line"
            d="M0 40 H320 L360 10 L400 70 L440 20 L470 40 H1200"
            fill="none"
          />
        </svg>
      </div>

      <div className="hero__inner">
        <div className="hero__copy">
          <p className="eyebrow">Smart Hospital Management System</p>
          <h1>
            Care that stays in sync, <span>the moment you need it.</span>
          </h1>
          <p className="hero__lede">
            MediSync links your doctors, records and appointments on one live platform —
            so every department, from the front desk to the ICU, reads from the same
            heartbeat.
          </p>

          <div className="hero__cta">
            <Link to="/appointment" className="btn btn--primary">Book an Appointment</Link>
            <Link to="/doctors" className="btn btn--ghost">Find a Doctor</Link>
          </div>

          <div className="hero__trust">
            <div>
              <strong>42+</strong>
              <span>Connected hospitals</span>
            </div>
            <div>
              <strong>3,100+</strong>
              <span>Specialist doctors</span>
            </div>
            <div>
              <strong>24 / 7</strong>
              <span>Live patient records</span>
            </div>
          </div>
        </div>

        <div className="hero__media">
          <div className="hero__media-frame">
            <img
              src="https://images.unsplash.com/photo-1551601651-09492b5468b6?auto=format&fit=crop&w=1200&q=80"
              alt="Surgical team operating in a MediSync-connected hospital theatre"
              loading="eager"
            />
          </div>
          <div className="hero__card">
            <span className="hero__card-dot" aria-hidden="true"></span>
            <div>
              <strong>Live sync active</strong>
              <p>Vitals &amp; records updating in real time</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
