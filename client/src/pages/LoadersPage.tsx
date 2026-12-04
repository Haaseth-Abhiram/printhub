import { useEffect, useState } from 'react'
import { loaderExits } from '@/components/loaders/exits'
import { loaderVariants } from '@/components/loaders/variants'
import { cn } from '@/lib/utils'

function Stage({ id }: { id: number }) {
  const v = loaderVariants.find((x) => x.id === id)!
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const t = window.setInterval(() => setProgress((p) => (p >= 100 ? 0 : p + 1)), 40)
    return () => window.clearInterval(t)
  }, [])
  return (
    <div
      className={cn(
        'relative flex h-80 items-center justify-center overflow-hidden rounded-2xl border',
        v.light ? 'bg-paper text-ink' : 'bg-ink text-paper',
      )}
    >
      {!v.light && <div aria-hidden className="loader-grid absolute inset-0" />}
      <div className="relative scale-90">
        <v.Component progress={progress} />
      </div>
    </div>
  )
}

function ExitDemo({ id }: { id: number }) {
  const [run, setRun] = useState(0)
  const [hiding, setHiding] = useState(false)
  const v = loaderVariants[0]!
  const play = () => {
    setHiding(false)
    setRun((n) => n + 1)
    window.setTimeout(() => setHiding(true), 700)
  }
  return (
    <div>
      <div className="relative h-56 overflow-hidden rounded-2xl border bg-white">
        <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-paper to-white p-6 text-center">
          <p className="font-display text-2xl font-semibold">Welcome to Print Hub</p>
          <p className="mt-1 text-sm text-muted-foreground">This is the site behind the loader</p>
        </div>
        <div
          key={run}
          className={cn(
            'absolute inset-0 flex items-center justify-center bg-ink text-paper',
            hiding && `ld-exit-${id} pointer-events-none`,
          )}
        >
          <div className="loader-grid absolute inset-0" />
          <div className="ld-content relative scale-75">
            <v.Component progress={100} />
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold">
            {id}. {loaderExits[id - 1]!.name}
          </h3>
          <p className="text-sm text-muted-foreground">{loaderExits[id - 1]!.desc}</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={play}
            className="rounded-full bg-ink px-4 py-1.5 text-sm font-medium text-paper hover:bg-ink-soft"
          >
            Play
          </button>
          <a
            href={`/?exit=${id}`}
            className="rounded-full border border-ink px-4 py-1.5 text-sm font-medium hover:bg-ink hover:text-paper"
          >
            Full screen
          </a>
        </div>
      </div>
    </div>
  )
}

export default function LoadersPage() {
  return (
    <div className="container-page py-12">
      <h1 className="text-3xl font-semibold md:text-4xl">Loader options</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Pick one. Open any option full-screen on the real site with the link under it, then tell me
        the number.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {loaderVariants.map((v) => (
          <div key={v.id}>
            <Stage id={v.id} />
            <div className="mt-3 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">
                  {v.id}. {v.name}
                </h2>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </div>
              <a
                href={`/?loader=${v.id}`}
                className="shrink-0 rounded-full border border-ink px-4 py-1.5 text-sm font-medium hover:bg-ink hover:text-paper"
              >
                Full screen
              </a>
            </div>
          </div>
        ))}
      </div>
      <h2 className="mt-16 text-2xl font-semibold md:text-3xl">Exit animations</h2>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        How the loader leaves the screen. Press Play on each, then tell me the number. Combine
        freely with any loader above, for example <code>/?loader=3&amp;exit=2</code>.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {loaderExits.map((x) => (
          <ExitDemo key={x.id} id={x.id} />
        ))}
      </div>
    </div>
  )
}
