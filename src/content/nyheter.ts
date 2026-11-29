// Nyheter (/nyheter). Nyaste överst.
//
// Lägga till en nyhet: kopiera ett block i `nyheter` och ändra. `bilder` och
// `lank` får utelämnas. Bilder läggs i public/assets/nyheter/.

export type Nyhet = {
  datum: string // ÅÅÅÅ-MM-DD
  rubrik: string
  text: string
  bilder?: { fil: string; alt: string }[]
  lank?: { text: string; url: string }
}

export const nyheter: Nyhet[] = [
  {
    datum: '2025-05-03',
    rubrik: 'Premiär för Omakaze Sushi',
    text: 'Helt nya sushirestaurangen Omakaze Sushi öppnade i Havstornets entréplan lördagen den 3 maj 2025.',
    bilder: [{ fil: '/assets/nyheter/omakaze-2025.jpg', alt: 'Affisch: Omakaze Sushi, opening 3 maj 2025' }],
    lank: { text: 'omakazesushi.se', url: 'https://omakazesushi.se' },
  },
  {
    datum: '2025-04-23',
    rubrik: 'Omakaze Sushi öppnar i Havstornets entréplan',
    text: 'En ny sushirestaurang flyttar in i lokalen i entréplan.',
    lank: { text: 'Omakaze Sushi på Instagram', url: 'https://www.instagram.com/omakazesushi/' },
  },
  {
    datum: '2018-05-12',
    rubrik: 'Städdag 2018',
    text: 'Det sopades och rensades i rabatter, och en uteplats byggdes på gräsmattan intill garaget. Efter det hårda arbetet belönades alla med korv med bröd och dryck. Lördagen den 12 maj bjöd på strålande väder.',
    bilder: [
      { fil: '/assets/nyheter/staddag-2018-0833.jpg', alt: 'Städdag: uteplatsen vid garaget byggs' },
      { fil: '/assets/nyheter/staddag-2018-0835.jpg', alt: 'Städdag: plank och trall på gräsmattan' },
      { fil: '/assets/nyheter/staddag-2018-0836.jpg', alt: 'Städdag: den färdiga uteplatsen' },
    ],
  },
  {
    datum: '2017-02-19',
    rubrik: 'Välkomna Trattoria Ridibecco!',
    text: 'Vi välkomnar vår nya krog Trattoria Ridibecco till Havstornet. De öppnar inom kort.',
    bilder: [{ fil: '/assets/nyheter/ridibecco.jpg', alt: 'Trattoria Ridibeccos logotyp: Pizza, Vino, Pasta' }],
  },
  {
    datum: '2016-06-05',
    rubrik: 'Havstornet på Instagram',
    text: 'Från och med idag finns vi även på Instagram.',
    lank: { text: 'instagram.com/havstornet', url: 'https://www.instagram.com/havstornet/' },
  },
  {
    datum: '2016-05-20',
    rubrik: 'Premiär för nya havstornet.se',
    text: 'Den gamla hemsidan är historia. Den nya anpassar sig efter dator, telefon och surfplatta, och det är enklare att kontakta oss via ett formulär.',
  },
  {
    datum: '2016-05-19',
    rubrik: 'Café Gentile öppnar',
    text: 'Vi välkomnar vårt nya café, Café Gentile, till Havstornet! (Café Gentile stängde i januari 2017.)',
    bilder: [
      { fil: '/assets/nyheter/cafe-gentile-0514.jpg', alt: 'Café Gentile: disken med bakverk vid invigningen' },
      { fil: '/assets/nyheter/cafe-gentile-0515.jpg', alt: 'Café Gentile: gäster vid borden' },
      { fil: '/assets/nyheter/cafe-gentile-0516.jpg', alt: 'Café Gentile: tilltugg på bordet' },
    ],
  },
]

