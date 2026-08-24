const testimonials = [
  {
    quote: 'I booked my father\'s cardiac review at 9pm and had a confirmed morning slot before I went to bed. The report was on the app before we even left the hospital.',
    name: 'Rhea Kapoor',
    context: 'Patient attendant, Delhi NCR',
  },
  {
    quote: 'As a diabetic patient tracking three specialists, having one shared record means I stop repeating my history at every visit.',
    name: 'Manoj Verma',
    context: 'Patient, Bengaluru',
  },
  {
    quote: 'The ER team already had my mother\'s vitals from the ambulance before we reached the entrance. That sync genuinely saved time.',
    name: 'Farah Sheikh',
    context: 'Patient attendant, Mumbai',
  },
]

function Testimonials() {
  return (
    <section className="testimonials">
      <div className="section-head">
        <p className="eyebrow">Patient Stories</p>
        <h2>What families notice first</h2>
      </div>

      <div className="testimonials__grid">
        {testimonials.map((t) => (
          <figure className="testimonial-card" key={t.name}>
            <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption>
              <strong>{t.name}</strong>
              <span>{t.context}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export default Testimonials
