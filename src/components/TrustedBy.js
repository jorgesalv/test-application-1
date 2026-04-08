const companies = [
  'Acme Corp',
  'Cloudwave',
  'Meridian',
  'NexaGroup',
  'Orbit Labs',
  'Stratify',
];

export default function TrustedBy() {
  return (
    <section className="trusted-by">
      <div className="container">
        <p className="trusted-label">Trusted by teams at</p>
        <div className="trusted-logos">
          {companies.map((name) => (
            <div className="trusted-logo-item" key={name}>
              <span>{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
