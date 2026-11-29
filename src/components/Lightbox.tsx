import { useEffect, useRef } from 'react'
import type { Bild } from '../content/bilder'
import { formatDatum } from '../datum'

export function Lightbox({
  bilder,
  index,
  onChange,
  onClose,
}: {
  bilder: Bild[]
  index: number
  onChange: (i: number) => void
  onClose: () => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchX = useRef<number | null>(null)
  const bild = bilder[index]
  const prev = () => onChange((index - 1 + bilder.length) % bilder.length)
  const next = () => onChange((index + 1) % bilder.length)

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
      opener?.focus()
    }
  }, [])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    // Fetch the neighbours ahead of time so stepping through feels instant.
    for (const j of [index - 1, index + 1]) {
      const b = bilder[(j + bilder.length) % bilder.length]
      new Image().src = `/assets/gallery/${encodeURIComponent(b.fil)}`
    }
    return () => window.removeEventListener('keydown', onKey)
  })

  const btn = 'absolute top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 text-white text-2xl flex items-center justify-center backdrop-blur'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Bild ${index + 1} av ${bilder.length}`}
      className="fixed inset-0 z-50 bg-black/95 flex flex-col"
      onClick={onClose}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 50) (dx > 0 ? prev : next)()
        touchX.current = null
      }}
    >
      <div className="flex items-center justify-between p-3 text-slate-300 text-sm" onClick={(e) => e.stopPropagation()}>
        <span aria-live="polite">
          {index + 1} / {bilder.length}
        </span>
        <button ref={closeRef} onClick={onClose} className="w-11 h-11 rounded-full hover:bg-white/15 text-white text-3xl leading-none" aria-label="Stäng">
          ×
        </button>
      </div>
      <div className="relative flex-1 min-h-0 flex items-center justify-center px-2 sm:px-16">
        <img
          key={bild.fil}
          src={`/assets/gallery/${encodeURIComponent(bild.fil)}`}
          alt={bild.text || `Bild från Havstornet${bild.datum ? ', ' + formatDatum(bild.datum) : ''}`}
          className="max-w-full max-h-full object-contain"
          onClick={(e) => e.stopPropagation()}
        />
        <button className={`${btn} left-2 sm:left-4`} onClick={(e) => (e.stopPropagation(), prev())} aria-label="Föregående bild">
          ‹
        </button>
        <button className={`${btn} right-2 sm:right-4`} onClick={(e) => (e.stopPropagation(), next())} aria-label="Nästa bild">
          ›
        </button>
      </div>
      <p className="p-4 text-center text-slate-200 min-h-[3.5rem]" onClick={(e) => e.stopPropagation()}>
        {bild.text}
        {bild.datum && <span className="text-slate-400"> {bild.text ? '· ' : ''}{formatDatum(bild.datum)}</span>}
      </p>
    </div>
  )
}
