import path from 'node:path'
import bcrypt from 'bcryptjs'
import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { z } from 'zod'
import { config } from '../config.js'
import { db } from '../db.js'
import { AUTH_COOKIE, requireAdmin, signAdminToken } from '../middleware/auth.js'

export const adminRouter = Router()

export const QUOTE_STATUSES = ['new', 'quoted', 'in_progress', 'completed', 'cancelled'] as const

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: config.NODE_ENV === 'test' ? 1000 : 10,
  message: { error: 'Too many login attempts. Try again later.' },
})

const loginSchema = z.object({ email: z.email(), password: z.string().min(1) })

adminRouter.post('/login', loginLimiter, async (req, res) => {
  const parsed = loginSchema.safeParse(req.body)
  const valid =
    parsed.success &&
    parsed.data.email.toLowerCase() === config.ADMIN_EMAIL.toLowerCase() &&
    (await bcrypt.compare(parsed.data.password, config.ADMIN_PASSWORD_HASH))
  if (!valid) return res.status(401).json({ error: 'Wrong email or password' })

  res.cookie(AUTH_COOKIE, signAdminToken(config.ADMIN_EMAIL), {
    httpOnly: true,
    sameSite: 'strict',
    secure: config.isProd,
    maxAge: 12 * 60 * 60 * 1000,
  })
  res.json({ email: config.ADMIN_EMAIL })
})

adminRouter.post('/logout', (_req, res) => {
  res.clearCookie(AUTH_COOKIE)
  res.json({ ok: true })
})

adminRouter.use(requireAdmin)

adminRouter.get('/me', (_req, res) => {
  res.json({ email: res.locals.adminEmail })
})

adminRouter.get('/stats', (_req, res) => {
  const count = (sql: string) => (db.prepare(sql).get() as { n: number }).n
  res.json({
    newQuotes: count("SELECT COUNT(*) AS n FROM quote_requests WHERE status = 'new'"),
    openQuotes: count(
      "SELECT COUNT(*) AS n FROM quote_requests WHERE status IN ('new', 'quoted', 'in_progress')",
    ),
    totalQuotes: count('SELECT COUNT(*) AS n FROM quote_requests'),
    unreadMessages: count('SELECT COUNT(*) AS n FROM contact_messages WHERE is_read = 0'),
  })
})

adminRouter.get('/quotes', (req, res) => {
  const status = typeof req.query.status === 'string' ? req.query.status : undefined
  const quotes = (
    status
      ? db.prepare('SELECT * FROM quote_requests WHERE status = ? ORDER BY id DESC').all(status)
      : db.prepare('SELECT * FROM quote_requests ORDER BY id DESC').all()
  ) as { id: number }[]
  const files = db.prepare('SELECT id, quote_id, original_name, size FROM quote_files').all() as {
    quote_id: number
  }[]
  res.json(quotes.map((q) => ({ ...q, files: files.filter((f) => f.quote_id === q.id) })))
})

const quoteUpdate = z.object({
  status: z.enum(QUOTE_STATUSES).optional(),
  admin_notes: z.string().max(4000).optional(),
})

adminRouter.patch('/quotes/:id', (req, res) => {
  const parsed = quoteUpdate.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'Invalid update' })
  const id = Number(req.params.id)
  const { status, admin_notes } = parsed.data
  const result = db
    .prepare(
      `UPDATE quote_requests SET status = COALESCE(?, status), admin_notes = COALESCE(?, admin_notes),
       updated_at = datetime('now') WHERE id = ?`,
    )
    .run(status ?? null, admin_notes ?? null, id)
  if (result.changes === 0) return res.status(404).json({ error: 'Quote not found' })
  res.json(db.prepare('SELECT * FROM quote_requests WHERE id = ?').get(id))
})

adminRouter.get('/files/:id', (req, res) => {
  const file = db
    .prepare('SELECT original_name, stored_name FROM quote_files WHERE id = ?')
    .get(Number(req.params.id)) as { original_name: string; stored_name: string } | undefined
  if (!file) return res.status(404).json({ error: 'File not found' })
  res.download(path.join(config.uploadDir, path.basename(file.stored_name)), file.original_name)
})

adminRouter.get('/messages', (_req, res) => {
  res.json(db.prepare('SELECT * FROM contact_messages ORDER BY id DESC').all())
})

adminRouter.patch('/messages/:id', (req, res) => {
  const parsed = z.object({ is_read: z.boolean() }).safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'Invalid update' })
  db.prepare('UPDATE contact_messages SET is_read = ? WHERE id = ?').run(
    parsed.data.is_read ? 1 : 0,
    Number(req.params.id),
  )
  res.json({ ok: true })
})
