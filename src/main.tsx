import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { hydrate, QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './index.css'
import App from './App.tsx'

const queryClient = new QueryClient()

// Data embedded by the build-time prerender, so content does not flash back to "Loading...".
const state = document.getElementById('__STATE__')?.textContent
if (state) hydrate(queryClient, JSON.parse(state))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
)
