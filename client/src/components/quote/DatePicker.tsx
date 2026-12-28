import { useEffect, useRef, useState } from 'react'
import { CalendarDays, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const parse = (s: string) => {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y!, m! - 1, d!)
}
const WEEK = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']

/** Calendar popup that reads and writes the same YYYY-MM-DD string the old date input used. */
export function DatePicker({
  id,
  value,
  onChange,
}: {
  id: string
  value: string
  onChange: (v: string) => void
}) {
  const today = new Date()
  const todayIso = iso(today)
  const [open, setOpen] = useState(false)
  const [month, setMonth] = useState(() => {
    const b = value ? parse(value) : today
    return new Date(b.getFullYear(), b.getMonth(), 1)
  })
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', away)
    return () => document.removeEventListener('pointerdown', away)
  }, [open])

  const lead = (month.getDay() + 6) % 7 // Monday first
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const cells = [...Array<null>(lead).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)]
  const atMin = month.getFullYear() === today.getFullYear() && month.getMonth() === today.getMonth()
  const label = value
    ? parse(value).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    : 'Select a date'

  const shift = (n: number) => setMonth(new Date(month.getFullYear(), month.getMonth() + n, 1))
  const pick = (v: string) => {
    onChange(v)
    setOpen(false)
  }

  return (
    <div
      ref={root}
      className="relative"
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <button
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex h-11 w-full items-center justify-between gap-2 rounded-lg border border-[#e2d8c9] bg-white px-3 text-left text-sm transition-colors duration-200 hover:border-[#101a31]/40 focus:border-[#101a31] focus:ring-2 focus:ring-[#c4a46c]/50 focus:outline-none"
      >
        <span className={value ? 'text-[#101a31]' : 'text-[#68635d]'}>{label}</span>
        <CalendarDays className="size-4 shrink-0 text-[#68635d]" />
      </button>
      {open && (
        <div
          role="dialog"
          aria-label="Choose a date"
          className="absolute z-30 mt-1.5 w-72 rounded-xl border border-[#e2d8c9] bg-white p-3 shadow-[0_16px_40px_-12px_rgba(16,26,49,.3)]"
        >
          <div className="mb-2 flex items-center justify-between">
            <button
              type="button"
              aria-label="Previous month"
              disabled={atMin}
              onClick={() => shift(-1)}
              className="flex size-8 items-center justify-center rounded-lg hover:bg-[#f2ebe1] disabled:opacity-30 disabled:hover:bg-transparent"
            >
              <ChevronLeft className="size-4" />
            </button>
            <span className="text-sm font-bold text-[#101a31]" aria-live="polite">
              {month.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
            </span>
            <button
              type="button"
              aria-label="Next month"
              onClick={() => shift(1)}
              className="flex size-8 items-center justify-center rounded-lg hover:bg-[#f2ebe1]"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
          <div className="grid grid-cols-7 text-center text-[11px] font-semibold text-[#68635d]">
            {WEEK.map((w) => (
              <span key={w} className="py-1">
                {w}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-y-0.5">
            {cells.map((d, i) => {
              if (!d) return <span key={`e${i}`} />
              const v = iso(new Date(month.getFullYear(), month.getMonth(), d))
              const past = v < todayIso
              const sel = v === value
              return (
                <button
                  key={v}
                  type="button"
                  disabled={past}
                  aria-pressed={sel}
                  onClick={() => pick(v)}
                  className={cn(
                    'mx-auto flex size-9 items-center justify-center rounded-full text-sm transition-colors',
                    past && 'text-[#68635d]/40',
                    !past && !sel && 'text-[#101a31] hover:bg-[#f2ebe1]',
                    v === todayIso && !sel && 'ring-1 ring-[#101a31]/30',
                    sel && 'bg-[#c4a46c] font-bold text-[#101a31]',
                  )}
                >
                  {d}
                </button>
              )
            })}
          </div>
          <div className="mt-2 flex justify-between border-t border-[#e2d8c9] pt-2 text-sm">
            <button
              type="button"
              onClick={() => pick('')}
              className="inline-flex items-center gap-1 font-medium text-[#68635d] hover:text-[#101a31]"
            >
              <X className="size-3.5" /> Clear
            </button>
            <button
              type="button"
              onClick={() => pick(todayIso)}
              className="font-semibold text-[#101a31] hover:underline"
            >
              Today
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
