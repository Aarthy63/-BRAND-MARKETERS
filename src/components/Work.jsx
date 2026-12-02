import { INSTAGRAM } from '../config.js'
import CaseVisual from './CaseVisual.jsx'

function CaseCard({ item, service }) {
  return (
    <article className="case">
      <CaseVisual
        type={item.visual || service.visual}
        notes={item.notes}
        words={item.words}
        chip={item.chip}
        handle={item.handle}
        brandWord={item.brandWord}
        specimen={item.specimen}
      />
      <div className="case-body">
        <div className="case-top">
          <span className="case-tag">{service.short}</span>
          <span className="case-year">{item.year}</span>
        </div>
        <h4>{item.client}</h4>
        <p>{item.brief}</p>
        <div className="case-foot">
          <span className="case-metric">
            {item.metric} <em>{item.metricLabel}</em>
          </span>
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener"
            aria-label={`See ${item.client} on Instagram`}
          >
            View <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  )
}

export default function Work({ services }) {
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="shell">
        <div className="section-head">
          <div>
            <p className="eyebrow">Best of show</p>
            <h2 id="work-title">The work,<br />service by service.</h2>
          </div>
          <p className="section-lede">
            Every project below ships with the thinking, the craft and the number it moved. Pick a
            service to jump straight to it, or scroll the whole reel.
          </p>
        </div>

        <nav className="jump-nav" aria-label="Jump to a service">
          {services.map((service) => (
            <a href={`#${service.id}`} key={service.id}>{service.short}</a>
          ))}
        </nav>

        {services.map((service) => (
          <article
            className="service-block"
            id={service.id}
            key={service.id}
            aria-labelledby={`${service.id}-title`}
          >
            <div className="service-intro">
              <p className="eyebrow">{service.num} — Service</p>
              <h3 id={`${service.id}-title`}>{service.title}</h3>
              <p className="service-lede">{service.description}</p>
              <ul className="deliverables">
                {service.deliverables.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <a className="text-link" href={INSTAGRAM} target="_blank" rel="noopener">
                More on Instagram <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="case-grid">
              {service.cases.map((item, index) => (
                <CaseCard item={item} service={service} key={`${service.id}-${index}`} />
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
