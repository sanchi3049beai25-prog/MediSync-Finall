const stats = [
  { value: '2.4M+', label: 'Records synced yearly' },
  { value: '98.6%', label: 'On-time appointment rate' },
  { value: '4.8 / 5', label: 'Average patient rating' },
  { value: '< 3 min', label: 'Average ER response' },
]

function Stats() {
  return (
    <section className="stats">
      <div className="stats__inner">
        {stats.map((s) => (
          <div className="stats__item" key={s.label}>
            <span className="stats__value">{s.value}</span>
            <span className="stats__label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Stats
