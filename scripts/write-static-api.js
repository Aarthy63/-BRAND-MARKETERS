import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { seedPortfolio } from '../server/seed.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const apiDir = path.join(root, 'public', 'api')

fs.mkdirSync(apiDir, { recursive: true })
fs.writeFileSync(path.join(apiDir, 'health'), JSON.stringify({ ok: true }))
fs.writeFileSync(path.join(apiDir, 'portfolio'), JSON.stringify(seedPortfolio))

console.log('[build] wrote public/api/health and public/api/portfolio for static hosting')