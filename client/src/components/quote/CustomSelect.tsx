import { useEffect, useId, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface Option {
  value: string
  label: string
}

/** Accessible single-select listbox (button + popup). Arrow keys, Home/End, Enter/Space, Escape. */
export function CustomSelect({
  id,
  value,
  onChange,
  options,
}: {
  id: string
  value: string
  onChange: (v: string) => void
  options: Option[]
}) {
  const [open, setOpen] = useState(false)
  const [hi, setHi] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const uid = useId()
  const selected = Math.max(
    0,
    options.findIndex((o) => o.value === value),
  )

  useEffect(() => {
    if (!open) return
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', away)
    return () => document.removeEventListener('pointerdown', away)
  }, [open])

  useEffect(() => {
    if (open) list.current?.children[hi]?.scrollIntoView({ block: 'nearest' })
  }, [open, hi])

  const show = () => {
    setHi(selected)
    setOpen(true)
  }
  const pick = (i: number) => {
    const o = options[i]
    if (o) onChange(o.value)
    setOpen(false)
  }

  const onKey = (e: React.KeyboardEvent) => {
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault()
        show()
      }
      return
    }
    if (e.key === 'ArrowDown') setHi((h) => Math.min(options.length - 1, h + 1))
    else if (e.key === 'ArrowUp') setHi((h) => Math.max(0, h - 1))
    else if (e.key === 'Home') setHi(0)
    else if (e.key === 'End') setHi(options.length - 1)
    else if (e.key === 'Enter' || e.key === ' ') pick(hi)
    else if (e.key === 'Escape' || e.key === 'Tab') setOpen(false)
    else return
    if (e.key !== 'Tab') e.preventDefault()
  }

  return (
    <div ref={root} className="relative">
      <button
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${uid}-list`}
        aria-activedescendant={open ? `${uid}-${hi}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKey}
        className="flex h-11 w-full items-center justify-between gap-2 rounded-lg border border-[#e2d8c9] bg-white px-3 text-left text-sm text-[#101a31] transition-colors duration-200 hover:border-[#101a31]/40 focus:border-[#101a31] focus:ring-2 focus:ring-[#c4a46c]/50 focus:outline-none"
      >
        <span className="truncate">{options[selected]?.label}</span>
        <ChevronDown
          className={cn(
            'size-4 shrink-0 text-[#68635d] transition-transform',
            open && 'rotate-180',
          )}
        />
      </button>
      {open && (
        <ul
          ref={list}
          id={`${uid}-list`}
          role="listbox"
          className="absolute z-30 mt-1.5 max-h-64 w-full overflow-auto rounded-xl border border-[#e2d8c9] bg-white p-1 shadow-[0_16px_40px_-12px_rgba(16,26,49,.3)]"
        >
          {options.map((o, i) => (
            <li
              key={o.value || 'none'}
              id={`${uid}-${i}`}
              role="option"
              aria-selected={i === selected}
              onPointerEnter={() => setHi(i)}
              onClick={() => pick(i)}
              className={cn(
                'flex cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm text-[#101a31]',
                i === hi && 'bg-[#f2ebe1]',
                i === selected && 'font-semibold',
              )}
            >
              {o.label}
              {i === selected && <Check className="size-4 text-[#101a31]" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
