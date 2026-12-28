import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '@/hooks/use-motion'
import { cn } from '@/lib/utils'

/**
 * Muted, inline, looping video with a static poster photo underneath.
 * - Poster is always rendered, so there is no layout shift and a failed or missing video simply
 *   leaves the photograph.
 * - Plays only while visible (and, with `hover`, only while hovered/focused on desktop); pauses offscreen.
 * - Never plays with prefers-reduced-motion.
 * Pass `src` as a path without extension: expects `<src>.webm` and `<src>.mp4`.
 */
export function LoopVideo({
  src,
  poster,
  alt,
  width,
  height,
  playing,
  restartKey = 0,
  eager = false,
  className,
  imgClassName,
}: {
  src: string
  poster: string
  alt: string
  width: number
  height: number
  /** Controlled mode (service cards): the parent decides when this clip plays, once per start. */
  playing?: boolean
  /** Change this value to restart the clip from the first frame. */
  restartKey?: number
  eager?: boolean
  className?: string
  imgClassName?: string
}) {
  const wrap = useRef<HTMLDivElement>(null)
  const vid = useRef<HTMLVideoElement>(null)
  const [visible, setVisible] = useState(false)
  const [failed, setFailed] = useState(false)
  const reduced = prefersReducedMotion()

  useEffect(() => {
    const el = wrap.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => setVisible(!!e?.isIntersecting), {
      threshold: 0.35,
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const controlled = playing !== undefined
  const wantPlay = !reduced && !failed && (controlled ? playing : visible)

  useEffect(() => {
    if (vid.current && restartKey) vid.current.currentTime = 0
  }, [restartKey])

  useEffect(() => {
    const v = vid.current
    if (!v) return
    if (wantPlay) void v.play().catch(() => setFailed(true))
    else v.pause()
  }, [wantPlay])

  return (
    <div ref={wrap} className={cn('relative', className)}>
      <img
        src={poster}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        className={cn('size-full object-cover', imgClassName)}
      />
      {!reduced && !failed && (
        <video
          ref={vid}
          muted
          loop={!controlled}
          playsInline
          preload={eager ? 'auto' : 'none'}
          poster={poster}
          aria-hidden
          tabIndex={-1}
          onError={() => setFailed(true)}
          className="absolute inset-0 size-full object-cover"
        >
          <source src={`${src}.webm`} type="video/webm" onError={() => undefined} />
          <source src={`${src}.mp4`} type="video/mp4" onError={() => setFailed(true)} />
        </video>
      )}
    </div>
  )
}
