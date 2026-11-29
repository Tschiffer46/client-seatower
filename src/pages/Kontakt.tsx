import { sajt } from '../content/sajt'
import { External, PageHeader } from '../components/Layout'

export default function Kontakt() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <PageHeader title="Kontakt" lead="Frågor, nyheter eller bilder att bidra med? Hör av dig." />

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="rounded-2xl bg-navy text-white p-7">
            <h2 className="text-xl font-semibold mb-2">Skriv till oss</h2>
            <p className="text-sky-100 mb-5">
              Använd kontaktformuläret — det går till hemsidans redaktör. / Use the contact form to reach us in English.
            </p>
            <External href={sajt.kontaktformular} className="inline-block bg-white text-navy px-6 py-3 rounded-full font-semibold hover:bg-sky-50">
              Öppna kontaktformuläret →
            </External>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7">
            <h2 className="text-xl font-semibold text-navy mb-3">Här hittar du oss</h2>
            <address className="not-italic text-lg text-slate-700 mb-5">
              {sajt.namn}
              <br />
              {sajt.adress}
              <br />
              {sajt.postadress}
            </address>
            <div className="flex flex-wrap gap-3">
              <External href={sajt.kartaApple} className="px-4 py-2 rounded-full border border-slate-300 font-medium hover:border-navy-light">
                Apple Kartor
              </External>
              <External href={sajt.kartaGoogle} className="px-4 py-2 rounded-full border border-slate-300 font-medium hover:border-navy-light">
                Google Maps
              </External>
            </div>
          </div>

          <p className="text-slate-600">
            Bilder från huset delar vi även på{' '}
            <External href={sajt.instagram} className="text-navy-light font-medium underline">
              Instagram
            </External>
            .
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-200 min-h-[320px]">
          <iframe className="w-full h-full min-h-[320px]" style={{ border: 0 }} loading="lazy" src={sajt.kartaInbaddning} title="Karta till Havstornet, Rydebäcks Stationsgata 53" />
        </div>
      </div>
    </div>
  )
}
