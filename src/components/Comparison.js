const rows = [
  { feature: 'Runs outside Salesforce', folio: true, smartcor: false, note: 'No Salesforce limits or governor limits apply' },
  { feature: 'Salesforce merge fields', folio: true, smartcor: true, note: '' },
  { feature: 'Real-time PDF preview', folio: true, smartcor: false, note: '' },
  { feature: 'Multi-org management', folio: true, smartcor: false, note: '' },
  { feature: 'Apex & Flow integration', folio: true, smartcor: true, note: '' },
  { feature: 'Reference stored in Salesforce', folio: true, smartcor: true, note: '' },
  { feature: 'REST API access', folio: true, smartcor: false, note: 'Folio exposes a full REST API for external systems' },
  { feature: 'Template version control', folio: true, smartcor: false, note: '' },
  { feature: 'Dynamic tables with looping', folio: true, smartcor: true, note: '' },
  { feature: 'Conditional sections', folio: true, smartcor: true, note: '' },
  { feature: 'Independent release cadence', folio: true, smartcor: false, note: 'Not blocked by Salesforce release windows' },
  { feature: 'Works with any Salesforce edition', folio: true, smartcor: false, note: '' },
  { feature: 'Sandbox → Production promotion', folio: true, smartcor: false, note: '' },
  { feature: 'Pricing scales with usage', folio: true, smartcor: false, note: '' },
];

function Check({ val }) {
  if (val === true)
    return (
      <span className="check yes" aria-label="Yes">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
      </span>
    );
  return (
    <span className="check no" aria-label="No">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
        <line x1="18" y1="6" x2="6" y2="18"/>
        <line x1="6" y1="6" x2="18" y2="18"/>
      </svg>
    </span>
  );
}

export default function Comparison() {
  return (
    <section className="comparison section-pad" id="compare">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Why Folio</span>
          <h2 className="section-title">The PDF platform built for<br />the way modern teams work</h2>
          <p className="section-subtitle">
            Smartcor lives inside Salesforce — which means it inherits every constraint that comes with it.
            Folio is independent, faster to iterate, and gives your team superpowers that a managed package never can.
          </p>
        </div>

        <div className="compare-table-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th className="col-feature">Feature</th>
                <th className="col-folio">
                  <div className="col-header folio-header">
                    <svg width="20" height="20" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                      <rect width="32" height="32" rx="8" fill="#4F46E5"/>
                      <path d="M8 8h10a6 6 0 010 12H8V8z" fill="white"/>
                      <rect x="8" y="22" width="16" height="2.5" rx="1.25" fill="white" opacity="0.6"/>
                    </svg>
                    Folio
                  </div>
                </th>
                <th className="col-competitor">
                  <div className="col-header">Smartcor</div>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? 'row-even' : ''}>
                  <td className="col-feature">
                    {row.feature}
                    {row.note && <span className="row-note"> — {row.note}</span>}
                  </td>
                  <td className="col-folio cell-center"><Check val={row.folio} /></td>
                  <td className="col-competitor cell-center"><Check val={row.smartcor} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="compare-callout">
          <div className="callout-icon">🚀</div>
          <div>
            <strong>Folio ships weekly.</strong> Because we're a standalone platform, we're never waiting on a Salesforce release window. Your feature requests ship fast.
          </div>
        </div>
      </div>
    </section>
  );
}
