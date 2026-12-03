export interface Service {
  id: number
  slug: string
  name: string
  icon: string
  summary: string
  description: string
  features: string[]
}

export type QuoteStatus = 'new' | 'quoted' | 'in_progress' | 'completed' | 'cancelled'

export interface QuoteRequest {
  id: number
  reference: string
  name: string
  phone: string
  email: string | null
  company: string | null
  service_slug: string | null
  quantity: string | null
  size: string | null
  deadline: string | null
  details: string
  status: QuoteStatus
  admin_notes: string | null
  created_at: string
  files: { id: number; original_name: string; size: number }[]
}

export interface ContactMessage {
  id: number
  name: string
  phone: string | null
  email: string | null
  message: string
  is_read: 0 | 1
  created_at: string
}

export interface AdminStats {
  newQuotes: number
  openQuotes: number
  totalQuotes: number
  unreadMessages: number
}

export class ApiError extends Error {
  status: number
  fields?: Record<string, string[]>
  constructor(message: string, status: number, fields?: Record<string, string[]>) {
    super(message)
    this.status = status
    this.fields = fields
  }
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const isForm = init.body instanceof FormData
  const res = await fetch(`/api${path}`, {
    credentials: 'same-origin',
    ...init,
    headers: isForm ? init.headers : { 'Content-Type': 'application/json', ...init.headers },
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new ApiError(data.error ?? 'Request failed', res.status, data.fields)
  return data as T
}

export const jsonBody = (body: unknown) => JSON.stringify(body)
