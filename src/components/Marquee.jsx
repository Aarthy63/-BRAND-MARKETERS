const words = [
  'Branding',
  'Web development',
  'SEO',
  'Paid ads',
  'Lead gen',
  'Social media',
  'Ideate',
  'Innovate',
  'Create',
]

function Track() {
  return (
    <div className="marquee-track">
      {words.map((word) => (
        <span key={word}>
          {word}
          <i aria-hidden="true">✳</i>
        </span>
      ))}
    </div>
  )
}

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <Track />
      <Track />
    </div>
  )
}
