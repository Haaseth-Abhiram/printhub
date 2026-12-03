import { useQuery } from '@tanstack/react-query'
import { api, type Service } from '@/lib/api'

export function useServices() {
  return useQuery({ queryKey: ['services'], queryFn: () => api<Service[]>('/services') })
}

export function useService(slug: string | undefined) {
  return useQuery({
    queryKey: ['services', slug],
    queryFn: () => api<Service>(`/services/${slug}`),
    enabled: Boolean(slug),
  })
}
