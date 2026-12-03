import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  api,
  type AdminStats,
  type ContactMessage,
  type QuoteRequest,
  type QuoteStatus,
} from '@/lib/api'

export function useAdminSession() {
  return useQuery({
    queryKey: ['admin', 'me'],
    queryFn: () => api<{ email: string }>('/admin/me'),
    retry: false,
  })
}

export function useAdminLogin() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: { email: string; password: string }) =>
      api<{ email: string }>('/admin/login', { method: 'POST', body: JSON.stringify(body) }),
    onSuccess: (data) => qc.setQueryData(['admin', 'me'], data),
  })
}

export function useAdminLogout() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: () => api('/admin/logout', { method: 'POST' }),
    onSuccess: () => qc.removeQueries({ queryKey: ['admin'] }),
  })
}

export const useAdminStats = () =>
  useQuery({ queryKey: ['admin', 'stats'], queryFn: () => api<AdminStats>('/admin/stats') })

export const useAdminQuotes = (status: QuoteStatus | '') =>
  useQuery({
    queryKey: ['admin', 'quotes', status],
    queryFn: () => api<QuoteRequest[]>(`/admin/quotes${status ? `?status=${status}` : ''}`),
  })

export const useAdminMessages = () =>
  useQuery({
    queryKey: ['admin', 'messages'],
    queryFn: () => api<ContactMessage[]>('/admin/messages'),
  })

export function useUpdateQuote() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...body }: { id: number; status?: QuoteStatus; admin_notes?: string }) =>
      api(`/admin/quotes/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin'] }),
  })
}

export function useMarkMessage() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, is_read }: { id: number; is_read: boolean }) =>
      api(`/admin/messages/${id}`, { method: 'PATCH', body: JSON.stringify({ is_read }) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin'] }),
  })
}
