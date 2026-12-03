import nodemailer from 'nodemailer'
import { config } from '../config.js'

const transport =
  config.SMTP_HOST && config.NOTIFY_EMAIL
    ? nodemailer.createTransport({
        host: config.SMTP_HOST,
        port: config.SMTP_PORT,
        secure: config.SMTP_PORT === 465,
        auth: config.SMTP_USER ? { user: config.SMTP_USER, pass: config.SMTP_PASS } : undefined,
      })
    : null

/** Emails staff if SMTP is configured; otherwise does nothing. Never throws. */
export async function notifyStaff(subject: string, text: string) {
  if (!transport) return
  try {
    await transport.sendMail({
      from: config.SMTP_FROM || config.SMTP_USER,
      to: config.NOTIFY_EMAIL,
      subject,
      text,
    })
  } catch (err) {
    console.error('Failed to send notification email', err)
  }
}
