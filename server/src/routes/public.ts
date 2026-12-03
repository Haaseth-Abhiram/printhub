import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import multer from 'multer'
import { z } from 'zod'
import { config } from '../config.js'
import { db } from '../db.js'
import { notifyStaff } from '../lib/mailer.js'

export const publicRouter = Router()

fs.mkdirSync(config.uploadDir, { recursive: true })

interface ServiceRow {
  id: number
  slug: string
  name: string
  icon: string
  summary: string
  description: string
  features: string
}
const toService = (row: ServiceRow) => ({ ...row, features: JSON.parse(row.features) as string[] })
const SERVICE_COLUMNS = 'id, slug, name, icon, summary, description, features'

const ALLOWED_EXT = new Set([
  '.pdf',
  '.ai',
  '.eps',
  '.psd',
  '.svg',
  '.png',
  '.jpg',
  '.jpeg',
  '.tif',
  '.tiff',
  '.cdr',
  '.zip',
  '.docx',
])

const upload = multer({
  storage: multer.diskStorage({
    destination: config.uploadDir,
    filename: (_req, file, cb) =>
      cb(null, `${crypto.randomUUID()}${path.extname(file.originalname).toLowerCase()}`),
  }),
  limits: { fileSize: 25 * 1024 * 1024, files: 5 },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_EXT.has(path.extname(file.originalname).toLowerCase())) cb(null, true)
    else cb(new Error(`File type not allowed: ${file.originalname}`))
  },
})

const submitLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: config.NODE_ENV === 'test' ? 1000 : 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Too many submissions. Please try again later or call us.' },
})

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => v || null)
const optionalEmail = z
  .union([z.literal(''), z.email()])
  .optional()
  .transform((v) => v || null)

publicRouter.get('/health', (_req, res) => {
  res.json({ ok: true })
})

publicRouter.get('/services', (_req, res) => {
  const rows = db
    .prepare(`SELECT ${SERVICE_COLUMNS} FROM services WHERE active = 1 ORDER BY sort_order`)
    .all() as unknown as ServiceRow[]
  res.json(rows.map(toService))
})

publicRouter.get('/services/:slug', (req, res) => {
  const row = db
    .prepare(`SELECT ${SERVICE_COLUMNS} FROM services WHERE slug = ? AND active = 1`)
    .get(req.params.slug) as unknown as ServiceRow | undefined
  if (!row) return res.status(404).json({ error: 'Service not found' })
  res.json(toService(row))
})

const quoteSchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(7).max(30),
  email: optionalEmail,
  company: optionalText(120),
  service: optionalText(60),
  quantity: optionalText(60),
  size: optionalText(60),
  deadline: optionalText(30),
  details: z.string().trim().min(5).max(4000),
})

publicRouter.post('/quotes', submitLimiter, upload.array('files', 5), (req, res) => {
  const files = (req.files as Express.Multer.File[] | undefined) ?? []
  const parsed = quoteSchema.safeParse(req.body)
  if (!parsed.success) {
    files.forEach((f) => fs.rmSync(f.path, { force: true }))
    return res
      .status(400)
      .json({ error: 'Please check the form', fields: z.flattenError(parsed.error).fieldErrors })
  }
  const q = parsed.data
  const date = new Date().toISOString().slice(2, 10).replace(/-/g, '')
  const reference = `PH-${date}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`

  const result = db
    .prepare(
      `INSERT INTO quote_requests (reference, name, phone, email, company, service_slug, quantity, size, deadline, details)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      reference,
      q.name,
      q.phone,
      q.email,
      q.company,
      q.service,
      q.quantity,
      q.size,
      q.deadline,
      q.details,
    )

  const insertFile = db.prepare(
    'INSERT INTO quote_files (quote_id, original_name, stored_name, mime_type, size) VALUES (?, ?, ?, ?, ?)',
  )
  for (const f of files) {
    insertFile.run(result.lastInsertRowid, f.originalname, f.filename, f.mimetype, f.size)
  }

  void notifyStaff(
    `New quote request ${reference} from ${q.name}`,
    [
      `Service: ${q.service ?? '-'}`,
      `Quantity: ${q.quantity ?? '-'}`,
      `Size: ${q.size ?? '-'}`,
      `Needed by: ${q.deadline ?? '-'}`,
      `Phone: ${q.phone}`,
      `Email: ${q.email ?? '-'}`,
      `Files attached: ${files.length}`,
      '',
      q.details,
    ].join('\n'),
  )
  res.status(201).json({ reference })
})

const contactSchema = z
  .object({
    name: z.string().trim().min(2).max(100),
    phone: optionalText(30),
    email: optionalEmail,
    message: z.string().trim().min(5).max(3000),
  })
  .refine((v) => v.phone || v.email, { message: 'Give a phone number or email', path: ['phone'] })

publicRouter.post('/contact', submitLimiter, (req, res) => {
  const parsed = contactSchema.safeParse(req.body)
  if (!parsed.success) {
    return res
      .status(400)
      .json({ error: 'Please check the form', fields: z.flattenError(parsed.error).fieldErrors })
  }
  const m = parsed.data
  db.prepare('INSERT INTO contact_messages (name, phone, email, message) VALUES (?, ?, ?, ?)').run(
    m.name,
    m.phone,
    m.email,
    m.message,
  )
  void notifyStaff(
    `New website message from ${m.name}`,
    `Phone: ${m.phone ?? '-'}\nEmail: ${m.email ?? '-'}\n\n${m.message}`,
  )
  res.status(201).json({ ok: true })
})
