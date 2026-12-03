import { INSTAGRAM } from '../config.js'

export default function Studio({ studio }) {
  return (
    <section className="section studio" id="studio" aria-labelledby="studio-title">
      <div className="shell studio-grid">
        <div className="studio-copy">
          <p className="eyebrow">The studio</p>
          <h2 id="studio-title">A small studio with a full-stack bench.</h2>
          <p>
            Brand Marketers is a brand and growth studio. We keep the team deliberately small —
            strategists, designers, developers and media buyers in one room — so the idea survives
            contact with the build, the budget and the launch date.
          </p>
          <p>Nine services, one point of contact, and a standing invitation to see exactly how the work is performing.</p>

          <ul className="studio-facts">
            {studio.facts.map((fact) => (
              <li key={fact.label}>
                <span>{fact.label}</span>
                <strong>{fact.value}</strong>
              </li>
            ))}
          </ul>

          <a className="btn" href={INSTAGRAM} target="_blank" rel="noopener">
            Follow @thebrandmarketers <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="studio-card">
          <img src="/logo.png" alt="Brand Marketers logo" width="492" height="442" loading="lazy" className="studio-logo" />
          <div className="studio-card-foot">
            <span>Ideate · Innovate · Create</span>
            <span aria-hidden="true">✳</span>
          </div>
        </div>
      </div>
    </section>
  )
}
