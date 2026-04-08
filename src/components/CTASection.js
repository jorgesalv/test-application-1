export default function CTASection() {
  return (
    <section className="cta-section" id="cta">
      <div className="container cta-inner">
        <div className="cta-content">
          <h2 className="cta-title">Ready to build better PDFs?</h2>
          <p className="cta-subtitle">
            Connect your Salesforce org, build your first template, and generate a real PDF — all in under 5 minutes.
            Free tier available, no credit card required.
          </p>
          <div className="cta-buttons">
            <a href="#home" className="btn btn-white btn-lg">Get started free</a>
            <a href="#home" className="btn btn-outline-white btn-lg">Talk to sales</a>
          </div>
          <p className="cta-note">Already using Smartcor? We offer a free migration service for qualifying teams.</p>
        </div>

        <div className="cta-decoration" aria-hidden="true">
          <div className="deco-circle deco-1"></div>
          <div className="deco-circle deco-2"></div>
          <div className="deco-circle deco-3"></div>
        </div>
      </div>
    </section>
  );
}
