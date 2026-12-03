import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Download, LogOut, Mail, MailOpen } from 'lucide-react'
import { toast } from 'sonner'
import { Logo } from '@/components/Logo'
import { Button } from '@/components/ui/button'
import { Select, Textarea } from '@/components/ui/field'
import {
  useAdminLogout,
  useAdminMessages,
  useAdminQuotes,
  useAdminSession,
  useAdminStats,
  useMarkMessage,
  useUpdateQuote,
} from '@/hooks/use-admin'
import { useServices } from '@/hooks/use-services'
import type { QuoteRequest, QuoteStatus } from '@/lib/api'
import { cn } from '@/lib/utils'

const STATUS_LABEL: Record<QuoteStatus, string> = {
  new: 'New',
  quoted: 'Quoted',
  in_progress: 'In progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
}
const STATUS_STYLE: Record<QuoteStatus, string> = {
  new: 'bg-brand text-white',
  quoted: 'border border-brand text-brand-deep',
  in_progress: 'bg-ink text-white',
  completed: 'border border-ink text-ink',
  cancelled: 'bg-neutral-200 text-neutral-500 line-through',
}

const formatDate = (s: string) =>
  new Date(`${s.replace(' ', 'T')}Z`).toLocaleString('en-AE', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })

function QuoteCard({ quote, serviceName }: { quote: QuoteRequest; serviceName?: string }) {
  const update = useUpdateQuote()
  const [notes, setNotes] = useState(quote.admin_notes ?? '')
  const rows = [
    ['Service', serviceName ?? quote.service_slug],
    ['Quantity', quote.quantity],
    ['Size', quote.size],
    ['Needed by', quote.deadline],
    ['Company', quote.company],
  ].filter(([, v]) => v)

  return (
    <article className="rounded-lg border bg-white p-5">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-muted-foreground">{quote.reference}</p>
          <h3 className="font-sans text-lg font-semibold">{quote.name}</h3>
          <p className="text-sm">
            <a href={`tel:${quote.phone}`} className="hover:text-brand-deep">
              {quote.phone}
            </a>
            {quote.email && (
              <>
                {' · '}
                <a href={`mailto:${quote.email}`} className="hover:text-brand-deep">
                  {quote.email}
                </a>
              </>
            )}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={cn(
              'rounded-full px-2.5 py-1 text-xs font-medium',
              STATUS_STYLE[quote.status],
            )}
          >
            {STATUS_LABEL[quote.status]}
          </span>
          <Select
            aria-label="Change status"
            className="h-8 w-36 text-xs"
            value={quote.status}
            onChange={(e) =>
              update.mutate(
                { id: quote.id, status: e.target.value as QuoteStatus },
                { onError: (err) => toast.error(err.message) },
              )
            }
          >
            {Object.entries(STATUS_LABEL).map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </Select>
        </div>
      </header>
      {rows.length > 0 && (
        <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1 text-sm sm:grid-cols-3">
          {rows.map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs text-muted-foreground">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      )}
      <p className="mt-4 text-sm whitespace-pre-wrap">{quote.details}</p>
      {quote.files.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {quote.files.map((f) => (
            <li key={f.id}>
              <a
                href={`/api/admin/files/${f.id}`}
                className="inline-flex items-center gap-1.5 rounded border bg-paper px-2.5 py-1 text-xs hover:border-brand"
              >
                <Download className="size-3.5" /> {f.original_name}
              </a>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-4 flex gap-2">
        <Textarea
          aria-label="Internal notes"
          placeholder="Internal notes (price quoted, follow-up…)"
          className="min-h-10 text-xs"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
        <Button
          variant="outline"
          size="sm"
          className="self-end"
          disabled={notes === (quote.admin_notes ?? '') || update.isPending}
          onClick={() =>
            update.mutate(
              { id: quote.id, admin_notes: notes },
              {
                onSuccess: () => toast.success('Notes saved'),
                onError: (err) => toast.error(err.message),
              },
            )
          }
        >
          Save
        </Button>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">Received {formatDate(quote.created_at)}</p>
    </article>
  )
}

function QuotesTab() {
  const [status, setStatus] = useState<QuoteStatus | ''>('')
  const { data: quotes, isLoading } = useAdminQuotes(status)
  const { data: services } = useServices()
  const nameOf = (slug: string | null) => services?.find((s) => s.slug === slug)?.name

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(['', ...Object.keys(STATUS_LABEL)] as (QuoteStatus | '')[]).map((s) => (
          <button
            key={s || 'all'}
            onClick={() => setStatus(s)}
            className={cn(
              'rounded-full border px-3 py-1 text-sm',
              status === s ? 'border-ink bg-ink text-paper' : 'bg-white hover:border-brand',
            )}
          >
            {s ? STATUS_LABEL[s] : 'All'}
          </button>
        ))}
      </div>
      {isLoading && <p className="text-muted-foreground">Loading…</p>}
      {quotes?.length === 0 && <p className="text-muted-foreground">No quote requests here yet.</p>}
      {quotes?.map((q) => (
        <QuoteCard
          key={`${q.id}-${q.admin_notes}`}
          quote={q}
          serviceName={nameOf(q.service_slug)}
        />
      ))}
    </div>
  )
}

function MessagesTab() {
  const { data: messages, isLoading } = useAdminMessages()
  const mark = useMarkMessage()
  return (
    <div className="space-y-3">
      {isLoading && <p className="text-muted-foreground">Loading…</p>}
      {messages?.length === 0 && <p className="text-muted-foreground">No messages yet.</p>}
      {messages?.map((m) => (
        <article
          key={m.id}
          className={cn(
            'rounded-lg border bg-white p-5',
            !m.is_read && 'border-l-4 border-l-brand',
          )}
        >
          <header className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-sans font-semibold">{m.name}</h3>
              <p className="text-sm text-muted-foreground">
                {[m.phone, m.email].filter(Boolean).join(' · ')} · {formatDate(m.created_at)}
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => mark.mutate({ id: m.id, is_read: !m.is_read })}
            >
              {m.is_read ? <Mail className="size-4" /> : <MailOpen className="size-4" />}
              {m.is_read ? 'Mark unread' : 'Mark read'}
            </Button>
          </header>
          <p className="mt-3 text-sm whitespace-pre-wrap">{m.message}</p>
        </article>
      ))}
    </div>
  )
}

export default function AdminDashboardPage() {
  const session = useAdminSession()
  const { data: stats } = useAdminStats()
  const logout = useAdminLogout()
  const navigate = useNavigate()
  const [tab, setTab] = useState<'quotes' | 'messages'>('quotes')

  if (session.isLoading) return <p className="p-8 text-muted-foreground">Loading…</p>
  if (!session.data) return <Navigate to="/admin/login" replace />

  const tiles = [
    { label: 'New quotes', value: stats?.newQuotes },
    { label: 'Open quotes', value: stats?.openQuotes },
    { label: 'All quotes', value: stats?.totalQuotes },
    { label: 'Unread messages', value: stats?.unreadMessages },
  ]

  return (
    <div className="min-h-screen bg-paper">
      <header className="bg-ink">
        <div className="container-page flex h-16 items-center gap-4">
          <Logo className="h-10" />
          <span className="text-xs tracking-widest text-paper/60 uppercase">Staff</span>
          <span className="ml-auto hidden text-sm text-paper/70 sm:inline">
            {session.data.email}
          </span>
          <Button
            variant="outline"
            size="sm"
            className="text-paper"
            onClick={() => logout.mutate(undefined, { onSuccess: () => navigate('/admin/login') })}
          >
            <LogOut className="size-4" /> Sign out
          </Button>
        </div>
      </header>
      <main className="container-page space-y-8 py-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {tiles.map((t) => (
            <div key={t.label} className="rounded-lg border bg-white p-5">
              <p className="text-xs tracking-wider text-muted-foreground uppercase">{t.label}</p>
              <p className="mt-1 font-display text-3xl">{t.value ?? '–'}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-6 border-b">
          {(['quotes', 'messages'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                '-mb-px border-b-2 pb-3 text-sm font-medium capitalize',
                tab === t ? 'border-brand text-ink' : 'border-transparent text-muted-foreground',
              )}
            >
              {t === 'quotes' ? 'Quote requests' : 'Messages'}
            </button>
          ))}
        </div>
        {tab === 'quotes' ? <QuotesTab /> : <MessagesTab />}
      </main>
    </div>
  )
}
