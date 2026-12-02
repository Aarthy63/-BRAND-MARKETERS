export default function Quotes({ items }) {
  return (
    <section className="section quotes" aria-labelledby="quotes-title">
      <div className="shell">
        <div className="section-head section-head--compact">
          <div>
            <p className="eyebrow">Kind words</p>
            <h2 id="quotes-title">What clients say<br />after the invoice.</h2>
          </div>
        </div>
        <div className="quote-grid">
          {items.map((item) => (
            <figure className="quote" key={item.name}>
              <blockquote>“{item.quote}”</blockquote>
              <figcaption>
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
