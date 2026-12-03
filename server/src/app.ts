import fs from 'node:fs'
import path from 'node:path'
import cookieParser from 'cookie-parser'
import express, { type ErrorRequestHandler } from 'express'
import helmet from 'helmet'
import { MulterError } from 'multer'
import { config } from './config.js'
import { adminRouter } from './routes/admin.js'
import { publicRouter } from './routes/public.js'

export const app = express()

app.disable('x-powered-by')
app.set('trust proxy', 1)
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        'frame-src': ["'self'", 'https://www.google.com', 'https://maps.google.com'],
        'img-src': ["'self'", 'data:', 'https:'],
      },
    },
  }),
)
app.use(express.json({ limit: '100kb' }))
app.use(cookieParser())

app.use('/api/admin', adminRouter)
app.use('/api', publicRouter)
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Not found' })
})

// In production the API also serves the built React app from client/dist.
if (config.NODE_ENV !== 'test' && fs.existsSync(config.clientDist)) {
  app.use(express.static(config.clientDist, { index: false, maxAge: '7d' }))
  app.get(/.*/, (_req, res) => res.sendFile(path.join(config.clientDist, 'index.html')))
}

const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof MulterError) {
    const msg = err.code === 'LIMIT_FILE_SIZE' ? 'Each file must be under 25 MB' : err.message
    return res.status(400).json({ error: msg })
  }
  if (err instanceof Error && err.message.startsWith('File type not allowed')) {
    return res.status(400).json({ error: err.message })
  }
  console.error(err)
  res.status(500).json({ error: 'Something went wrong' })
}
app.use(errorHandler)
