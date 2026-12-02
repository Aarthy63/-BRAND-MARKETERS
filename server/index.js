import express from 'express'
import path from 'node:path'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { getPortfolio } from './portfolio.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const configuredPort = Number(process.env.PORT)
const port = Number.isInteger(configuredPort) && configuredPort > 0 ? configuredPort : 3000
const production = process.argv.includes('--prod') || process.env.NODE_ENV === 'production'

const app = express()
app.disable('x-powered-by')

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.get('/api/portfolio', async (_req, res) => {
  try {
    res.set('Cache-Control', 'no-store')
    res.json(await getPortfolio())
  } catch (error) {
    console.error('[api] portfolio failed:', error)
    res.status(500).json({ error: 'Portfolio could not be loaded' })
  }
})

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Not found' })
})

if (production) {
  const dist = path.join(root, 'dist')
  const indexHtml = readFileSync(path.join(dist, 'index.html'), 'utf8')
  app.use(express.static(dist))
  app.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') return next()
    res.type('html').send(indexHtml)
  })
} else {
  const { createServer } = await import('vite')
  const vite = await createServer({
    root,
    server: { middlewareMode: true },
    appType: 'spa',
  })
  app.use(vite.middlewares)
}

app.listen(port, '127.0.0.1', () => {
  console.log(`Brand Marketers running at http://127.0.0.1:${port} (${production ? 'production' : 'development'})`)
})
