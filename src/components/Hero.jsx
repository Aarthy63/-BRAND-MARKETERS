import { INSTAGRAM } from '../config.js'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" /> Brand &amp; growth studio · India, working worldwide
          </p>
          <h1 id="hero-title">
            We build brands people <em>remember</em> — and campaigns that prove it.
          </h1>
          <p className="hero-lede">
            Strategy, identity, websites, search, paid media and social — one team from the first idea
            to the last conversion. No handoffs, no gaps, no “that’s not my scope”.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#work">See the best of our work <span aria-hidden="true">↓</span></a>
            <a className="btn btn--ghost" href={INSTAGRAM} target="_blank" rel="noopener">
              Instagram <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p className="hero-note">Ideate <span aria-hidden="true">·</span> Innovate <span aria-hidden="true">·</span> Create</p>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="art-glow" />
          <div className="art-head"><span>Studio index</span><span>2017 — 2026</span></div>
          <div className="art-cards">
            <div className="art-card art-card--a">
              <span className="art-num">01</span><strong>Ideate</strong><span>Strategy sprints</span>
            </div>
            <div className="art-card art-card--b">
              <span className="art-num">02</span><strong>Innovate</strong><span>New channel tests</span>
            </div>
            <div className="art-card art-card--c">
              <span className="art-num">03</span><strong>Create</strong><span>Identity &amp; build</span>
            </div>
          </div>
          <div className="art-foot">
            <div><strong>4.7×</strong><span>avg. return on ad spend</span></div>
            <div><strong>140+</strong><span>brands launched</span></div>
          </div>
        </div>
      </div>
    </section>
  )
}
