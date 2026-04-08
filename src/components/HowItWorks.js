const steps = [
  {
    number: '01',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    ),
    title: 'Connect your Salesforce org',
    description:
      "Log in securely with OAuth. Folio reads your org's schema and exposes every object, field, and relationship as a merge field — no manual setup required.",
    detail: 'Supports Enterprise, Unlimited, Developer, and Sandbox editions.',
  },
  {
    number: '02',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <path d="M3 9h18M9 21V9"/>
      </svg>
    ),
    title: 'Design your PDF template',
    description:
      "Use Folio's drag-and-drop editor to build pixel-perfect templates. Insert live Salesforce merge fields, tables, images, and conditional blocks — all with a real-time preview.",
    detail: 'Headers, footers, page breaks, dynamic tables, and conditional sections included.',
  },
  {
    number: '03',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <polyline points="16 18 22 12 16 6"/>
        <polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
    title: 'Call from Salesforce — get a reference back',
    description:
      "Trigger PDF generation from Flows, Apex, or Process Builder using Folio's REST API. The generated document URL and metadata are automatically written back to your Salesforce record.",
    detail: 'Supported in Apex, Flow, and Lightning Web Components.',
  },
];

export default function HowItWorks() {
  return (
    <section className="how-it-works section-pad" id="how-it-works">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Simple by design</span>
          <h2 className="section-title">From Salesforce data to polished PDF<br />in three steps</h2>
          <p className="section-subtitle">
            Folio fits directly into your existing Salesforce workflows — no middleware, no custom connectors, no headaches.
          </p>
        </div>

        <div className="steps-grid">
          {steps.map((step, i) => (
            <div className="step-card" key={i}>
              <div className="step-number">{step.number}</div>
              <div className="step-icon-wrap">{step.icon}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
              <p className="step-detail">{step.detail}</p>
              {i < steps.length - 1 && <div className="step-connector" aria-hidden="true">→</div>}
            </div>
          ))}
        </div>

        <div className="code-snippet-block">
          <div className="snippet-label">Apex example — generate a PDF from Salesforce</div>
          <pre className="snippet-code"><code>{`// Trigger PDF generation from Apex
FolioClient.GenerateResult result = FolioClient.generatePDF(
    'Quote_Template',   // Template name in Folio
    opportunityId       // The record to merge data from
);

// Reference is automatically stored on the record
System.debug(result.documentUrl);  // https://app.usefolio.io/docs/abc123
System.debug(result.contentVersionId); // Salesforce ContentVersion ID`}</code></pre>
        </div>
      </div>
    </section>
  );
}
