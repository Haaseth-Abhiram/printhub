import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, vi } from 'vitest'
import HomePage from '@/pages/HomePage'

afterEach(() => vi.unstubAllGlobals())

describe('HomePage', () => {
  it('renders the hero and services from the API', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          {
            id: 1,
            slug: 'signage',
            name: 'Signage & Large Format',
            icon: 'signpost',
            summary: 'Signs',
            description: '',
            features: [],
          },
        ],
      }),
    )
    render(
      <QueryClientProvider client={new QueryClient()}>
        <MemoryRouter>
          <HomePage />
        </MemoryRouter>
      </QueryClientProvider>,
    )
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Make your brand impossible to ignore.',
    )
    expect(await screen.findByRole('link', { name: /Signage & Large Format/ })).toBeInTheDocument()
  })
})
