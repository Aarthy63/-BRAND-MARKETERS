import { EMAIL, INSTAGRAM } from '../config.js'

export default function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="shell contact-inner">
        <p className="eyebrow eyebrow--light">Next step</p>
        <h2 id="contact-title">Let’s make your brand impossible to <em>ignore</em>.</h2>
        <p className="contact-lede">
          Send a two-line brief or just say hello. Tell us the service you need and the deadline you
          are working to — we reply within one working day.
        </p>
        <div className="contact-actions">
          <a className="btn btn--light" href={INSTAGRAM} target="_blank" rel="noopener">
            DM us on Instagram <span aria-hidden="true">↗</span>
          </a>
          <a className="btn btn--outline-light" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
        <p className="contact-note">Branding · Web · SEO · Paid ads · Lead gen · Social</p>
      </div>
    </section>
  )
}
