import { useEffect } from 'react'

export function useScrollUi(ready) {
  // Reveal-on-scroll for the content that arrives from the API.
  useEffect(() => {
    if (!ready) return
    if (!('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const targets = Array.from(
      document.querySelectorAll(
        '.service-card, .case, .stat, .process-step, .quote, .studio-card, .section-head, .jump-nav'
      )
    )

    targets.forEach((el) => el.classList.add('reveal'))

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-shown')
            revealObserver.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }
    )

    targets.forEach((el) => revealObserver.observe(el))
    return () => revealObserver.disconnect()
  }, [ready])

  // Scrollspy for the primary nav.
  useEffect(() => {
    if (!ready) return
    if (!('IntersectionObserver' in window)) return

    const links = Array.from(document.querySelectorAll('[data-spy]'))
    const sections = links
      .map((link) => document.getElementById(link.dataset.spy))
      .filter(Boolean)

    if (!sections.length) return

    const spyObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (!visible.length) return
        const activeId = visible[0].target.id

        links.forEach((link) => {
          link.classList.toggle('is-active', link.dataset.spy === activeId)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: [0, 0.2, 0.6] }
    )

    sections.forEach((section) => spyObserver.observe(section))
    return () => spyObserver.disconnect()
  }, [ready])
}
