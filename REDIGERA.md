# Så redigerar du Havstornets hemsida

För Lasse och Thomas. Ingen programmering behövs. Ändringar syns på sidan
cirka två minuter efter att de godkänts.

Förhandsvisning: https://seatower.agiletransition.se (blir https://seatower.schiffer.se)

---

## Sätt 1 — be Claude (rekommenderas)

1. Öppna **claude.ai/code** och välj repot **client-seatower**.
2. Skriv vad du vill, på vanlig svenska. Exempel:

   > Lägg till en nyhet daterad 2026-05-17: "Städdag lördag 17 maj kl 10.
   > Korv och dryck efteråt." Använd bilden jag bifogar.

   > Byt ut bilden högst upp på startsidan mot den här.

   > Lägg till de här fem bilderna i galleriet, tagna i juni 2026.
   > Bildtexter: Midsommar på gården, …

   > Ändra så att det står att Omakaze Sushi har stängt.

3. Claude gör ändringen, bygger sidan för att se att inget gått sönder och
   öppnar en **pull request** på GitHub. Du får en länk.
4. Öppna länken, titta på ändringen och tryck **Merge pull request**.
5. Vänta två minuter och ladda om sidan.

Claude läser filen `CLAUDE.md` i repot och vet var allt finns. Du behöver inte
förklara hur sidan är byggd.

## Sätt 2 — ändra själv direkt på GitHub

Bra för en snabb rättelse av en text.

1. Gå till github.com/Tschiffer46/client-seatower
2. Öppna mappen `src/content/` och filen du vill ändra (se tabellen nedan).
3. Tryck på pennan (**Edit this file**).
4. Ändra texten **mellan citattecknen**. Låt citattecken, komman och
   klammerparenteser vara kvar som de är.
5. Tryck **Commit changes…** → **Commit changes**. Sidan uppdateras själv.

Blev det fel? Sidan uppdateras inte om filen har ett skrivfel — den gamla
versionen ligger kvar. Under fliken **Actions** syns ett rött kryss. Be Claude
"rätta det som gick sönder i senaste ändringen".

## Var finns vad?

| Vill ändra | Fil i `src/content/` |
|---|---|
| Startsidans rubrik, text, stora bild, fakta-rutorna | `valkommen.ts` |
| Nyheter, och byggdagboken 2009–2010 | `nyheter.ts` |
| Bildgalleriet (bildtexter, datum) | `bilder.ts` |
| Fakta om huset, länkar | `omhuset.ts` |
| Filmer | `filmer.ts` |
| Adress, kontaktformulär, Instagram | `sajt.ts` |
| Engelska sidan | `english.ts` |

Bildfiler: galleriet i `public/assets/gallery/`, nyhetsbilder i
`public/assets/nyheter/`, startsidans bild `public/assets/hero.jpg`.

## Lägga till bilder i galleriet själv

1. På GitHub: `public/assets/gallery/` → **Add file → Upload files**. Dra in
   bilderna. Döp dem gärna `2026-midsommar-1.jpg` osv.
2. Öppna `src/content/bilder.ts`, tryck pennan, och lägg till en rad per bild
   före sista `]`:
   `  { fil: '2026-midsommar-1.jpg', text: 'Midsommar på gården', datum: '2026-06-20' },`
3. Commit.

Bilderna syns direkt. Nästa gång Claude jobbar i repot krymper det dem och
gör miniatyrer (`python3 scripts/bilder.py`) så att sidan blir snabb igen —
be gärna om det: "kör bildskriptet".

## Kontaktformuläret

"Kontakta oss" går till ett Google Formulär (samma som på gamla sidan).
Svaren kommer till den Google-användare som äger formuläret. Vill ni byta
mottagare görs det i Google Formulär, inte här.

## Vad händer bakom kulisserna

Sidan är en vanlig webbsida (React + Tailwind) som byggs av GitHub Actions
vid varje ändring på grenen `main` och kopieras till servern hos Hetzner.
Ingen databas, inget inlogg, inget att uppdatera eller säkerhetspatcha som på
WordPress.
