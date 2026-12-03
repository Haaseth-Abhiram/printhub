import type { NextFunction, Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import { config } from '../config.js'

export const AUTH_COOKIE = 'ph_admin'

export function signAdminToken(email: string) {
  return jwt.sign({ sub: email, role: 'admin' }, config.JWT_SECRET, { expiresIn: '12h' })
}

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const token: string | undefined = req.cookies?.[AUTH_COOKIE]
  if (!token) return res.status(401).json({ error: 'Not signed in' })
  try {
    const payload = jwt.verify(token, config.JWT_SECRET) as jwt.JwtPayload
    res.locals.adminEmail = payload.sub
    next()
  } catch {
    res.status(401).json({ error: 'Session expired' })
  }
}
