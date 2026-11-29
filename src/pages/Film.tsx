import { filmer, spellista } from '../content/filmer'
import { External, PageHeader } from '../components/Layout'
import { sajt } from '../content/sajt'

export default function Film() {
  const [huvud, ...avsnitt] = filmer
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <PageHeader
        title="Film"
        lead="Bygget av Havstornet följdes med kameran från första spadtaget. Elin Schiffer filmade, Lasse redigerade."
      />

      <div className="grid lg:grid-cols-[2fr_1fr] gap-8 mb-14 items-start">
        <div className="rounded-2xl overflow-hidden shadow-lg bg-black aspect-video">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube-nocookie.com/embed/${huvud.id}`}
            title={`Havstornet — ${huvud.titel}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-navy mb-2">{huvud.titel}</h2>
          <p className="text-slate-600 mb-4">
            Hela bygget från maj 2009 till juli 2010 i en kavalkad av bilder. Börja här.
          </p>
          <External href={`https://www.youtube.com/playlist?list=${spellista}`} className="inline-block text-navy-light font-medium hover:underline">
            Hela spellistan på YouTube ↗
          </External>
          <br />
          <External href={sajt.youtube} className="inline-block mt-1 text-navy-light font-medium hover:underline">
            Lasses YouTube-kanal ↗
          </External>
        </div>
      </div>

      <h2 className="text-2xl font-bold tracking-tight text-navy mb-6">Byggfilmerna, avsnitt för avsnitt</h2>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {avsnitt.map((v) => (
          <li key={v.id} className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm">
            <div className="aspect-video bg-black">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube-nocookie.com/embed/${v.id}`}
                title={`Havstornet — ${v.titel}`}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <p className="px-4 py-3">
              <span className="font-medium text-slate-900">{v.titel}</span>
              <span className="text-slate-500"> · {v.ar}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}
