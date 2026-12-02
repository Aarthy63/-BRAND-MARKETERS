export default function Services({ services }) {
  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="shell">
        <div className="section-head">
          <div>
            <p className="eyebrow">What we do</p>
            <h2 id="services-title">Nine services.<br />One joined-up team.</h2>
          </div>
          <p className="section-lede">
            Take a single lane or hand us the whole funnel. Every service is built to connect to the
            next — so the strategy shows up in the site, the site shows up in the ads, and the ads show
            up in your pipeline.
          </p>
        </div>

        <div className="service-index">
          {services.map((service) => (
            <a className="service-card" href={`#${service.id}`} key={service.id}>
              <span className="service-num">{service.num}</span>
              <h3>{service.title}</h3>
              <p>{service.blurb}</p>
              <ul className="chips">
                {service.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              <span className="service-arrow">Explore service <span aria-hidden="true">↗</span></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
