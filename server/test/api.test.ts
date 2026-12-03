import fs from 'node:fs'
import request from 'supertest'
import { afterAll, describe, expect, it } from 'vitest'
import { app } from '../src/app.js'
import { config } from '../src/config.js'

afterAll(() => fs.rmSync(config.uploadDir, { recursive: true, force: true }))

describe('public API', () => {
  it('lists the seeded services', async () => {
    const res = await request(app).get('/api/services')
    expect(res.status).toBe(200)
    expect(res.body.length).toBe(10)
    expect(res.body[0]).toMatchObject({ slug: 'graphic-design', features: expect.any(Array) })
  })

  it('returns 404 for an unknown service', async () => {
    expect((await request(app).get('/api/services/nope')).status).toBe(404)
  })

  it('accepts a quote request with an artwork file', async () => {
    const res = await request(app)
      .post('/api/quotes')
      .field('name', 'Test Customer')
      .field('phone', '0501234567')
      .field('service', 'offset-printing')
      .field('quantity', '500')
      .field('details', '500 business cards, double sided')
      .attach('files', Buffer.from('%PDF-1.4 test'), 'card.pdf')
    expect(res.status).toBe(201)
    expect(res.body.reference).toMatch(/^PH-\d{6}-[0-9A-F]{4}$/)
  })

  it('rejects a disallowed file type', async () => {
    const res = await request(app)
      .post('/api/quotes')
      .field('name', 'Test Customer')
      .field('phone', '0501234567')
      .field('details', 'Some details here')
      .attach('files', Buffer.from('MZ'), 'tool.exe')
    expect(res.status).toBe(400)
  })

  it('validates the contact form', async () => {
    expect((await request(app).post('/api/contact').send({ name: 'A' })).status).toBe(400)
    const ok = await request(app)
      .post('/api/contact')
      .send({ name: 'Visitor', email: 'visitor@example.com', message: 'Do you print banners?' })
    expect(ok.status).toBe(201)
  })
})

describe('admin API', () => {
  it('blocks access without a session', async () => {
    expect((await request(app).get('/api/admin/quotes')).status).toBe(401)
  })

  it('logs in, lists quotes and updates a status', async () => {
    const agent = request.agent(app)
    const bad = await agent
      .post('/api/admin/login')
      .send({ email: 'admin@test.local', password: 'wrong' })
    expect(bad.status).toBe(401)
    const login = await agent
      .post('/api/admin/login')
      .send({ email: 'admin@test.local', password: 'test-password' })
    expect(login.status).toBe(200)

    const quotes = await agent.get('/api/admin/quotes')
    expect(quotes.status).toBe(200)
    expect(quotes.body[0].files).toHaveLength(1)

    const updated = await agent
      .patch(`/api/admin/quotes/${quotes.body[0].id}`)
      .send({ status: 'quoted' })
    expect(updated.body.status).toBe('quoted')

    const stats = await agent.get('/api/admin/stats')
    expect(stats.body).toMatchObject({ totalQuotes: 1, unreadMessages: 1 })
  })
})
