import fs from 'node:fs/promises'
import path from 'node:path'
import express from 'express'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'

import userRoutes from './controllers/user.controller.js'
import loginRoutes from './controllers/login.controller.js'
import sightingRoutes from './controllers/sighting.controller.js'
import moderationRoutes from './controllers/moderation.controller.js'
import gameRoutes from './controllers/game.controller.js'

import Sighting from './models/sighting.model.js'
import config from './utils/config.js'
import plateLogic from './utils/logic.js'
import middlewares from './utils/middlewares.js'
import { renderIndex } from './utils/og.js'
import { uploadDir } from './utils/upload.js'

const app = express()

const distDir = path.join(import.meta.dirname, '..', 'dist')
const indexPath = path.join(distDir, 'index.html')

// index.html is small and only changes on deploy; re-read it only when its mtime changes
let indexCache = null
const readIndex = async () => {
  const { mtimeMs } = await fs.stat(indexPath)
  if (!indexCache || indexCache.mtimeMs !== mtimeMs) {
    indexCache = { mtimeMs, html: await fs.readFile(indexPath, 'utf8') }
  }
  return indexCache.html
}

// ?p= only personalizes the preview when it names the current top (older approved plates stay
// with status 'approved' in the database, but they are no longer "the top")
const previewSighting = async (rawPlate) => {
  if (typeof rawPlate !== 'string' || !rawPlate) return null

  const normalized = plateLogic.normalizePlate(rawPlate)
  if (!plateLogic.isValidPlate(normalized)) return null

  const top = await Sighting.findOne({ status: 'approved' })
    .sort({ sortKey: -1 })
    .populate('user', 'username')
  if (!top || top.licensePlate !== normalized) return null

  return {
    plate: top.licensePlate,
    username: top.user?.username ?? '',
    createdAt: top.createdAt
  }
}

// behind Nginx: trust one proxy hop so req.ip (rate limit) is the real client IP
app.set('trust proxy', 1)

// the CSP allows the Google Fonts loaded by index.html; everything else is same-origin
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      'style-src': ["'self'", 'https://fonts.googleapis.com'],
      'font-src': ["'self'", 'https://fonts.gstatic.com'],
      'img-src': ["'self'", 'data:']
    }
  }
}))

// health check for monitoring: before the rate limit so probes don't use up the quota
app.get('/health', (req, res) => res.json({ status: 'ok' }))

// old FAQ route: the questions now live on the info page
app.get('/preguntas', (req, res) => res.redirect(301, '/info#preguntas'))

// front build: before the rate limit, so loading the page doesn't use up the quota
// hashed assets never change; index.html must be revalidated so a new deploy is picked up
app.use(express.static(distDir, {
  index: false,
  setHeaders: (res, filePath) => {
    if (filePath.includes(`${path.sep}assets${path.sep}`)) {
      res.set('Cache-Control', 'public, max-age=31536000, immutable')
    } else {
      res.set('Cache-Control', 'no-cache')
    }
  }
}))

// uploaded photos: served as static files from /uploads (no directory listing, no dotfiles)
// every photo has a unique uuid name, so it can be cached for good
// nosniff: the browser must not reinterpret a file as something other than its served type
// before the rate limit: a moderator loads one photo per pending sighting
app.use('/uploads', express.static(uploadDir, {
  index: false,
  dotfiles: 'ignore',
  maxAge: '30d',
  immutable: true,
  setHeaders: (res) => res.set('X-Content-Type-Options', 'nosniff')
}))

// basic global rate limit per IP: 100 requests every 15 minutes
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Too many requests, try again later.' },
  // off in tests (they fire more requests than one window allows) and in local
  // development (`npm run dev`). An unset NODE_ENV keeps it on, like production
  skip: () => ['test', 'development'].includes(process.env.NODE_ENV)
}))

// stricter limit for the routes that send mails or try tokens: 5 requests every 15 minutes
app.use([
  '/api/users/forgot-password',
  '/api/users/resend-verification',
  '/api/users/reset-password'
], rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Too many requests, try again later.' },
  skip: () => process.env.NODE_ENV === 'test'
}))

app.use(express.json())

app.use(middlewares.requestLogger)

// the current top changes with every sighting: never serve it from cache
app.use('/api', (req, res, next) => {
  res.set('Cache-Control', 'no-cache')
  next()
})

app.use('/api/users', userRoutes)
app.use('/api/login', loginRoutes)
app.use('/api/sightings', sightingRoutes)
app.use('/api/moderation', moderationRoutes)
app.use('/api', gameRoutes)

// SPA fallback: any other GET returns index.html (never for /api or /uploads)
app.get(/^\/(?!api(\/|$)|uploads(\/|$)).*/, async (req, res, next) => {
  res.set('Cache-Control', 'no-cache')
  try {
    const html = await readIndex()
    const sighting = await previewSighting(req.query.p)
    res.set('Content-Type', 'text/html; charset=utf-8')
    res.send(renderIndex(html, { appUrl: config.APP_URL, sighting }))
  } catch (error) {
    next(error)
  }
})

// central error middleware: must come after the routes
app.use(middlewares.errorHandler)

export default app
