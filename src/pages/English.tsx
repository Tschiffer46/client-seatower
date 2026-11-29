import { english } from '../content/english'
import { sajt } from '../content/sajt'
import { External } from '../components/Layout'

export default function English() {
  return (
    <div lang="en" className="max-w-5xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-start">
      <div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-navy mb-6">{english.rubrik}</h1>
        <div className="space-y-4 text-lg text-slate-700 leading-relaxed">
          {english.text.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <External href={sajt.kontaktformular} className="inline-block mt-8 bg-navy text-white px-6 py-3 rounded-full font-semibold hover:bg-navy-light">
          Contact us →
        </External>
      </div>
      <figure>
        <img src={english.bild} alt={english.bildtext} className="rounded-2xl shadow-md w-full" />
        <figcaption className="mt-2 text-sm text-slate-500">{english.bildtext}</figcaption>
      </figure>
    </div>
  )
}
