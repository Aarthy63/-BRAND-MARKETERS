export default function Stats({ items }) {
  return (
    <section className="stats-band" aria-label="Studio at a glance">
      <div className="shell stats-grid">
        {items.map((stat) => (
          <div className="stat" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
