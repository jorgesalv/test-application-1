export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-inner">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            Salesforce-native PDF generation, reimagined
          </div>
          <h1 className="hero-title">
            Build stunning PDFs.<br />
            <span className="gradient-text">Powered by Salesforce data.</span>
          </h1>
          <p className="hero-subtitle">
            Folio is the standalone PDF platform that connects seamlessly with your Salesforce org.
            Design templates with live merge fields, generate documents on demand, and sync
            references back to Salesforce — all without leaving your workflow.
          </p>
          <div className="hero-cta">
            <a href="#cta" className="btn btn-primary btn-lg">Start building for free</a>
            <a href="#how-it-works" className="btn btn-outline btn-lg">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="10"/>
                <polygon points="10 8 16 12 10 16 10 8"/>
              </svg>
              See how it works
            </a>
          </div>
          <p className="hero-note">No credit card required · Free tier available · 5-minute setup</p>
        </div>

        <div className="hero-visual">
          <div className="editor-mockup">
            <div className="editor-titlebar">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
              <span className="editor-filename">Quote_Template.folio</span>
            </div>
            <div className="editor-body">
              <div className="editor-sidebar">
                <div className="sidebar-section-title">MERGE FIELDS</div>
                <div className="sf-field"><span className="sf-icon">⚡</span> Account.Name</div>
                <div className="sf-field"><span className="sf-icon">⚡</span> Contact.Email</div>
                <div className="sf-field"><span className="sf-icon">⚡</span> Opportunity.Amount</div>
                <div className="sf-field"><span className="sf-icon">⚡</span> Opportunity.CloseDate</div>
                <div className="sf-field"><span className="sf-icon">⚡</span> Quote.LineItems</div>
                <div className="sidebar-section-title" style={{marginTop: '16px'}}>BLOCKS</div>
                <div className="sf-field">📄 Text block</div>
                <div className="sf-field">📊 Table</div>
                <div className="sf-field">🖼 Image</div>
              </div>
              <div className="editor-canvas">
                <div className="pdf-page">
                  <div className="pdf-header">
                    <div className="pdf-logo-placeholder"></div>
                    <div className="pdf-header-text">
                      <div className="pdf-line short bold"></div>
                      <div className="pdf-line shorter muted"></div>
                    </div>
                  </div>
                  <div className="pdf-line long" style={{marginTop: 18}}></div>
                  <div className="pdf-merge-chip">{'{{Account.Name}}'}</div>
                  <div className="pdf-line medium"></div>
                  <div className="pdf-line long"></div>
                  <div className="pdf-table-mock">
                    <div className="pdf-table-header">
                      <div className="pdf-table-cell header-cell">Description</div>
                      <div className="pdf-table-cell header-cell">Qty</div>
                      <div className="pdf-table-cell header-cell">Amount</div>
                    </div>
                    <div className="pdf-table-row">
                      <div className="pdf-table-cell">Enterprise License</div>
                      <div className="pdf-table-cell">1</div>
                      <div className="pdf-table-cell merge-cell">{'{{Opp.Amount}}'}</div>
                    </div>
                  </div>
                  <div className="pdf-line medium" style={{marginTop: 12}}></div>
                  <div className="pdf-line shorter"></div>
                </div>
              </div>
            </div>
            <div className="editor-statusbar">
              <span className="status-connected">
                <span className="status-dot"></span>
                Connected to Salesforce
              </span>
              <span className="status-right">12 merge fields resolved</span>
            </div>
          </div>

          <div className="hero-floating-card card-top">
            <div className="floating-icon green">✓</div>
            <div>
              <div className="floating-title">PDF Generated</div>
              <div className="floating-sub">Sent to Salesforce · just now</div>
            </div>
          </div>
          <div className="hero-floating-card card-bottom">
            <div className="floating-icon blue">⚡</div>
            <div>
              <div className="floating-title">Apex trigger fired</div>
              <div className="floating-sub">folio.generatePDF('QuoteId')</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
