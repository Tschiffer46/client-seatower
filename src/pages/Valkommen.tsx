import { Link } from 'react-router-dom'
import { valkommen } from '../content/valkommen'
import { nyheter } from '../content/nyheter'
import { formatDatum } from '../datum'
import { Logo } from '../components/Layout'

export default function Valkommen() {
  const senaste = nyheter.slice(0, 3)
  return (
    <div>
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={valkommen.bild}
          alt={valkommen.bildtext}
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_35%]"
          fetchPriority="high"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/90 via-navy/60 to-navy/10" />
        <div className="max-w-6xl mx-auto px-4 py-24 sm:py-36">
          <p className="text-sky-200 text-sm font-semibold tracking-[0.18em] uppercase mb-4">
            Brf Havstornet · Rydebäck
          </p>
          <h1 className="text-white text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05] mb-6 max-w-2xl">
            {valkommen.rubrik}
          </h1>
          <p className="text-sky-50 text-lg sm:text-xl leading-relaxed max-w-xl mb-9">{valkommen.ingress}</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/bilder" className="bg-white text-navy px-6 py-3 rounded-full font-semibold hover:bg-sky-50 transition-colors">
              Se bilderna →
            </Link>
            <Link to="/om-huset" className="border border-white/60 text-white px-6 py-3 rounded-full font-medium hover:bg-white/10 transition-colors">
              Om huset
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white">
        <dl className="max-w-6xl mx-auto px-4 grid grid-cols-3 divide-x divide-slate-200">
          {valkommen.fakta.map((f) => (
            <div key={f.etikett} className="py-6 sm:py-8 text-center">
              <dt className="sr-only">{f.etikett}</dt>
              <dd className="text-2xl sm:text-4xl font-bold text-navy tracking-tight">{f.varde}</dd>
              <dd className="text-slate-500 text-sm sm:text-base">{f.etikett}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16 grid sm:grid-cols-3 gap-6">
        {valkommen.kort.map((k) => (
          <div key={k.rubrik} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-semibold text-lg text-navy mb-2">{k.rubrik}</h2>
            <p className="text-slate-600 leading-relaxed">{k.text}</p>
          </div>
        ))}
      </section>

      <section className="max-w-6xl mx-auto px-4">
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-3xl font-bold tracking-tight text-navy">Senaste nytt</h2>
          <Link to="/nyheter" className="text-navy-light font-medium hover:underline">Alla nyheter →</Link>
        </div>
        <ul className="grid md:grid-cols-3 gap-6">
          {senaste.map((n) => (
            <li key={n.datum + n.rubrik} className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm flex flex-col">
              {n.bilder?.[0] ? (
                <img src={n.bilder[0].fil} alt={n.bilder[0].alt} loading="lazy" className="aspect-[16/10] w-full object-cover bg-slate-100" />
              ) : (
                <div className="aspect-[16/10] w-full bg-gradient-to-br from-navy to-navy-light flex items-center justify-center" aria-hidden="true">
                  <Logo className="w-16 h-16 text-white/10" />
                </div>
              )}
              <div className="p-5">
                <time dateTime={n.datum} className="text-sm text-slate-500">{formatDatum(n.datum)}</time>
                <h3 className="font-semibold text-slate-900 mt-1">{n.rubrik}</h3>
                <p className="text-slate-600 text-[15px] mt-1 line-clamp-3">{n.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
