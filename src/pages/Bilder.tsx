import { useMemo, useState } from 'react'
import { bilder, type Bild } from '../content/bilder'
import { Lightbox } from '../components/Lightbox'
import { External, PageHeader } from '../components/Layout'
import { manadRubrik } from '../datum'
import { sajt } from '../content/sajt'

type Grupp = { id: string; rubrik: string; underrubrik?: string; bilder: Bild[]; manader?: boolean }

// Newest years first; the construction (May 2009 – July 2010) as one story,
// oldest first, split by month. Photos dated before 2009 are camera clocks
// that were never set, so they go with the undated ones.
function gruppera(lista: Bild[]): Grupp[] {
  const bygget: Bild[] = []
  const perAr = new Map<string, Bild[]>()
  const odaterade: Bild[] = []
  for (const b of lista) {
    if (b.datum >= '2009-04' && b.datum < '2010-08') bygget.push(b)
    else if (b.datum >= '2009') {
      const ar = b.datum.slice(0, 4)
      perAr.set(ar, [...(perAr.get(ar) || []), b])
    } else odaterade.push(b)
  }
  const grupper: Grupp[] = [...perAr.entries()]
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([ar, bs]) => ({ id: `ar-${ar}`, rubrik: ar, bilder: bs.sort((a, b) => b.datum.localeCompare(a.datum)) }))
  grupper.push({
    id: 'bygget',
    rubrik: 'Bygget 2009–2010',
    underrubrik: 'Från första spadtaget i maj 2009 till inflyttningen i juli 2010.',
    bilder: bygget.sort((a, b) => a.datum.localeCompare(b.datum)),
    manader: true,
  })
  if (odaterade.length) grupper.push({ id: 'ovrigt', rubrik: 'Utan säkert datum', bilder: odaterade })
  return grupper
}

export default function Bilder() {
  const grupper = useMemo(() => gruppera(bilder), [])
  const alla = useMemo(() => grupper.flatMap((g) => g.bilder), [grupper])
  const [vald, setVald] = useState<number | null>(null)

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <PageHeader title="Bilder" lead={`${alla.length} bilder från bygget 2009 fram till idag.`} />

      <nav aria-label="Hoppa till år" className="flex flex-wrap gap-2 mb-12">
        {grupper.map((g) => (
          <a key={g.id} href={`#${g.id}`} className="px-3.5 py-1.5 rounded-full border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:border-navy-light hover:text-navy">
            {g.rubrik}
          </a>
        ))}
        <External href={sajt.instagram} className="px-3.5 py-1.5 rounded-full bg-navy text-white text-sm font-medium hover:bg-navy-light">
          Instagram ↗
        </External>
      </nav>

      {grupper.map((g) => (
        <section key={g.id} id={g.id} className="mb-14 scroll-mt-24">
          <h2 className="text-2xl font-bold tracking-tight text-navy mb-1">{g.rubrik}</h2>
          {g.underrubrik && <p className="text-slate-600 mb-4">{g.underrubrik}</p>}
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 mt-4">
            {g.bilder.map((b, i) => {
              const index = alla.indexOf(b)
              const nyManad = g.manader && b.datum && b.datum.slice(0, 7) !== g.bilder[i - 1]?.datum.slice(0, 7)
              return (
                <li key={b.fil} className="contents">
                  {nyManad && (
                    <h3 className="col-span-full text-sm font-semibold uppercase tracking-wider text-slate-500 pt-4 first:pt-0">
                      {manadRubrik(b.datum)}
                    </h3>
                  )}
                  <button
                    onClick={() => setVald(index)}
                    className="group relative aspect-square overflow-hidden rounded-lg bg-slate-100"
                    aria-label={`Visa bild${b.text ? ': ' + b.text : ''}`}
                  >
                    <img
                      src={`/assets/gallery/thumbs/${encodeURIComponent(b.fil.replace(/\.[^.]+$/, '.jpg'))}`}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      // A photo uploaded straight through GitHub has no
                      // thumbnail until scripts/bilder.py runs; show the full
                      // image rather than a broken one.
                      onError={(e) => {
                        const full = `/assets/gallery/${encodeURIComponent(b.fil)}`
                        if (!e.currentTarget.src.endsWith(full)) e.currentTarget.src = full
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {b.text && (
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent text-white text-xs text-left p-2 pt-6 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                        {b.text}
                      </span>
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        </section>
      ))}

      {vald !== null && <Lightbox bilder={alla} index={vald} onChange={setVald} onClose={() => setVald(null)} />}
    </div>
  )
}
