import { useRef, useState } from 'react'
import { CloudUpload, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export const MAX_FILES = 5
export const MAX_SIZE = 25 * 1024 * 1024
// The same list the form already accepted (see the old file input).
export const ACCEPT = '.pdf,.ai,.eps,.psd,.svg,.png,.jpg,.jpeg,.tif,.tiff,.cdr,.zip,.docx'
const EXT = ACCEPT.split(',')

const size = (b: number) =>
  b >= 1024 * 1024
    ? `${(b / 1024 / 1024).toFixed(1)} MB`
    : `${Math.max(1, Math.round(b / 1024))} KB`

/** Drag-and-drop or browse. Limits and formats are the existing ones; nothing is uploaded until the form is sent. */
export function UploadZone({ files, onChange }: { files: File[]; onChange: (f: File[]) => void }) {
  const input = useRef<HTMLInputElement>(null)
  const [over, setOver] = useState(false)
  const [problems, setProblems] = useState<string[]>([])

  const add = (list: FileList | File[] | null) => {
    if (!list) return
    const next = [...files]
    const bad: string[] = []
    for (const f of Array.from(list)) {
      const ext = `.${f.name.split('.').pop()?.toLowerCase() ?? ''}`
      if (!EXT.includes(ext)) bad.push(`${f.name}: this file type is not supported`)
      else if (f.size > MAX_SIZE) bad.push(`${f.name} is over 25 MB`)
      else if (next.length >= MAX_FILES)
        bad.push(`Up to ${MAX_FILES} files (${f.name} was not added)`)
      else next.push(f)
    }
    setProblems(bad)
    onChange(next)
  }

  return (
    <div>
      <div
        onDragEnter={(e) => {
          e.preventDefault()
          setOver(true)
        }}
        onDragOver={(e) => e.preventDefault()}
        onDragLeave={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setOver(false)
        }}
        onDrop={(e) => {
          e.preventDefault()
          setOver(false)
          add(e.dataTransfer.files)
        }}
        className={cn(
          'flex flex-col items-center gap-2 rounded-xl border-2 border-dashed px-4 py-7 text-center transition-colors duration-200',
          over ? 'border-[#c4a46c] bg-[#f2ebe1]' : 'border-[#101a31]/25 bg-[#fffdfa]',
        )}
      >
        <span className="relative">
          <CloudUpload className="size-10 text-[#101a31]" strokeWidth={1.4} />
          <span
            aria-hidden
            className="absolute -top-1 -right-1 size-3 rounded-full bg-[#c4a46c] ring-2 ring-white"
          />
        </span>
        <p className="font-semibold text-[#101a31]">Drag &amp; drop files here</p>
        <button
          type="button"
          onClick={() => input.current?.click()}
          className="rounded-lg bg-[#c4a46c] px-5 py-2 text-sm font-semibold text-[#101a31] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-8px_rgba(196,164,108,.8)] focus-visible:ring-2 focus-visible:ring-[#101a31] focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          Browse files
        </button>
        <p className="text-xs text-[#68635d]">
          PDF, AI, EPS, PSD, CDR, SVG, PNG, JPG, TIFF, ZIP, DOCX: up to {MAX_FILES} files, 25 MB
          each
        </p>
        <input
          ref={input}
          id="files"
          type="file"
          multiple
          accept={ACCEPT}
          className="sr-only"
          aria-label="Artwork files"
          onChange={(e) => {
            add(e.target.files)
            e.target.value = ''
          }}
        />
      </div>
      {problems.length > 0 && (
        <ul role="alert" className="mt-2 space-y-0.5 text-xs text-destructive">
          {problems.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
      {files.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {files.map((f, i) => (
            <li
              key={`${f.name}-${i}`}
              className="flex items-center justify-between gap-3 rounded-lg border border-[#e2d8c9] bg-white px-3 py-2 text-sm"
            >
              <span className="min-w-0 truncate text-[#101a31]">
                {f.name} <span className="text-[#68635d]">({size(f.size)})</span>
              </span>
              <button
                type="button"
                aria-label={`Remove ${f.name}`}
                onClick={() => onChange(files.filter((_, j) => j !== i))}
                className="rounded-md p-1 text-[#68635d] hover:bg-[#f2ebe1] hover:text-[#101a31]"
              >
                <X className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
