export default function Process({ steps }) {
  return (
    <section className="section process" id="process" aria-labelledby="process-title">
      <div className="shell">
        <div className="section-head">
          <div>
            <p className="eyebrow">How we work</p>
            <h2 id="process-title">Ideate. Innovate.<br />Create. Launch. Scale.</h2>
          </div>
          <p className="section-lede">
            A five-stage engagement that keeps strategy, craft and media in the same room — with a
            clear checkpoint before each stage moves to the next.
          </p>
        </div>

        <ol className="process-grid">
          {steps.map((step, index) => (
            <li className="process-step" key={step.title}>
              <span className="process-num">{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
