const seoBars = ['24%', '38%', '32%', '56%', '72%', '94%']

export default function CaseVisual({ type, notes = [], words = [], chip, handle, brandWord, specimen }) {
  switch (type) {
    case 'ideate':
      return (
        <div className="viz viz--ideate" aria-hidden="true">
          {notes.map((note, index) => (
            <span className={`note note--${index + 1}`} key={`${note}-${index}`}>{note}</span>
          ))}
        </div>
      )

    case 'innovate':
      return (
        <div className="viz viz--innovate" aria-hidden="true">
          <span className="orb orb--1" />
          <span className="orb orb--2" />
          <span className="orb orb--3" />
          <span className="orb-core">{chip || 'new'}</span>
        </div>
      )

    case 'create':
      return (
        <div className="viz viz--create" aria-hidden="true">
          <span className="poster-disc" />
          <span className="poster-type">
            {words.map((word, index) => (
              <span key={`${word}-${index}`}>
                {word}
                {index < words.length - 1 ? <br /> : null}
              </span>
            ))}
          </span>
        </div>
      )

    case 'web':
      return (
        <div className="viz viz--web" aria-hidden="true">
          <div className="browser">
            <div className="browser-bar"><i /><i /><i /></div>
            <div className="browser-hero">
              <span /><span /><b className="browser-btn" />
            </div>
            <div className="browser-cards"><i /><i /><i /></div>
          </div>
        </div>
      )

    case 'seo':
      return (
        <div className="viz viz--seo" aria-hidden="true">
          <div className="seo-rows">
            <i className="on" />
            <i style={{ '--w': '74%' }} />
            <i style={{ '--w': '58%' }} />
          </div>
          <div className="seo-bars">
            {seoBars.map((height, index) => (
              <i key={index} style={{ '--h': height }} />
            ))}
          </div>
        </div>
      )

    case 'branding':
      return (
        <div className="viz viz--branding" aria-hidden="true">
          <div className="swatches">
            <i className="sw--blue" /><i className="sw--ink" /><i className="sw--lime" /><i className="sw--white" />
          </div>
          <span className="brand-word">{brandWord}</span>
          <span className="specimen">{specimen}</span>
        </div>
      )

    case 'ads':
      return (
        <div className="viz viz--ads" aria-hidden="true">
          <div className="ad-card">
            <span className="ad-label">Sponsored</span>
            <div className="ad-media" />
            <span className="ad-line" /><span className="ad-line short" />
            <span className="ad-cta">Shop now</span>
          </div>
          <span className="ad-metric">{chip}</span>
        </div>
      )

    case 'leads':
      return (
        <div className="viz viz--leads" aria-hidden="true">
          <div className="funnel">
            <i style={{ '--w': '100%' }} />
            <i style={{ '--w': '74%' }} />
            <i style={{ '--w': '46%' }} />
            <i style={{ '--w': '24%' }} />
          </div>
          <span className="lead-chip">{chip}</span>
        </div>
      )

    case 'social':
      return (
        <div className="viz viz--social" aria-hidden="true">
          <div className="ig-grid">
            <i /><i className="alt" /><i /><i className="alt" />
            <i className="play" /><i /><i /><i className="alt" /><i />
          </div>
          <span className="ig-handle">{handle}</span>
        </div>
      )

    default:
      return null
  }
}
