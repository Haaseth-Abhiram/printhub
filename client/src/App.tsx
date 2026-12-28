import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from 'react-router-dom'
import { Toaster } from 'sonner'
import { queryClient } from '@/lib/query-client'
import { router } from '@/router'
import { Loader } from '@/components/Loader'

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <Loader router={router} />
      <Toaster richColors position="top-right" />
    </QueryClientProvider>
  )
}
