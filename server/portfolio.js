import mongoose from 'mongoose'
import { seedPortfolio } from './seed.js'

const caseSchema = new mongoose.Schema(
  {
    client: String,
    brief: String,
    metric: String,
    metricLabel: String,
    year: String,
    visual: String,
    chip: String,
    handle: String,
    brandWord: String,
    specimen: String,
    notes: [String],
    words: [String],
  },
  { _id: false }
)

const serviceSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    num: String,
    title: String,
    short: String,
    blurb: String,
    description: String,
    visual: String,
    tags: [String],
    deliverables: [String],
    cases: [caseSchema],
  },
  { versionKey: false }
)

const Service = mongoose.models.Service || mongoose.model('Service', serviceSchema)

let connectionPromise = null

/**
 * Connects only when MONGODB_URI is set. Without it the API serves the seed
 * content, so the site runs locally before a database is configured.
 */
function connect() {
  if (!process.env.MONGODB_URI) return Promise.resolve(false)
  if (connectionPromise) return connectionPromise

  connectionPromise = mongoose
    .connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 })
    .then(async () => {
      const existing = await Service.estimatedDocumentCount()
      if (existing === 0) {
        await Service.insertMany(seedPortfolio.services)
        console.log('[mongo] seeded services collection')
      }
      console.log('[mongo] connected')
      return true
    })
    .catch((error) => {
      console.warn('[mongo] unavailable, serving seed content:', error.message)
      return false
    })

  return connectionPromise
}

export async function getPortfolio() {
  const databaseReady = await connect()
  let services = seedPortfolio.services

  if (databaseReady) {
    const stored = await Service.find({}).sort({ num: 1 }).select('-_id').lean()
    if (stored.length) services = stored
  }

  return {
    ...seedPortfolio,
    services,
    storage: databaseReady ? 'mongodb' : 'seed',
  }
}
