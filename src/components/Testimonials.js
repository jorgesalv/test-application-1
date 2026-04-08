const testimonials = [
  {
    quote:
      "We replaced Smartcor with Folio in a single sprint. The real-time preview alone cut our template QA time in half. And the fact that it sits outside Salesforce means our governor limits aren't a concern anymore.",
    name: 'Sarah Chen',
    title: 'Salesforce Architect',
    company: 'Cloudwave',
    avatar: 'SC',
    color: '#4F46E5',
  },
  {
    quote:
      "Folio's Apex SDK is exactly what we needed. We generate hundreds of contracts daily from Flow automations. References land back on the Opportunity record automatically — our ops team loves it.",
    name: 'Marcus Webb',
    title: 'Lead Salesforce Developer',
    company: 'Meridian Financial',
    avatar: 'MW',
    color: '#0891B2',
  },
  {
    quote:
      "Template versioning is a game-changer for us. We have separate sandbox and production orgs, and being able to promote a template safely — with a full history — gives us the confidence our previous tool never did.",
    name: 'Priya Nair',
    title: 'RevOps Manager',
    company: 'NexaGroup',
    avatar: 'PN',
    color: '#059669',
  },
  {
    quote:
      "Our legal team designs the PDF templates directly in Folio while our devs wire up the Apex triggers. Clean separation of concerns. No more emailing Word docs back and forth.",
    name: 'James Okafor',
    title: 'VP of Sales Operations',
    company: 'Orbit Labs',
    avatar: 'JO',
    color: '#D97706',
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials section-pad" id="testimonials">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Customer stories</span>
          <h2 className="section-title">Teams that switched to Folio<br />don't look back</h2>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div className="testimonial-card" key={i}>
              <div className="testimonial-quote">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="quote-icon">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                </svg>
              </div>
              <p className="testimonial-text">"{t.quote}"</p>
              <div className="testimonial-author">
                <div className="author-avatar" style={{ background: t.color }}>{t.avatar}</div>
                <div>
                  <div className="author-name">{t.name}</div>
                  <div className="author-title">{t.title} · {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="stats-row">
          <div className="stat-item">
            <div className="stat-number">10,000+</div>
            <div className="stat-label">PDFs generated per day</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-number">500+</div>
            <div className="stat-label">Salesforce orgs connected</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-number">99.9%</div>
            <div className="stat-label">Uptime SLA</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-number">&lt; 2s</div>
            <div className="stat-label">Average generation time</div>
          </div>
        </div>
      </div>
    </section>
  );
}
