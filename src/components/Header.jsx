import { useEffect, useState } from 'react'
import { INSTAGRAM } from '../config.js'

const links = [
  { href: '#services', spy: 'services', label: 'Services' },
  { href: '#work', spy: 'work', label: 'Best of show' },
  { href: '#process', spy: 'process', label: 'Process' },
  { href: '#studio', spy: 'studio', label: 'Studio' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('nav-open', open)
    return () => document.body.classList.remove('nav-open')
  }, [open])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > 960) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`} id="top">
      <div className="shell header-inner">
        <a className="brand" href="#top" aria-label="Brand Marketers — home">
          <span className="brand-mark" aria-hidden="true">
            B
            <span className="brand-dot" />
          </span>
          <span className="brand-type">
            <span className="brand-type-top">BRAND</span>
            <span className="brand-type-bottom">MARKETERS</span>
          </span>
        </a>

        <nav className={`nav${open ? ' is-open' : ''}`} id="nav" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-spy={link.spy}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="ig-link" href={INSTAGRAM} target="_blank" rel="noopener">
            Instagram <span aria-hidden="true">↗</span>
          </a>
          <a className="btn btn--sm" href="#contact">Start a project</a>
          <button
            className="menu-btn"
            type="button"
            aria-expanded={open}
            aria-controls="nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="menu-btn-label">Menu</span>
            <span className="menu-btn-bars" aria-hidden="true"><i /><i /></span>
          </button>
        </div>
      </div>
    </header>
  )
}
