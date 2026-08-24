function PatientApp() {
  return (
    <section className="patient-app">
      <div className="patient-app__inner">
        <div className="patient-app__copy">
          <p className="eyebrow">MediSync Patient App</p>
          <h2>Every report, prescription and appointment — synced to your phone</h2>
          <p>
            Scan the code or search "MediSync" on your app store to view lab results
            the moment they're ready, message your care team, and manage appointments
            for your whole family from one login.
          </p>
          <div className="patient-app__stores">
            <span className="store-badge"> App Store</span>
            <span className="store-badge">▶ Google Play</span>
          </div>
        </div>

        <div className="patient-app__qr" aria-hidden="true">
          <svg viewBox="0 0 100 100" width="120" height="120">
            <rect width="100" height="100" rx="10" fill="var(--paper-2)" />
            {[...Array(6)].map((_, row) =>
              [...Array(6)].map((_, col) => (
                (row + col) % 3 !== 1 ? (
                  <rect
                    key={`${row}-${col}`}
                    x={12 + col * 13}
                    y={12 + row * 13}
                    width="9"
                    height="9"
                    rx="2"
                    fill="var(--teal-800)"
                  />
                ) : null
              ))
            )}
          </svg>
          <span>Scan to download</span>
        </div>
      </div>
    </section>
  )
}

export default PatientApp
