import path from 'node:path'
import { z } from 'zod'

const schema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().int().default(4000),
  JWT_SECRET: z.string().min(16, 'JWT_SECRET must be at least 16 characters'),
  ADMIN_EMAIL: z.email(),
  ADMIN_PASSWORD_HASH: z.string().min(1, 'Set ADMIN_PASSWORD_HASH (npm run admin:hash -w server)'),
  DATABASE_PATH: z.string().default('./data/printhub.db'),
  UPLOAD_DIR: z.string().default('./uploads'),
  CLIENT_DIST: z.string().default('../client/dist'),
  SMTP_HOST: z.string().optional(),
  SMTP_PORT: z.coerce.number().int().default(587),
  SMTP_USER: z.string().optional(),
  SMTP_PASS: z.string().optional(),
  SMTP_FROM: z.string().optional(),
  NOTIFY_EMAIL: z.string().optional(),
})

const testDefaults =
  process.env.NODE_ENV === 'test'
    ? {
        JWT_SECRET: 'test-secret-test-secret',
        ADMIN_EMAIL: 'admin@test.local',
        ADMIN_PASSWORD_HASH: '', // filled in below
        DATABASE_PATH: ':memory:',
        UPLOAD_DIR: './.test-uploads',
      }
    : {}

if (process.env.NODE_ENV === 'test') {
  const bcrypt = await import('bcryptjs')
  testDefaults.ADMIN_PASSWORD_HASH = bcrypt.default.hashSync('test-password', 4)
}

const parsed = schema.safeParse({ ...testDefaults, ...process.env })
if (!parsed.success) {
  console.error(
    'Invalid server environment. Copy server/.env.example to server/.env and fill it in.',
  )
  console.error(z.prettifyError(parsed.error))
  process.exit(1)
}

export const config = {
  ...parsed.data,
  isProd: parsed.data.NODE_ENV === 'production',
  uploadDir: path.resolve(parsed.data.UPLOAD_DIR),
  clientDist: path.resolve(parsed.data.CLIENT_DIST),
}