// Byggdagboken från havstornet.se 2009–2010, skriven av Lasse under bygget.
// Visas i ett eget avsnitt längst ned på nyhetssidan. Nyaste överst.
export const byggdagbok: { datum: string; rubrik: string; text: string }[] = [
  { datum: "2010-10-13", rubrik: "", text: "Café Havstornet har öppet. Vårt eget café har öppnat i entréplan. Massor av goda bakverk samt möjlighet att fika finnes." },
  { datum: "2010-08-18", rubrik: "", text: "Nu har det gått 1 och en halv månad sedan de första boende flyttade in i Havstornet. Inom 14 dagar är det dags för 2 månadersbesiktningen. Ovan ser ni utsikten från 6:e våningen." },
  { datum: "2010-07-09", rubrik: "", text: "Det börjar brännas nu. Bara helgen skall avverkas och sedan startar inflyttningen. Ett antal nya foton har lagts upp och även 2 filmer. Den ena är en den sista av 11 filmer som dokumenterat bygget. Film nummer 2 är en kavalkad med foton från start till mål av bygget av Havstornet. Den sträcker sig från Maj 2009 till Juli 2010. I och med detta inlägg tar nu denna sida lite semester och är tillbaka i höst . En trevlig sommar i nya huset tillönskas alla! Lasse Schiffer" },
  { datum: "2010-05-21", rubrik: "", text: "De sista jobben utförs inomhus. Anläggningsarbeten för garage samt parkeringar har påbörjats. Fyra nya fotografier samt en liten film som togs för 1 vecka sedan har lagts till. Inomhus jobbas det för fullt. Det enda som syns utomhus är garagebygget. Nya foton finns som vanligt på fotosidan." },
  { datum: "2010-04-29", rubrik: "", text: "Bygget är inne på sista månaden innan besiktningen. Havstornet.se har tagit nya bilder samt spelat in en ny film som nu finns att se nedan eller på Youtube i högupplöst format. Nya foton finns som vanligt på fotosidan." },
  { datum: "2010-04-22", rubrik: "", text: "Byggställningar börjar monteras ner samt målning av fasad pågår. Återvinningshuset har börjat att byggas. Fotograf: Elin Schiffer" },
  { datum: "2010-04-15", rubrik: "", text: "Havstornet har fått sin entré och fasad. Plintar börjar synas för garage. Bilder på detta finns som vanligt på fotosidan." },
  { datum: "2010-03-09", rubrik: "", text: "Lägenhetsvisningen är nu avklarad. Lägenheterna på de nedre våningarna har kommit långt medan de övre vi besökte har en del kvar. Foton av dessa finns på fotosidan." },
  { datum: "2010-03-04", rubrik: "", text: "Mars och vår. Ett litet antal bilder har lagts till. Inte mycket till förändring syns utanpå. Inne i Havstornet skall skillnaden vara desto större. Lägenhetsvisning vecka 10." },
  { datum: "2010-02-04", rubrik: "Mindre bevakning", text: "Som bekant är vi en av de framtida boende i Havstornet. Nu flyttar vi tillfälligt från vårt Rydebäck då huset är sålt. Bevakningen kommer att bli något mindre intensiv som ni säker märkt de sista 2 månaderna p.g.a. flyttstök. Min ambition är att minst 1 gång i veckan kunna uppdatera med nya foton. Mvh Lasse Schiffer" },
  { datum: "2010-02-04", rubrik: "", text: "Sedan ett par veckor tillbaka är kranen nedmonterad och Havstornet står i ensam prakt på vidderna norr om Rydebäcks centrum, Nya bilder finns nu att se på fotosidan." },
  { datum: "2010-01-08", rubrik: "", text: "Äntligen tar byggandet fart igen efter helgerna. Den 8/1 var jag ute och fotograferade igen. Skillnaderna är små från tidigare foton men de blev utmärkta, bilderna." },
  { datum: "2009-12-12", rubrik: "", text: "Man börjar ana den färdiga formen på Rydebäcks nya landmärke Havstornet. Nya fotografier tagna under den soliga lördagseftermiddagen finns nu att se på fotosidan." },
  { datum: "2009-12-04", rubrik: "", text: "Exklusiva bilder inifrån Brf Havstornet ligger nu ute på vår bildsida. Huset beräknas vara ”torrt”, alltså tätt mot de yttre elementen innan det tas jul-ledigt. Tack till Veidekkes platschef Jonas för tillgång till Havstornet. Nya Foton här." },
  { datum: "2009-11-27", rubrik: "", text: "Den färdiga höjden på Rydebäcks nya landmärke börjar synas nu när väggarna för den 8:e våningen har rests. Nya foton finns som vanligt på fotosidan. Som ni kanske märkt är ny fotosidan uppdelad i 2 sidor på grund av det stora antalet fotografier. För att hoppa mellan sidorna tryck på 1 eller 2 längst upp eller ned till höger på sidan." },
  { datum: "2009-11-20", rubrik: "", text: "Nytagna foton en solig fredagseftermiddag. Slutmontering av våning 8 kommer att ske under vecka 48. Ny färg på fasaden börjar synas, detta är ej den slutgiltiga utan gipsplatta som skall sitta under fasaden. Nya Foton här." },
  { datum: "2009-11-13", rubrik: "", text: "Äntligen kan vi publicera den nyinspelade filmen. Orsaken till förseningen var problem med mjukvara. Som ni kanske upptäckt har typsnittet ändrats på sidan för tydlighetens skull. Filmen är inspelad för 1 vecka sedan och finns på filmsidan eller i mindre format till höger." },
  { datum: "2009-11-06", rubrik: "", text: "Ruskväder eller ej, våning 7 av planerade 8 började att monteras under fredagseftermiddagen. Vi spelade även in film under denna kulna fredags eftermiddag. Filmen skall redigeras och planeras publiceras under helgen. Håll utkik!" },
  { datum: "2009-10-17", rubrik: "", text: "Bygget håller jämn fart, det är nu uppe på våning 6 av 8. Att tidsplanen skall spricka är nästintill omöjligt, men väder kan spela in. Fler foton på fotosidan." },
  { datum: "2009-09-25", rubrik: "", text: "Då var våning 4 påbörjad på Havstornet. Enligt rapporter skall bygget nå sin fulla höjd innan julhelgen om allt fungerar som det skall (preliminära besked) . Ny film finns nu att beskåda (titta höger) eller på filmsidan. För att se klippet i större storlek, klicka på det och se det på Youtube." },
  { datum: "2009-09-11", rubrik: "", text: "Idag fick vi möjlighet att fotografera bygget från ovan. Vi tog hissen upp till 37m tillsammans med kranföraren och fick där uppleva den hisnande utsikten. Resultatet finner ni på fotosidan. På Facebook sidan finner ni fler foton. Tack till Johan Svedström, Veidekke samt Platschef Jonas och Kranförare. (Webmaster Lasse Schiffer ovan till höger.)" },
  { datum: "2009-09-05", rubrik: "", text: "Det går undan nu! Våning 2 är redan på plats och man börjar skönja arkitekturen på huset. Titta gärna på de nya fotona. Som vanligt ligger de nya fotona nederst på fotosidan." },
  { datum: "2009-08-26", rubrik: "", text: "Vi har producerat en ny film som nu ligger uppe på filmsidan. Elin Schiffer har filmat och Lasse, hennes pappa stod för redigeringen." },
  { datum: "2009-08-12", rubrik: "", text: "Byggandet har kommit igång rejält med ställningar och uppförandet av en kran som skall lyfta betongelementen på plats. Bilder och en ny film finns nu på respektive sidor." },
  { datum: "2009-08-07", rubrik: "", text: "Efter 1 månads uppehåll skall jobbet med Havstornet återupptas den 10/8. Så kommer även uppdateringen av denna hemsida att göras." },
  { datum: "2009-07", rubrik: "", text: "Semester för både denna hemsida och Veidekke." },
  { datum: "2009-07-10", rubrik: "", text: "Fredagen den 10 Juli blev den sista arbetsdagen innan manskapet gick på en välbehövlig och välförtjänt semester. Arbetet återupptas vecka 33 igen. Bilderna återfinns på fotosidan som vanligt." },
  { datum: "2009-06-26", rubrik: "", text: "En ny film upplagd på filmsidan." },
  { datum: "2009-06-24", rubrik: "", text: "Nya fotografier finns nu på fotosidan av källarutrymmet som kommit på plats under vecka 26." },
  { datum: "2009-06-11", rubrik: "", text: "Filmsidan har nu snabbare prestanda med youtube som plattform för våra filmer." },
  { datum: "2009-06-09", rubrik: "", text: "Samarbete inlett med Veidekke Bostad. Bilder från Veidekke finner ni på följande sida: Veidekke Bostad" },
  { datum: "2009-06-03", rubrik: "", text: "Fler foton finns nu på fotosidan. Grupp skapad på Facebook, (medlemskap på Facebook krävs, samt att man skall bo i Havstornet)." },
  { datum: "2009-05-31", rubrik: "", text: "Filmer och bilder inlagda på hemsidan" },
  { datum: "2009-05-29", rubrik: "", text: "Utsatt djup nått för källaren" },
  { datum: "2009-05-26", rubrik: "", text: "Skopan sattes i jorden på riktigt." },
  { datum: "2009-05-15", rubrik: "", text: "Havstornet.se, idé blev till verklighet. Denna hemsida hade premiär." },
]
