import { EMAIL, INSTAGRAM } from '../config.js'

export default function Footer({ services }) {
  const firstColumn = services.slice(0, 5)
  const secondColumn = services.slice(5)

  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <a className="brand" href="#top" aria-label="Brand Marketers — back to top">
            <span className="brand-mark" aria-hidden="true">
              B
              <span className="brand-dot" />
            </span>
            <span className="brand-type">
              <span className="brand-type-top">BRAND</span>
              <span className="brand-type-bottom">MARKETERS</span>
            </span>
          </a>
          <p>Brand &amp; growth studio.<br />Ideate. Innovate. Create.</p>
        </div>

        <nav className="footer-col" aria-label="Services">
          <h3>Services</h3>
          {firstColumn.map((service) => (
            <a href={`#${service.id}`} key={service.id}>{service.title}</a>
          ))}
        </nav>

        <nav className="footer-col" aria-label="More services">
          <h3 className="sr-only">More services</h3>
          {secondColumn.map((service) => (
            <a href={`#${service.id}`} key={service.id}>{service.title}</a>
          ))}
          <a href="#work">Best of show</a>
        </nav>

        <div className="footer-col">
          <h3>Elsewhere</h3>
          <a href={INSTAGRAM} target="_blank" rel="noopener">Instagram ↗</a>
          <a href={`mailto:${EMAIL}`}>Email us</a>
          <a href="#contact">Start a project</a>
        </div>
      </div>

      <div className="shell footer-bottom">
        <span>© 2026 Brand Marketers. All work shown is sample portfolio content.</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}
