import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

export function SuccessDialog({ reference, onClose }: { reference: string; onClose: () => void }) {
  const done = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    done.current?.focus()
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', esc)
    return () => document.removeEventListener('keydown', esc)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#101a31]/50 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-done"
        className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-[0_30px_80px_-20px_rgba(16,26,49,.5)]"
      >
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#23875C]">
          <svg viewBox="0 0 24 24" className="size-9" fill="none" aria-hidden>
            <path
              className="ct-tick"
              d="M5 12.5l4.5 4.5L19 7.5"
              stroke="#fff"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <h2 id="quote-done" className="mt-5 text-2xl font-extrabold text-[#101a31]">
          Quote request submitted!
        </h2>
        <p className="mt-3 text-[#68635d]">
          Thank you for contacting Print Hub. Our team will review your requirements and get back to
          you.
        </p>
        <p className="mt-3 text-sm text-[#68635d]">
          Your reference is <strong className="text-[#101a31]">{reference}</strong>.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            ref={done}
            type="button"
            onClick={onClose}
            className="h-11 rounded-lg bg-[#c4a46c] px-8 font-semibold text-[#101a31] hover:bg-[#c4a46c]/90 focus-visible:ring-2 focus-visible:ring-[#101a31] focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            Done
          </button>
          <Link
            to="/"
            className="inline-flex h-11 items-center justify-center rounded-lg border border-[#101a31] px-8 font-semibold text-[#101a31] hover:bg-[#101a31]/5"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
