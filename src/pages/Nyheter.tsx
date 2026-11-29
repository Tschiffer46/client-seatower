import { nyheter, byggdagbok } from '../content/nyheter'
import { Link } from 'react-router-dom'
import { External, PageHeader } from '../components/Layout'
import { formatDatum } from '../datum'

export default function Nyheter() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <PageHeader title="Nyheter" lead="Det som hänt i och kring Havstornet." />

      <ol className="relative border-l-2 border-sky-100 ml-2 space-y-10 mb-20">
        {nyheter.map((n) => (
          <li key={n.datum + n.rubrik} className="pl-6 relative">
            <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-white border-4 border-navy-light" aria-hidden="true" />
            <article>
              <time dateTime={n.datum} className="text-sm font-medium text-slate-500">{formatDatum(n.datum)}</time>
              <h2 className="text-xl font-semibold text-slate-900 mt-0.5 mb-2">{n.rubrik}</h2>
              <p className="text-slate-700 leading-relaxed">{n.text}</p>
              {n.lank && (
                <External href={n.lank.url} className="inline-block mt-2 text-navy-light font-medium hover:underline">
                  {n.lank.text} ↗
                </External>
              )}
              {n.bilder && (
                <div className={`mt-4 grid gap-2 ${n.bilder.length > 1 ? 'grid-cols-3' : 'max-w-xs'}`}>
                  {n.bilder.map((b) => (
                    <img key={b.fil} src={b.fil} alt={b.alt} loading="lazy" className="rounded-lg w-full aspect-square object-cover bg-slate-100" />
                  ))}
                </div>
              )}
            </article>
          </li>
        ))}
      </ol>

      <section aria-labelledby="dagbok" className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-10">
        <h2 id="dagbok" className="text-2xl font-bold tracking-tight text-navy mb-2">Byggdagboken 2009–2010</h2>
        <p className="text-slate-600 mb-8">
          Från första spadtaget till inflyttningen — skriven under bygget på det gamla havstornet.se.
          Bilderna finns under <Link to="/bilder" className="text-navy-light underline">Bilder</Link> och filmerna under{' '}
          <Link to="/film" className="text-navy-light underline">Film</Link>.
        </p>
        <details className="group">
          <summary className="cursor-pointer select-none font-medium text-navy-light hover:underline list-none">
            <span className="group-open:hidden">Visa alla {byggdagbok.length} inlägg ▾</span>
            <span className="hidden group-open:inline">Dölj inläggen ▴</span>
          </summary>
          <ol className="mt-6 space-y-5">
            {byggdagbok.map((d, i) => (
              <li key={i} className="grid sm:grid-cols-[8rem_1fr] gap-1 sm:gap-4">
                <time dateTime={d.datum} className="text-sm font-medium text-slate-500 sm:pt-0.5">{formatDatum(d.datum)}</time>
                <p className="text-slate-700 leading-relaxed">
                  {d.rubrik && <strong className="text-slate-900">{d.rubrik}. </strong>}
                  {d.text}
                </p>
              </li>
            ))}
          </ol>
        </details>
      </section>
    </div>
  )
}
