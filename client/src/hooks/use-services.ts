import { useQuery } from '@tanstack/react-query'
import { api, type Service } from '@/lib/api'
import { fallbackServices } from '@/content/services'

/** Falls back to the bundled catalogue if the API is down or too slow. */
async function loadServices(): Promise<Service[]> {
  try {
    const timeout = new Promise<never>((_, reject) => setTimeout(() => reject(new Error('timeout')), 2000))
    return await Promise.race([api<Service[]>('/services'), timeout])
  } catch {
    return fallbackServices
  }
}

export function useServices() {
  return useQuery({ queryKey: ['services'], queryFn: loadServices, placeholderData: fallbackServices })
}

export function useService(slug: string | undefined) {
  return useQuery({
    queryKey: ['services', slug],
    queryFn: async () => {
      try {
        const timeout = new Promise<never>((_, reject) => setTimeout(() => reject(new Error('timeout')), 2000))
        return await Promise.race([api<Service>(`/services/${slug}`), timeout])
      } catch {
        const found = fallbackServices.find((s) => s.slug === slug)
        if (!found) throw new Error('Service not found')
        return found
      }
    },
    placeholderData: () => fallbackServices.find((s) => s.slug === slug),
    enabled: Boolean(slug),
  })
}
