import { useCallback, useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Stats from './components/Stats.jsx'
import Services from './components/Services.jsx'
import Work from './components/Work.jsx'
import Process from './components/Process.jsx'
import Quotes from './components/Quotes.jsx'
import Studio from './components/Studio.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { useScrollUi } from './hooks/useScrollUi.js'
import { apiUrl } from './config.js'
import { portfolioFallback } from './portfolioFallback.js'

async function loadPortfolio(signal) {
  try {
    const response = await fetch(apiUrl('/api/portfolio'), { signal })
    if (response.ok) return response.json()
    console.warn(`[portfolio] API ${response.status}, using bundled content.`)
    return portfolioFallback
  } catch (err) {
    if (err.name === 'AbortError') throw err
    console.warn('[portfolio] API unavailable, using bundled content.', err)
    return portfolioFallback
  }
}

export default function App() {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(null)

    loadPortfolio(controller.signal)
      .then((json) => {
        setData(json)
        setLoading(false)
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        setError(err.message)
        setLoading(false)
      })

    return () => controller.abort()
  }, [attempt])

  const retry = useCallback(() => setAttempt((value) => value + 1), [])
  useScrollUi(Boolean(data))

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />

      <main id="main">
        <Hero />
        <Marquee />

        {loading && (
          <div className="shell portfolio-status" role="status" aria-live="polite">
            <span className="spinner" aria-hidden="true" />
            <p>Loading the portfolio…</p>
          </div>
        )}

        {error && !loading && (
          <div className="shell portfolio-status" role="alert">
            <strong>We couldn’t load the work.</strong>
            <p>{error}</p>
            <button className="btn" type="button" onClick={retry}>Try again</button>
          </div>
        )}

        {data && (
          <>
            <Stats items={data.stats} />
            <Services services={data.services} />
            <Work services={data.services} />
            <Process steps={data.process} />
            <Quotes items={data.quotes} />
            <Studio studio={data.studio} />
            <Contact />
          </>
        )}
      </main>

      <Footer services={data?.services ?? []} />
    </>
  )
}
