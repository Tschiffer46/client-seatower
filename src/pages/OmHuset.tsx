import { fakta, omHuset, lankar } from '../content/omhuset'
import { External, PageHeader } from '../components/Layout'

export default function OmHuset() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <PageHeader title="Om huset" lead="Fakta om Brf Havstornet och husets historia." />
      <div className="grid lg:grid-cols-[1fr_1fr] gap-12">
        <div>
          <div className="space-y-4 text-lg text-slate-700 leading-relaxed mb-8">
            {omHuset.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <img src="/assets/kvall.jpg" alt="Havstornet i kvällssol, vintern 2017" loading="lazy" className="rounded-2xl w-full shadow-md" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-navy mb-4">Fakta</h2>
          <dl className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-200 mb-10">
            {fakta.map((f) => (
              <div key={f.term} className="grid grid-cols-[minmax(0,10rem)_1fr] gap-4 px-5 py-3.5">
                <dt className="text-slate-500">{f.term}</dt>
                <dd className="text-slate-900 font-medium">{f.varde}</dd>
              </div>
            ))}
          </dl>
          <h2 className="text-xl font-semibold text-navy mb-4">Länkar</h2>
          <ul className="space-y-2">
            {lankar.map((l) => (
              <li key={l.url}>
                <External href={l.url} className="text-navy-light font-medium hover:underline">
                  {l.text} ↗
                </External>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
